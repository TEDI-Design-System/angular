import { FocusTrapFactory } from "@angular/cdk/a11y";
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostAttributeToken,
  HostListener,
  inject,
  Injector,
  input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  untracked,
  ViewEncapsulation,
} from "@angular/core";
import { DOCUMENT, isPlatformBrowser } from "@angular/common";

import {
  TooltipComponent,
  TooltipContentComponent,
  TooltipTriggerComponent,
} from "../../overlay/tooltip";
import { IconComponent } from "../../base/icon/icon.component";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { Breakpoint } from "../../../services/breakpoint/breakpoint.service";
import { OVERLAY_ROOT_SELECTOR } from "../../overlay/floating-overlay/floating-position-strategy";
import { TooltipDelay } from "../../overlay/tooltip/tooltip.component";

export type SideNavDensity = "default" | "medium" | "compact";
export type SideNavTextSize = "default" | "small";

/**
 * Elements that must stay available while the drawer is open: the backdrop (it closes the drawer),
 * the overlay roots (popovers, toasts) and the CDK live announcer.
 */
const KEEP_ACTIVE_SELECTOR = `tedi-sidenav-overlay, ${OVERLAY_ROOT_SELECTOR}, .cdk-live-announcer-element`;

/**
 * Makes everything outside the `keep` elements inert, which also hides it from assistive
 * technology. Elements that contain a `keep` element are walked into instead, since a descendant
 * of an inert element cannot be made active again. Elements that are already inert and the ones
 * matching `KEEP_ACTIVE_SELECTOR` are left alone. Returns a function that removes the attributes
 * it set.
 */
const hideOutside = (keep: HTMLElement[]): (() => void) => {
  const hidden: Element[] = [];
  const isKept = (el: Element) =>
    keep.includes(el as HTMLElement) || el.matches(KEEP_ACTIVE_SELECTOR);

  const walk = (parent: ParentNode) => {
    for (const child of Array.from(parent.children)) {
      if (isKept(child)) {
        continue;
      }

      if (keep.some((el) => child.contains(el))) {
        walk(child);
      } else if (!child.hasAttribute("inert")) {
        child.setAttribute("inert", "");
        hidden.push(child);
      }
    }
  };

  walk(keep[0].getRootNode() as ParentNode);

  return () => hidden.forEach((el) => el.removeAttribute("inert"));
};

@Component({
  selector: "nav[tedi-sidenav]",
  standalone: true,
  templateUrl: "./sidenav.component.html",
  styleUrl: "./sidenav.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    IconComponent,
    TediTranslationPipe,
    TooltipComponent,
    TooltipTriggerComponent,
    TooltipContentComponent,
  ],
  host: {
    "[class]": "classes()",
    "[attr.aria-label]": "ariaLabel() ?? staticAriaLabel",
    "[style.top.px]": "sidenavService.drawerTop()",
  },
})
export class SideNavComponent implements OnInit, OnDestroy {
  sidenavService = inject(SideNavService);
  private readonly translationService = inject(TediTranslationService);

  /**
   * Draws a divider line between items.
   * @default true
   */
  divided = input(true, { transform: booleanAttribute });
  /**
   * Density of the navigation items on desktop: `default` (72px), `medium` (56px) or `compact`
   * (40px). The mobile menu has a density of its own.
   * @default default
   */
  density = input<SideNavDensity>("default");
  /**
   * Text size of the navigation items on desktop: `default` (16px) or `small` (14px). `small`
   * applies to the `medium` and `compact` density only.
   * @default default
   */
  textSize = input<SideNavTextSize>("default");
  /**
   * Is navigation collapsible in desktop?
   * @default false
   */
  collapsible = input(false, { transform: booleanAttribute });
  /**
   * Whether the nav starts collapsed on desktop; needs `collapsible`.
   * @default false
   */
  defaultCollapsed = input(false, { transform: booleanAttribute });
  /**
   * Shows icons only while collapsed, without the item labels.
   * @default false
   */
  collapsedIconsOnly = input(false, { transform: booleanAttribute });
  /**
   * Shows an item's icon in the heading of its mobile subitem view.
   * @default false
   */
  showMobileHeadingIcon = input(false, { transform: booleanAttribute });
  /**
   * Time in ms the pointer has to stay on an item of the collapsed rail before its tooltip
   * opens. Keyboard focus opens it right away.
   * @default 300
   */
  tooltipDelay = input<TooltipDelay>(300);
  /**
   * Dims the page behind an open secondary sidenav; without it, a click on the page closes the
   * secondary sidenav only if it moves focus there.
   * @default true
   */
  showSecondaryOverlay = input(true, { transform: booleanAttribute });
  /**
   * Breakpoint from which the desktop navigation shows.
   * @default "lg"
   */
  desktopBreakpoint = input<Breakpoint>("lg");
  /** Accessible name of the nav landmark. */
  ariaLabel = input<string>();
  // A plain `aria-label="…"` attribute keeps working beside the input.
  protected readonly staticAriaLabel = inject(
    new HostAttributeToken("aria-label"),
    { optional: true },
  );
  /** Text of the mobile "back to main menu" button; defaults to the translated label. */
  backToMainMenuLabel = input<string>();
  /** Text of the mobile "back to parent menu" button; defaults to the parent item's text. */
  backToParentMenuLabel = input<string>();

