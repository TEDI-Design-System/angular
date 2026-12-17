import {
  AfterContentInit,
  afterNextRender,
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  forwardRef,
  inject,
  Injector,
  input,
  OnDestroy,
  OnInit,
  Renderer2,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { IconComponent } from "../../../base/icon/icon.component";
import { RouterLink } from "@angular/router";
import { NgTemplateOutlet } from "@angular/common";
import { SideNavDropdownComponent } from "../sidenav-dropdown/sidenav-dropdown.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TooltipComponent } from "../../../overlay/tooltip/tooltip.component";
import { TooltipContentComponent } from "../../../overlay/tooltip/tooltip-content/tooltip-content.component";
import { TooltipTriggerComponent } from "../../../overlay/tooltip/tooltip-trigger/tooltip-trigger.component";
import { TediTranslationPipe } from "../../../../services/translation/translation.pipe";
import { ClosingButtonComponent } from "../../../buttons/closing-button/closing-button.component";

let nextId = 0;

/** Whether `text` has `word` as a whole word, ignoring case. */
const includesWord = (text: string, word: string) => {
  const escaped = word.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return (
    !!escaped &&
    new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}\\p{N}])`, "iu").test(
      text,
    )
  );
};

/** What an item needs from the dropdown items under it. */
type RegisteredDropdownItem = {
  selected: () => boolean;
  openSelectedLevel?: () => void;
};

@Component({
  selector: "li[tedi-sidenav-item]",
  standalone: true,
  templateUrl: "./sidenav-item.component.html",
  styleUrl: "./sidenav-item.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    IconComponent,
    RouterLink,
    NgTemplateOutlet,
    TooltipComponent,
    TooltipTriggerComponent,
    TooltipContentComponent,
    TediTranslationPipe,
    ClosingButtonComponent,
  ],
  host: {
    "[class]": "classes()",
  },
})
export class SideNavItemComponent
  implements AfterContentInit, AfterViewInit, OnInit, OnDestroy
{
  /**
   * Is navigation item selected
   * @default false
   */
  selected = input(false, { transform: booleanAttribute });
  /**
   * Name of the item icon
   */
  icon = input<string>();
  /** URL of a plain `<a href>` link. */
  href = input<string>();
  /** Angular Router path; takes precedence over `href`. */
  route = input<string>();
  /**
   * Where the link opens, e.g. `_blank` for a new tab. Applies when the item is a link.
   */
  target = input<string>();
  /**
   * The link's `rel` attribute. With `target="_blank"` it defaults to `noopener noreferrer`.
   */
  rel = input<string>();
  /** Whether the dropdown starts expanded on the expanded desktop nav; unset, it follows `selected`. */
  defaultOpen = input<boolean>();
  /**
   * Shorter label shown on the collapsed rail.
   */
  collapsedLabel = input<string>();

  protected readonly linkRel = computed(
    () =>
      this.rel() ?? (this.target() === "_blank" ? "noopener noreferrer" : null),
  );

  private readonly dropdownRef = contentChild(
    forwardRef(() => SideNavDropdownComponent),
  );
  private readonly tooltip = viewChild(TooltipComponent);

  get dropdown(): SideNavDropdownComponent | undefined {
    return this.dropdownRef();
  }

  textContent = signal("");

  sidenavService = inject(SideNavService);
  private readonly host = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly injector = inject(Injector);
  private readonly eventListeners: (() => void)[] = [];
  protected readonly panelId = `tedi-sidenav-item-panel-${nextId++}`;
  private textObserver?: MutationObserver;

  private readonly dropdownItems = signal<RegisteredDropdownItem[]>([]);
  private readonly hasSelected = computed(
    () =>
      this.selected() || this.dropdownItems().some((item) => item.selected()),
  );
  private contentReady = false;
  private wasSelected = false;
  private seededDropdown?: SideNavDropdownComponent;

  constructor() {
    effect(() => {
      const dropdown = this.dropdownRef();

      untracked(() => {
        if (this.contentReady && dropdown !== this.seededDropdown) {
          this.seedOpen();
        }
      });
    });

    effect(() => {
      const selected = this.hasSelected();

      untracked(() => {
        if (
          this.contentReady &&
          selected &&
          !this.wasSelected &&
          this.defaultOpen() === undefined
        ) {
          this.openInline();
        }

        this.wasSelected = selected;
      });
    });
  }

  ngOnInit() {
    this.sidenavService.registerItem(this);
  }

  /** @internal Reopens the current page's section, e.g. after the nav expands again. */
  openSelectedSection() {
    if (this.defaultOpen() !== false && this.hasSelected()) {
      this.openInline();
    }
  }

  /** @internal Opens the levels down to the current page in the mobile drawer. */
  openSelectedLevel() {
    if (this.dropdown && this.dropdownItems().some((item) => item.selected())) {
      this.dropdown.open.set(true);
      this.dropdownItems().forEach((item) => item.openSelectedLevel?.());
    }
  }

  /** @internal */
  registerDropdownItem(item: RegisteredDropdownItem) {
    this.dropdownItems.update((items) => [...items, item]);
  }

  /** @internal */
  unregisterDropdownItem(item: RegisteredDropdownItem) {
    this.dropdownItems.update((items) => items.filter((i) => i !== item));
  }

  private openInline() {
    if (
      this.dropdown &&
      !this.sidenavService.isCollapsed() &&
      !this.sidenavService.isMobile()
    ) {
      this.dropdown.open.set(true);
    }
  }

  ngOnDestroy() {
    this.sidenavService.unregisterItem(this);
    this.eventListeners.forEach((unlisten) => unlisten());
    this.textObserver?.disconnect();
  }

  ngAfterContentInit(): void {
    // Seed the initial expanded state before the first render so the dropdown
    // paints open without changing a just-checked binding.
    this.seedOpen();
    this.contentReady = true;
    this.wasSelected = this.hasSelected();
  }

  private seedOpen() {
    this.seededDropdown = this.dropdown;

    if (this.defaultOpen() ?? this.hasSelected()) {
      this.openInline();
    }
  }

  ngAfterViewInit(): void {
    if (this.host.nativeElement) {
      const hostEl = this.host.nativeElement as Element;
      const titleElement = hostEl.querySelector(".tedi-sidenav-item__text");

      if (titleElement?.textContent) {
        this.textContent.set(titleElement.textContent);
      }

      if (typeof MutationObserver !== "undefined") {
        this.textObserver = new MutationObserver(() => {
          const text = hostEl.querySelector(
            ".tedi-sidenav-item__text",
          )?.textContent;

          if (text?.trim()) {
            this.textContent.set(text);
          }
        });
        this.textObserver.observe(hostEl, {
          characterData: true,
          childList: true,
          subtree: true,
        });
      }
    }

    this.eventListeners.push(
      this.renderer.listen("document", "click", (event: MouseEvent) => {
        const dropdown = this.dropdown;

        if (dropdown && this.sidenavService.isCollapsed()) {
          const target = event.target as HTMLElement;

          if (this.sidenavService.keepsSecondaryOpenOnClick(target)) {
            return;
          }

          const clickedInsideDropdown = dropdown.element()?.contains(target);
          const clickedInsideTrigger = this.host.nativeElement.contains(target);

          if (!clickedInsideTrigger && !clickedInsideDropdown) {
            dropdown.open.set(false);
          }
        }
      }),
    );

    this.eventListeners.push(
      this.renderer.listen("document", "keydown", (event: KeyboardEvent) => {
        const dropdown = this.dropdown;

        if (
          event.key === "Escape" &&
          this.sidenavService.isCollapsed() &&
          dropdown?.open()
        ) {
          dropdown.open.set(false);
          setTimeout(() => this.focusTrigger(), 0);
        }
      }),
    );
  }

  /**
   * The full text already says the short label, so the full text alone is the item's name.
   * Otherwise the name starts with the short label, which is what is visible (WCAG 2.5.3).
   */
  protected readonly isCollapsedLabelInText = computed(() => {
    const label = this.collapsedLabel();

    return !!label && includesWord(this.textContent(), label);
  });

  protected readonly isCollapsedSecondary = computed(
    () => this.sidenavService.isCollapsed() && !this.sidenavService.isMobile(),
  );

  classes = computed(() => {
    const classList = ["tedi-sidenav-item"];

    if (
      this.selected() ||
      (this.isCollapsedSecondary() && this.dropdown?.open())
    ) {
      classList.push("tedi-sidenav-item--selected");
    }

    if (this.sidenavService.isMobileItemOpen() && !this.dropdown?.open()) {
      classList.push("tedi-sidenav-item--hidden");
    }

    return classList.join(" ");
  });

  /** @internal */
  focusTrigger(): void {
    (this.host.nativeElement as HTMLElement)
      .querySelector<HTMLElement>(".tedi-sidenav-item__title")
      ?.focus();
  }

  /** Following a link in the secondary sidenav closes it, as the page it covers changes. */
  protected handlePanelClick(event: MouseEvent): void {
    if (
      this.isCollapsedSecondary() &&
      this.dropdown?.open() &&
      (event.target as Element).closest("a")
    ) {
      this.sidenavService.closeSecondary();
    }
  }

  toggleDropdown() {
    if (!this.dropdown) {
      return;
    }

    const wasOpen = this.dropdown.open();
    const dropdown = this.dropdown;

    if (!wasOpen) {
      this.tooltip()?.hideTooltip();
    }

    this.dropdown.open.update((prev) => !prev);

    if (this.sidenavService.isCollapsed() || this.sidenavService.isMobile()) {
      afterNextRender(
        () => {
          if (!wasOpen) {
            const openDropdown = dropdown.element();
            const allTriggers = openDropdown?.querySelectorAll<HTMLElement>(
              ".tedi-sidenav-dropdown-item__trigger, .tedi-sidenav-dropdown-parent__row",
            );
            const firstFocusable = Array.from(allTriggers ?? []).find(
              (el) => el.offsetParent !== null && el.tabIndex >= 0,
            );
            firstFocusable?.focus();
          } else {
            this.focusTrigger();
          }
        },
        { injector: this.injector },
      );
    }
  }
}
