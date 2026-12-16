import { DOCUMENT, isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  PLATFORM_ID,
  ViewEncapsulation,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../base/icon/icon.component";
import {
  Breakpoint,
  BREAKPOINTS,
} from "../../../services/breakpoint/breakpoint.service";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { SideNavComponent } from "../sidenav/sidenav.component";
import { SideNavDropdownComponent } from "../sidenav/sidenav-dropdown/sidenav-dropdown.component";
import { SideNavDropdownItemComponent } from "../sidenav/sidenav-dropdown-item/sidenav-dropdown-item.component";
import { SideNavDropdownListComponent } from "../sidenav/sidenav-dropdown-list/sidenav-dropdown-list.component";
import { SideNavItemComponent } from "../sidenav/sidenav-item/sidenav-item.component";
import { SideNavListComponent } from "../sidenav/sidenav-list/sidenav-list.component";
import { SideNavOverlayComponent } from "../sidenav/sidenav-overlay/sidenav-overlay.component";
import { TOP_NAV_ENTRY } from "./top-nav-entry";
import { TopNavItemComponent } from "./top-nav-item/top-nav-item.component";

export type TopNavSubmenuFit = "full" | "content";
export type TopNavTextSize = "default" | "small";
export type TopNavMaxWidth =
  number | Exclude<Breakpoint, "xs"> | "none" | (string & Record<never, never>);

let nextId = 0;

@Component({
  selector: "tedi-top-nav",
  standalone: true,
  templateUrl: "./top-nav.component.html",
  styleUrl: "./top-nav.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    IconComponent,
    NgTemplateOutlet,
    RouterLink,
    SideNavComponent,
    SideNavDropdownComponent,
    SideNavDropdownItemComponent,
    SideNavDropdownListComponent,
    SideNavItemComponent,
    SideNavListComponent,
    SideNavOverlayComponent,
    TediTranslationPipe,
  ],
  host: {
    class: "tedi-top-nav",
    "[class.tedi-top-nav--text-small]": "textSize() === 'small'",
    "[class.tedi-top-nav--submenu-text-small]": "submenuTextSize() === 'small'",
  },
})
export class TopNavComponent {
  private readonly sidenavService = inject(SideNavService);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  /** Accessible name of the nav landmark. */
  ariaLabel = input.required<string>();
  /**
   * Breakpoint below which the bar becomes the mobile menu.
   * @default md
   */
  mobileBreakpoint = input<Breakpoint>("md");
  /**
   * Dims the page behind the open mobile menu.
   * @default true
   */
  showMobileOverlay = input(true, { transform: booleanAttribute });
  /**
   * Width of the submenu: `full` spans the navigation, `content` is as wide as its groups and
   * opens under its item.
   * @default full
   */
  submenuFit = input<TopNavSubmenuFit>("full");
  /**
   * Max width of the items and the full-width submenu inside the bar: a number of pixels, a CSS
   * length, a breakpoint name or `none`.
   * @default xxl
   */
  maxWidth = input<TopNavMaxWidth>("xxl");
  /**
   * Text size of the items in the bar: `default` (16px) or `small` (14px). The mobile menu keeps
   * its own size.
   * @default default
   */
  textSize = input<TopNavTextSize>("default");
  /**
   * Text size of the links in the submenu: `default` (16px) or `small` (14px). The mobile menu
   * keeps its own size.
   * @default default
   */
  submenuTextSize = input<TopNavTextSize>("default");

  protected readonly entries = contentChildren(TOP_NAV_ENTRY);
  protected readonly items = computed(() =>
    this.entries().filter(
      (entry): entry is TopNavItemComponent =>
        entry instanceof TopNavItemComponent,
    ),
  );
  protected readonly isMobile = this.sidenavService.isMobile;
  protected readonly panelId = `tedi-top-nav-submenu-${nextId++}`;

  private readonly selectedSubmenuItem = computed(
    () =>
      this.items().find((item) => item.hasSubmenu() && item.selected()) ?? null,
  );
  private userToggled = false;
  private readonly openState = linkedSignal<
    TopNavItemComponent | null,
    TopNavItemComponent | null
  >({
    source: this.selectedSubmenuItem,
    computation: (item, previous) =>
      this.userToggled ? (previous?.value ?? null) : item,
  });
  /** The item whose submenu is open, while it is still an item with groups. */
  protected readonly openItem = computed(() => {
    const open = this.openState();

    return open && open.hasSubmenu() && this.items().includes(open)
      ? open
      : null;
  });