  protected readonly backToMainText = computed(
    () =>
      this.backToMainMenuLabel() ||
      this.translationService.translate("sidenav.backToMainMenu"),
  );
  protected readonly backToParentText = computed(
    () => this.backToParentMenuLabel() || this.sidenavService.openItemText(),
  );

  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly focusTrapFactory = inject(FocusTrapFactory);

  constructor() {
    effect(() => {
      this.sidenavService.desktopBreakpoint.set(this.desktopBreakpoint());
    });

    effect(() => {
      const collapsible = this.collapsible();

      this.sidenavService.collapsible.set(collapsible);

      if (!collapsible) {
        this.sidenavService.isCollapsed.set(false);
      }
    });

    effect(() => {
      this.sidenavService.showMobileHeadingIcon.set(
        this.showMobileHeadingIcon(),
      );
    });

    effect(() => {
      this.sidenavService.tooltipDelay.set(this.tooltipDelay());
    });

    effect(() => {
      this.sidenavService.showSecondaryOverlay.set(this.showSecondaryOverlay());
    });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    effect((onCleanup) => {
      if (!this.sidenavService.isMobileDrawerOpen()) {
        return;
      }

      const previousOverflow = this.document.body.style.overflow;

      this.document.body.style.overflow = "hidden";
      onCleanup(() => {
        this.document.body.style.overflow = previousOverflow;
      });
    });

    // While the mobile drawer is open, keep focus inside it, move focus in on open
    // and make the page behind it inert.
    effect((onCleanup) => {
      if (!this.sidenavService.isMobileDrawerOpen()) {
        return;
      }

      const element = this.host.nativeElement;
      const focusTrap = this.focusTrapFactory.create(element);
      // The toggle stays active so it can close the drawer and take focus back on close.
      const toggle = untracked(this.sidenavService.toggleElement);
      const showOutside = hideOutside(toggle ? [element, toggle] : [element]);

      void focusTrap.focusInitialElementWhenReady();
      onCleanup(() => {
        focusTrap.destroy();
        showOutside();
      });
    });
  }

  /** Closes the secondary sidenav when keyboard focus moves out of the nav. */
  @HostListener("focusout", ["$event"])
  onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;

    if (
      next &&
      this.sidenavService.isSecondaryOpen() &&
      !this.host.nativeElement.contains(next)
    ) {
      this.sidenavService.closeSecondary();
    }
  }

  /** Following a link in the mobile drawer closes it, as the page it covers changes. */
  @HostListener("click", ["$event"])
  onClick(event: MouseEvent) {
    const link = (event.target as Element).closest("a[href]");
    const keepsPage =
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      !!link?.hasAttribute("download") ||
      (!!link?.getAttribute("target") &&
        link.getAttribute("target") !== "_self");

    if (link && !keepsPage && this.sidenavService.isMobileDrawerOpen()) {
      this.sidenavService.closeMobileDrawer();
    }
  }

  @HostListener("document:keydown.escape")
  onEscape() {
    if (this.sidenavService.isMobileDrawerOpen()) {
      this.sidenavService.closeMobileDrawer();
    }
  }

  ngOnInit() {
    this.sidenavService.registerNav(this.host.nativeElement);

    // Before collapsing: the service expands a collapsed nav it still takes for mobile.
    this.sidenavService.desktopBreakpoint.set(this.desktopBreakpoint());

    if (this.collapsible() && this.defaultCollapsed()) {
      this.sidenavService.isCollapsed.set(true);
    }
  }

  ngOnDestroy() {
    this.sidenavService.unregisterNav(this.host.nativeElement);
  }

  handleBackToMainMenu() {
    // Find the parent menu item to focus on
    const openItem = this.sidenavService
      .items()
      .find((item) => item.dropdown?.open());

    this.sidenavService.handleGoToMainMenu();

    afterNextRender(() => openItem?.focusTrigger(), {
      injector: this.injector,
    });
  }

  handleBackToParentMenu() {
    const dropdownItem = this.sidenavService.openDropdownItem();

    this.sidenavService.closeOpenDropdownItem();

    afterNextRender(() => dropdownItem?.focusTrigger(), {
      injector: this.injector,
    });
  }

  classes = computed(() => {
    // The mobile menu has a density of its own, so `density` and `textSize` are for desktop.
    const isMobile = this.sidenavService.isMobile();
    const classList = [
      "tedi-sidenav",
      "no-print",
      `tedi-sidenav--${isMobile ? "default" : this.density()}`,
    ];

    if (!isMobile && this.textSize() === "small") {
      classList.push("tedi-sidenav--text-small");
    }

    if (this.divided()) {
      classList.push("tedi-sidenav--divided");
    }

    if (this.sidenavService.isCollapsed()) {
      classList.push("tedi-sidenav--collapsed");

      if (this.collapsedIconsOnly()) {
        classList.push("tedi-sidenav--icons-only");
      }
    }

    if (this.sidenavService.isMobile()) {
      classList.push("tedi-sidenav--mobile");
    }

    if (this.sidenavService.isMobileItemOpen()) {
      classList.push("tedi-sidenav--mobile-item-open");
    }

    if (this.sidenavService.isMobileDropdownItemOpen()) {
      classList.push("tedi-sidenav--mobile-dropdown-item-open");
    }

    if (
      this.sidenavService.isMobile() &&
      !this.sidenavService.isMobileDrawerOpen()
    ) {
      classList.push("tedi-sidenav--hidden");
    }

    return classList.join(" ");
  });
}
