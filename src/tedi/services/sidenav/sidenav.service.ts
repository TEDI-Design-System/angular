import {
  afterNextRender,
  computed,
  effect,
  inject,
  Injectable,
  Injector,
  PLATFORM_ID,
  signal,
  untracked,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import {
  Breakpoint,
  BreakpointService,
} from "../breakpoint/breakpoint.service";
import type { SideNavItemComponent } from "../../components/layout/sidenav/sidenav-item/sidenav-item.component";
import type { SideNavDropdownItemComponent } from "../../components/layout/sidenav/sidenav-dropdown-item/sidenav-dropdown-item.component";

@Injectable({ providedIn: "root" })
export class SideNavService {
  private readonly breakpointService = inject(BreakpointService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);

  items = signal<SideNavItemComponent[]>([]);
  desktopBreakpoint = signal<Breakpoint>("lg");
  isMobile = this.breakpointService.isBelowBreakpoint(this.desktopBreakpoint);
  isMobileOpen = signal(false);
  isCollapsed = signal(false);
  // Mirrors the nav's `collapsible` input for the header's collapse toggle.
  collapsible = signal(false);
  // A `div[tedi-sidenav-header]` hosts the collapse toggle instead of the floating button.
  hasHeader = signal(false);
  // Mirrors the nav's `showMobileHeadingIcon` input for the items.
  showMobileHeadingIcon = signal(false);
  // Mirrors the nav's `tooltipDelay` input for the items' tooltips on the collapsed rail.
  tooltipDelay = signal<0 | 100 | 200 | 300>(300);
  // Mirrors the nav's `showSecondaryOverlay` input for the overlay.
  showSecondaryOverlay = signal(true);
  isMobileDrawerOpen = computed(() => this.isMobile() && this.isMobileOpen());

  /**
   * Last registered toggle. Registering a second one supersedes the first. Reactive so
   * that (un)registering while the drawer is open re-resolves the measured anchor.
   */
  private readonly toggle = signal<HTMLElement | null>(null);
  private readonly offsetTop = signal(0);

  /** The registered toggle element, or `null` when none is registered. */
  readonly toggleElement = this.toggle.asReadonly();

  /**
   * Distance in pixels from the top of the viewport where the mobile navigation and
   * its overlay start, so both open below the header that holds the toggle.
   * `null` whenever the mobile navigation is not open.
   */
  drawerTop = computed(() =>
    this.isMobileDrawerOpen() ? this.offsetTop() : null,
  );

  openDropdownItem = signal<SideNavDropdownItemComponent | null>(null);

  isDesktopDropdownItemOpen = computed(
    () =>
      !this.isMobile() &&
      !this.isCollapsed() &&
      this.openDropdownItem() !== null,
  );

  isCollapsedItemOpen = computed(
    () =>
      !this.isMobile() &&
      this.isCollapsed() &&
      this.items().some((item) => item.dropdown?.open()),
  );

  isSecondaryOpen = computed(
    () => this.isDesktopDropdownItemOpen() || this.isCollapsedItemOpen(),
  );

  private readonly nav = signal<HTMLElement | null>(null);
  private readonly navRect = signal<{
    top: number;
    right: number;
    bottom: number;
    viewportHeight: number;
    viewportWidth: number;
    panelWidth: number;
    originTop: number;
    originLeft: number;
  } | null>(null, {
    equal: (a, b) =>
      a === b ||
      (!!a &&
        !!b &&
        a.top === b.top &&
        a.right === b.right &&
        a.bottom === b.bottom &&
        a.viewportHeight === b.viewportHeight &&
        a.viewportWidth === b.viewportWidth &&
        a.panelWidth === b.panelWidth &&
        a.originTop === b.originTop &&
        a.originLeft === b.originLeft),
  });

  /**
   * Where the desktop secondary sidenav and its overlay start: right of the nav,
   * from the nav top (clamped to the viewport top). Without room beside the nav the
   * secondary sidenav moves left over it, so it stays in the viewport. `height` ends it
   * where the nav ends, or at the viewport bottom when the nav runs past it.
   * `null` while no secondary sidenav is open.
   * Relative to the containing block of `position: fixed` elements, which is the
   * viewport unless an ancestor is transformed (e.g. a Storybook docs block).
   */
  secondaryPosition = computed(() => {
    const rect = this.navRect();

    if (!this.isSecondaryOpen() || !rect) {
      return null;
    }

    const top = Math.max(0, rect.top);
    const left =
      rect.viewportWidth && rect.panelWidth
        ? Math.max(
            0,
            Math.min(rect.right, rect.viewportWidth - rect.panelWidth),
          )
        : rect.right;

    return {
      top: top - rect.originTop,
      left: left - rect.originLeft,
      height: Math.max(0, Math.min(rect.bottom, rect.viewportHeight) - top),
    };
  });

  constructor() {
    effect(() => {
      if (this.isMobile() && this.isCollapsed()) {
        this.isCollapsed.set(false);
      }
    });

    // The mobile drawer opens on the level of the current page, or on the main menu. A closed
    // drawer leaves no level open, so none shows up as an open section on desktop.
    let wasDrawerOpen = false;
    effect(() => {
      const isOpen = this.isMobileDrawerOpen();

      untracked(() => {
        if (isOpen !== wasDrawerOpen) {
          this.handleGoToMainMenu();
        }

        if (isOpen && !wasDrawerOpen) {
          this.items().forEach((item) => item.openSelectedLevel());
        }

        wasDrawerOpen = isOpen;
      });
    });

    // Going from mobile to desktop (e.g. rotating a tablet) shows the current page's section again.
    let wasMobile = false;
    effect(() => {
      const isMobile = this.isMobile();

      untracked(() => {
        if (wasMobile && !isMobile) {
          this.items().forEach((item) => item.openSelectedSection());
        }

        wasMobile = isMobile;
      });
    });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    effect((onCleanup) => {
      if (!this.isMobileDrawerOpen()) {
        return;
      }

      const toggle = this.toggle();
      const anchor = toggle?.closest("header") ?? toggle;

      if (!anchor) {
        this.offsetTop.set(0);
        return;
      }

      const measure = () =>
        this.offsetTop.set(Math.max(0, anchor.getBoundingClientRect().bottom));

      measure();

      if (typeof ResizeObserver === "undefined") {
        return;
      }

      const observer = new ResizeObserver(measure);

      observer.observe(anchor);
      onCleanup(() => observer.disconnect());
    });

    effect((onCleanup) => {
      const nav = this.nav();

      if (!this.isSecondaryOpen() || !nav) {
        return;
      }

      // As wide as a secondary sidenav, to measure the room it needs.
      const probe = nav.ownerDocument.createElement("div");
      probe.style.cssText =
        "position:fixed;top:0;left:0;width:var(--navigation-vertical-item-width-default);height:0;visibility:hidden;pointer-events:none";
      nav.appendChild(probe);

      const measure = () => {
        const { top, right, bottom } = nav.getBoundingClientRect();
        const origin = probe.getBoundingClientRect();
        this.navRect.set({
          top,
          right,
          bottom,
          viewportHeight: nav.ownerDocument.documentElement.clientHeight,
          viewportWidth: nav.ownerDocument.documentElement.clientWidth,
          panelWidth: origin.width,
          originTop: origin.top,
          originLeft: origin.left,
        });
      };

      let frame = 0;
      const handleScroll = () => {
        frame ||= requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
      };

      measure();
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", handleScroll, {
        capture: true,
        passive: true,
      });

      const observer =
        typeof ResizeObserver === "undefined"
          ? null
          : new ResizeObserver(measure);

      observer?.observe(nav);
      // The nav also moves when the page around it changes size, e.g. a banner above it.
      observer?.observe(nav.ownerDocument.body);
      onCleanup(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", measure);
        window.removeEventListener("scroll", handleScroll, { capture: true });
        observer?.disconnect();
        probe.remove();
      });
    });
  }

  /** @internal */
  registerItem(item: SideNavItemComponent) {
    this.items.update((list) => [...list, item]);
  }

  /** @internal */
  unregisterItem(item: SideNavItemComponent) {
    this.items.update((list) => list.filter((i) => i !== item));
  }

  /** @internal */
  registerToggle(element: HTMLElement) {
    this.toggle.set(element);
  }

  /** @internal */
  unregisterToggle(element: HTMLElement) {
    if (this.toggle() === element) {
      this.toggle.set(null);
    }
  }

  /** @internal */
  registerNav(element: HTMLElement) {
    this.nav.set(element);
  }

  /** @internal */
  unregisterNav(element: HTMLElement) {
    if (this.nav() === element) {
      this.nav.set(null);
    }
  }

  setOpenDropdownItem(item: SideNavDropdownItemComponent) {
    const current = this.openDropdownItem();
    if (current && current !== item) {
      current.open.set(false);
    }
    this.openDropdownItem.set(item);
  }

  clearOpenDropdownItem(item: SideNavDropdownItemComponent) {
    if (this.openDropdownItem() === item) {
      this.openDropdownItem.set(null);
    }
  }

  closeMobileDrawer() {
    this.isMobileOpen.set(false);
    this.toggle()?.focus();
  }

  handleGoToMainMenu() {
    this.openDropdownItem()?.open.set(false);
    this.openDropdownItem.set(null);
    this.items().forEach((item) => item.dropdown?.open.set(false));
  }

  closeOpenDropdownItem() {
    this.openDropdownItem()?.open.set(false);
    this.openDropdownItem.set(null);
  }

  /**
   * Without the overlay the page stays in use beside the secondary sidenav, so a click on the
   * page leaves the secondary sidenav open. A click elsewhere in the nav still closes it.
   */
  keepsSecondaryOpenOnClick(target: Node) {
    return !this.showSecondaryOverlay() && !this.nav()?.contains(target);
  }

  closeSecondary() {
    if (this.isCollapsedItemOpen()) {
      this.handleGoToMainMenu();
    } else {
      this.closeOpenDropdownItem();
    }
  }

  handleCollapse() {
    this.handleGoToMainMenu();
    this.isCollapsed.update((prev) => !prev);

    if (!this.isCollapsed()) {
      this.items().forEach((item) => item.openSelectedSection());
    }
  }

  /**
   * Collapse toggle click: with a header, the toggle moves between the header
   * (expanded) and the floating button (collapsed), so keep focus on whichever is shown.
   */
  toggleCollapse() {
    this.handleCollapse();

    afterNextRender(
      () =>
        this.nav()
          ?.querySelector<HTMLElement>(
            ".tedi-sidenav__collapse, .tedi-sidenav-header__collapse",
          )
          ?.focus(),
      { injector: this.injector },
    );
  }

  /**
   * The collapse toggle takes focus after a click, which would open its tooltip for
   * mouse users too, so only keyboard focus reaches the tooltip trigger.
   */
  keepCollapseTooltipForKeyboard(event: FocusEvent) {
    if (!(event.target as HTMLElement).matches(":focus-visible")) {
      event.stopPropagation();
    }
  }

  isMobileItemOpen = computed(() => {
    return (
      this.isMobile() && this.items().some((item) => item.dropdown?.open())
    );
  });

  // A 3rd-level panel is drilled open on mobile.
  isMobileDropdownItemOpen = computed(
    () => this.isMobile() && this.openDropdownItem() !== null,
  );

  // Label for the second back button: the name of the top-level item that owns the open
  // 3rd-level panel.
  openItemText = computed(
    () =>
      (
        this.openDropdownItem()?.item ??
        this.items().find((item) => item.dropdown?.open())
      )?.textContent() ?? "",
  );

  tooltipEnabled = computed(() => {
    return (
      this.isCollapsed() && !this.items().some((item) => item.dropdown?.open())
    );
  });
}
