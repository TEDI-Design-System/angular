import { DOCUMENT, isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../base/icon/icon.component";
import { ClosingButtonComponent } from "../../../buttons/closing-button/closing-button.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TediTranslationPipe } from "../../../../services/translation/translation.pipe";
import { SideNavDropdownListComponent } from "../sidenav-dropdown-list/sidenav-dropdown-list.component";
import { SideNavItemComponent } from "../sidenav-item/sidenav-item.component";

let nextId = 0;

/**
 * A 2nd-level item. With a nested `ul[tedi-sidenav-dropdown-list]` it is also the parent
 * of a 3rd level: on desktop a link parent (`href` or `route`) stays a link and opens its
 * children from a separate toggle, a non-link parent's whole row is the toggle. On mobile
 * every parent drills from its whole row; a link parent's page opens from its drilled view.
 *
 * ```html
 * <li tedi-sidenav-dropdown-item href="/treatments">
 *   Treatments
 *   <ul tedi-sidenav-dropdown-list>
 *     <li tedi-sidenav-dropdown-item href="/treatments/active">Active</li>
 *   </ul>
 * </li>
 * ```
 */
@Component({
  selector: "li[tedi-sidenav-dropdown-item]",
  standalone: true,
  templateUrl: "./sidenav-dropdown-item.component.html",
  styleUrls: [
    "./sidenav-dropdown-item.component.scss",
    "./sidenav-dropdown-item-children.scss",
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    RouterLink,
    NgTemplateOutlet,
    IconComponent,
    ClosingButtonComponent,
    TediTranslationPipe,
  ],
  host: {
    "[class]": "classes()",
  },
})
export class SideNavDropdownItemComponent implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);
  /** @internal */
  readonly item = inject(SideNavItemComponent, { optional: true });
  protected readonly sidenavService = inject(SideNavService);
  private readonly trigger = viewChild<ElementRef<HTMLElement>>("trigger");
  private readonly children = contentChild(SideNavDropdownListComponent);
  private readonly nestedItems = contentChildren(SideNavDropdownItemComponent, {
    descendants: true,
  });
  protected readonly showTitle = computed(
    () => this.children()?.showTitle() ?? true,
  );

  protected readonly panelId = `tedi-sidenav-secondary-${nextId++}`;

  /**
   * Is navigation item selected
   * @default false
   */
  selected = input(false, { transform: booleanAttribute });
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

  /** The item's label, without its children. */
  textContent = signal("");
  /** For an item with children: open as a mobile drill panel, a desktop secondary sidenav or an inline list. */
  open = signal(false);

  /** The item has a nested `ul[tedi-sidenav-dropdown-list]`. */
  protected readonly hasChildren = computed(() => !!this.children());
  protected readonly isLink = computed(() => !!(this.route() || this.href()));

  protected readonly linkRel = computed(
    () =>
      this.rel() ?? (this.target() === "_blank" ? "noopener noreferrer" : null),
  );

  /**
   * On mobile a parent drills into its own view from its whole row. A link parent's
   * page opens from that view, where the parent leads as a link.
   */
  protected readonly isDrillable = computed(
    () => this.hasChildren() && this.sidenavService.isMobile(),
  );

  /**
   * On the expanded desktop nav a parent opens its children in a secondary sidenav
   * next to the main one.
   */
  protected readonly hasSecondary = computed(
    () =>
      this.hasChildren() &&
      !this.sidenavService.isMobile() &&
      !this.sidenavService.isCollapsed(),
  );

  /**
   * On the collapsed nav the parent already sits in its item's secondary sidenav,
   * so it expands its children inline instead.
   */
  protected readonly isInlineToggle = computed(
    () =>
      this.hasChildren() &&
      !this.sidenavService.isMobile() &&
      this.sidenavService.isCollapsed(),
  );

  /** Its pages are out of sight in the secondary sidenav, so the row marks the current one. */
  protected readonly holdsCurrentPage = computed(
    () =>
      this.hasSecondary() &&
      !this.selected() &&
      this.nestedItems().some((item) => item.selected()),
  );

  protected readonly isSecondaryOpen = computed(
    () => this.hasSecondary() && this.open(),
  );

  /**
   * The row is itself the trigger: on mobile for every parent until drilled open, on
   * desktop for a non-link parent.
   */
  protected readonly isRowTrigger = computed(
    () =>
      (this.isDrillable() && !this.open()) ||
      (!this.isLink() && (this.hasSecondary() || this.isInlineToggle())),
  );

  /** The item renders as a link: not while its row drills open a mobile view. */
  protected readonly rendersLink = computed(
    () => this.isLink() && !(this.isDrillable() && !this.open()),
  );

  /** On desktop a link parent stays a link; a separate button next to it opens its children. */
  protected readonly hasToggleButton = computed(
    () => this.isLink() && (this.hasSecondary() || this.isInlineToggle()),
  );

  classes = computed(() => {
    if (!this.hasChildren()) {
      return this.selected()
        ? "tedi-sidenav-dropdown-item tedi-sidenav-dropdown-item--selected"
        : "tedi-sidenav-dropdown-item";
    }

    const classList = ["tedi-sidenav-dropdown-parent"];

    if (!this.isLink()) {
      classList.push("tedi-sidenav-dropdown-parent--plain");
    }

    if (this.hasSecondary()) {
      classList.push("tedi-sidenav-dropdown-parent--secondary");
    }

    if (this.open()) {
      classList.push("tedi-sidenav-dropdown-parent--open");
    }

    return classList.join(" ");
  });

  constructor() {
    effect(() => {
      const dropdown = this.item?.dropdown;

      if (this.isSecondaryOpen() && dropdown && !dropdown.open()) {
        this.close();
      }
    });

    effect(() => {
      if (!this.hasChildren()) {
        untracked(() => this.close());
      }
    });

    effect(() => {
      this.sidenavService.isMobile();
      this.sidenavService.isCollapsed();
      untracked(() => this.close());
    });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    effect((onCleanup) => {
      const trigger = this.trigger()?.nativeElement;

      if (!trigger) {
        return;
      }

      const readText = () =>
        this.textContent.set(
          Array.from(trigger.childNodes)
            .filter(
              (node) =>
                node.nodeType === Node.TEXT_NODE ||
                (node instanceof Element && !node.matches("tedi-icon")),
            )
            .map((node) => node.textContent)
            .join("")
            .trim(),
        );

      readText();

      if (typeof MutationObserver === "undefined") {
        return;
      }

      const observer = new MutationObserver(readText);

      observer.observe(trigger, {
        characterData: true,
        childList: true,
        subtree: true,
      });
      onCleanup(() => observer.disconnect());
    });

    effect((onCleanup) => {
      if (!this.isSecondaryOpen()) {
        return;
      }

      const handleKeydown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          this.close(true);
        }
      };
      const handleClick = (event: MouseEvent) => {
        const target = event.target as Node;

        if (this.sidenavService.keepsSecondaryOpenOnClick(target)) {
          return;
        }

        if (!this.host.nativeElement.contains(target)) {
          this.close();
        }
      };

      this.document.addEventListener("keydown", handleKeydown);
      this.document.addEventListener("click", handleClick);
      onCleanup(() => {
        this.document.removeEventListener("keydown", handleKeydown);
        this.document.removeEventListener("click", handleClick);
      });
    });
  }

  ngOnInit(): void {
    this.item?.registerDropdownItem(this);
  }

  ngOnDestroy(): void {
    this.item?.unregisterDropdownItem(this);
    this.sidenavService.clearOpenDropdownItem(this);
  }

  /** @internal Drills into its view in the mobile drawer when the current page is in it. */
  openSelectedLevel(): void {
    if (
      this.isDrillable() &&
      this.nestedItems().some((item) => item.selected())
    ) {
      this.open.set(true);
      this.sidenavService.setOpenDropdownItem(this);
    }
  }

  /** Opens or closes the children of an item that has them. */
  toggle(): void {
    const next = !this.open();
    this.open.set(next);

    if (this.isInlineToggle()) {
      return;
    }

    if (next) {
      this.sidenavService.setOpenDropdownItem(this);
      this.focusFirstItem();
    } else {
      this.sidenavService.clearOpenDropdownItem(this);
    }
  }

  private focusFirstItem(): void {
    afterNextRender(
      () => {
        const host = this.host.nativeElement;

        if (this.isDrillable() && this.isLink()) {
          host
            .querySelector<HTMLElement>(
              ".tedi-sidenav-dropdown-parent__row > a.tedi-sidenav-dropdown-item__trigger",
            )
            ?.focus();
          return;
        }

        const triggers = host.querySelectorAll<HTMLElement>(
          ".tedi-sidenav-dropdown-parent__panel :is(.tedi-sidenav-dropdown-item__trigger, .tedi-sidenav-dropdown-parent__row)",
        );
        Array.from(triggers)
          .find((element) => element.tabIndex >= 0)
          ?.focus();
      },
      { injector: this.injector },
    );
  }

  protected handlePanelClick(event: MouseEvent): void {
    if (this.isSecondaryOpen() && (event.target as Element).closest("a")) {
      this.close();
    }
  }

  /** Closes the children of an item that has them. */
  close(focusTrigger = false): void {
    if (!this.open()) {
      return;
    }

    this.open.set(false);
    this.sidenavService.clearOpenDropdownItem(this);

    if (focusTrigger) {
      this.focusTrigger();
    }
  }

  /** @internal */
  focusTrigger(): void {
    const host = this.host.nativeElement;
    const find = () =>
      host.querySelector<HTMLElement>(
        ".tedi-sidenav-dropdown-parent__toggle, .tedi-sidenav-dropdown-parent__row--trigger",
      );
    const trigger = find();

    if (trigger) {
      trigger.focus();
      return;
    }

    // The row becomes a button again only once the closed state has rendered.
    afterNextRender(() => find()?.focus(), { injector: this.injector });
  }
}