  protected readonly resolvedMaxWidth = computed(() => {
    const maxWidth = this.maxWidth();

    if (maxWidth === "none" || maxWidth === 0) {
      return null;
    }

    if (typeof maxWidth === "number" || /^\d+(\.\d+)?$/.test(maxWidth)) {
      return Number(maxWidth) ? `${maxWidth}px` : null;
    }

    if (maxWidth === "xs") {
      return null;
    }

    return maxWidth in BREAKPOINTS
      ? `${BREAKPOINTS[maxWidth as Breakpoint]}rem`
      : maxWidth;
  });

  constructor() {
    effect(() => {
      this.sidenavService.desktopBreakpoint.set(this.mobileBreakpoint());
    });

    if (!isPlatformBrowser(inject(PLATFORM_ID))) {
      return;
    }

    effect((onCleanup) => {
      if (!this.openItem() || this.isMobile()) {
        return;
      }

      this.document.addEventListener("mousedown", this.handleMouseDown);
      this.document.addEventListener("keydown", this.handleKeydown);
      onCleanup(() => {
        this.document.removeEventListener("mousedown", this.handleMouseDown);
        this.document.removeEventListener("keydown", this.handleKeydown);
      });
    });

    effect((onCleanup) => {
      if (
        !this.openItem() ||
        this.isMobile() ||
        this.submenuFit() !== "content"
      ) {
        return;
      }

      const view = this.document.defaultView;

      afterNextRender(this.fitInlineSubmenu, { injector: this.injector });
      view?.addEventListener("resize", this.fitInlineSubmenu);
      onCleanup(() =>
        view?.removeEventListener("resize", this.fitInlineSubmenu),
      );
    });
  }

  /**
   * Keeps the content-width submenu in the viewport: no wider than it, and moved left by what
   * would otherwise run past the right edge.
   */
  private readonly fitInlineSubmenu = () => {
    const panel = this.host.nativeElement.querySelector<HTMLElement>(
      ".tedi-top-nav__submenu--inline",
    );

    if (!panel) {
      return;
    }

    const viewport = this.document.documentElement.clientWidth;

    panel.style.setProperty("--_top-nav-submenu-shift", "0px");
    panel.style.maxWidth = `${viewport}px`;

    const { left, right } = panel.getBoundingClientRect();
    const overflow = right - viewport;

    if (overflow > 0) {
      panel.style.setProperty(
        "--_top-nav-submenu-shift",
        `${Math.min(overflow, left)}px`,
      );
    }
  };

  protected isEntryItem(entry: unknown): entry is TopNavItemComponent {
    return entry instanceof TopNavItemComponent;
  }

  protected linkRel(link: {
    rel: () => string | undefined;
    target: () => string | undefined;
  }) {
    return (
      link.rel() ?? (link.target() === "_blank" ? "noopener noreferrer" : null)
    );
  }

  /** A link that opens in a new tab says so to screen readers. */
  protected opensNewTab(link: {
    target: () => string | undefined;
    href: () => string | undefined;
    route: () => string | undefined;
  }) {
    return link.target() === "_blank" && !!(link.href() || link.route());
  }

  protected toggleSubmenu(item: TopNavItemComponent, event: MouseEvent) {
    item.clicked.emit(event);
    this.userToggled = true;
    this.openState.set(this.openItem() === item ? null : item);
  }

  /** A link of the bar leads away, so an open submenu closes with it instead of staying on the new page. */
  protected followItem(item: TopNavItemComponent, event: MouseEvent) {
    item.clicked.emit(event);

    if (this.openItem()) {
      this.closeSubmenu();
    }
  }

  protected closeSubmenu() {
    this.userToggled = true;
    this.openState.set(null);
  }

  /**
   * Activates a subitem and closes the submenu. Focus goes back to the submenu's button, as the
   * subitem it was on is gone, unless the `clicked` handler has moved it elsewhere (into a dialog).
   */
  protected activateSubitem(
    subitem: { clicked: { emit: (event: MouseEvent) => void } },
    event: MouseEvent,
  ) {
    subitem.clicked.emit(event);

    const host = this.host.nativeElement;
    const active = this.document.activeElement;
    const inPanel =
      !!active &&
      host.contains(active) &&
      !!active.closest(".tedi-top-nav__submenu");
    const button = host.querySelector<HTMLElement>(
      '.tedi-top-nav__link[aria-expanded="true"]',
    );

    this.closeSubmenu();

    if (inPanel) {
      button?.focus();
    }
  }

  /** A followed link closes the mobile menu, which would otherwise stay open over the new page. */
  protected closeMobileMenuOnLink(event: MouseEvent) {
    if ((event.target as Element | null)?.closest("a")) {
      this.sidenavService.closeMobileDrawer();
    }
  }

  /** `clicked` of an item of the mobile menu, for a press on its own row and not on a subitem. */
  protected emitMobileClick(item: TopNavItemComponent, event: MouseEvent) {
    const target = event.target as HTMLElement | null;

    if (!target?.closest(".tedi-sidenav-dropdown-wrapper")) {
      item.clicked.emit(event);
    }
  }

  /**
   * The open full-width submenu's parts in the order Tab should follow. It is rendered after the
   * bar, so the DOM order differs: `null` when there is no such submenu to lead Tab through.
   */
  private fullSubmenuOrder() {
    if (this.submenuFit() !== "full" || !this.openItem()) {
      return null;
    }

    const host = this.host.nativeElement;
    const bar = Array.from(
      host.querySelectorAll<HTMLElement>(".tedi-top-nav__link"),
    );
    const button = bar.find(
      (link) => link.getAttribute("aria-expanded") === "true",
    );
    const panel = Array.from(
      host.querySelectorAll<HTMLElement>(".tedi-top-nav__subitem-link"),
    );

    if (!button || !panel.length) {
      return null;
    }

    return {
      button,
      first: panel[0],
      last: panel[panel.length - 1],
      next: bar[bar.indexOf(button) + 1] as HTMLElement | undefined,
      lastInBar: bar[bar.length - 1],
    };
  }

  /**
   * Leads Tab from the submenu's button into the submenu and from its last link on to the next
   * item of the bar, and back the same way. Tab from the end of the bar leaves the navigation
   * without walking into the submenu a second time.
   */
  protected handleTab(event: KeyboardEvent) {
    const order = event.key === "Tab" ? this.fullSubmenuOrder() : null;

    if (!order) {
      return;
    }

    const { button, first, last, next, lastInBar } = order;
    const from = event.target;

    if (!event.shiftKey && from === lastInBar && lastInBar !== button) {
      last.focus();
      return;
    }

    const forward = new Map<EventTarget | null, HTMLElement | undefined>([
      [button, first],
      [last, next],
    ]);
    const backward = new Map<EventTarget | null, HTMLElement | undefined>([
      [first, button],
      [next ?? null, next ? last : undefined],
    ]);
    const target = (event.shiftKey ? backward : forward).get(from);

    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

  /** Set while a press is in progress, so focus that a press brings is left where it lands. */
  protected pointerFocus = false;

  /**
   * Shift+Tab into the navigation from what follows it lands on the last link of the full-width
   * submenu, the last element in the DOM. Focus is sent to the end of the bar, which is last in
   * the order Tab follows.
   */
  protected handleFocusIn(event: FocusEvent) {
    const viaPointer = this.pointerFocus;

    this.pointerFocus = false;

    const order = viaPointer ? null : this.fullSubmenuOrder();
    const from = event.relatedTarget;

    if (
      order &&
      event.target === order.last &&
      order.lastInBar !== order.button &&
      from instanceof Node &&
      !this.host.nativeElement.contains(from)
    ) {
      order.lastInBar.focus();
    }
  }

  /**
   * The content-width submenu lies over the page, so it closes when focus moves on from its item:
   * left open, it would cover what gets focus next. The full-width one is in the flow and stays.
   */
  protected handleFocusOut(event: FocusEvent) {
    const next = event.relatedTarget;

    if (
      this.submenuFit() !== "content" ||
      !this.openItem() ||
      !(next instanceof Node)
    ) {
      return;
    }

    const item = (event.target as Element).closest(
      ".tedi-top-nav__item--has-inline-submenu",
    );

    if (item && !item.contains(next)) {
      this.closeSubmenu();
    }
  }

  private readonly handleMouseDown = (event: MouseEvent) => {
    if (!event.composedPath().includes(this.host.nativeElement)) {
      this.closeSubmenu();
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) {
      return;
    }

    // Escape pressed while focus is in another part of the page (a modal, a field) is not for the
    // navigation. No focused element counts as the navigation's: not every browser focuses a
    // button on click.
    const active = this.document.activeElement;

    if (
      active &&
      active !== this.document.body &&
      !this.host.nativeElement.contains(active)
    ) {
      return;
    }

    this.host.nativeElement
      .querySelector<HTMLElement>('.tedi-top-nav__link[aria-expanded="true"]')
      ?.focus();
    this.closeSubmenu();
  };
}
