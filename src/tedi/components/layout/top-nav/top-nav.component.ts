import { DOCUMENT, isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  inject,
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
import { SideNavComponent } from "../sidenav/sidenav.component";
import { SideNavDropdownComponent } from "../sidenav/sidenav-dropdown/sidenav-dropdown.component";
import { SideNavDropdownItemComponent } from "../sidenav/sidenav-dropdown-item/sidenav-dropdown-item.component";
import { SideNavGroupTitleComponent } from "../sidenav/sidenav-group-title/sidenav-group-title.component";
import { SideNavItemComponent } from "../sidenav/sidenav-item/sidenav-item.component";
import { SideNavListComponent } from "../sidenav/sidenav-list/sidenav-list.component";
import { SideNavOverlayComponent } from "../sidenav/sidenav-overlay/sidenav-overlay.component";
import { TOP_NAV_ENTRY } from "./top-nav-entry";
import { TopNavItemComponent } from "./top-nav-item/top-nav-item.component";

export type TopNavSubmenuFit = "full" | "content";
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
    SideNavGroupTitleComponent,
    SideNavItemComponent,
    SideNavListComponent,
    SideNavOverlayComponent,
  ],
  host: {
    class: "tedi-top-nav",
  },
})
export class TopNavComponent {
  private readonly sidenavService = inject(SideNavService);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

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
  }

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

  protected toggleSubmenu(item: TopNavItemComponent, event: MouseEvent) {
    item.clicked.emit(event);
    this.userToggled = true;
    this.openState.set(this.openItem() === item ? null : item);
  }

  protected closeSubmenu() {
    this.userToggled = true;
    this.openState.set(null);
  }

  /** `clicked` of an item of the mobile menu, for a press on its own row and not on a subitem. */
  protected emitMobileClick(item: TopNavItemComponent, event: MouseEvent) {
    const target = event.target as HTMLElement | null;

    if (!target?.closest(".tedi-sidenav-dropdown-wrapper")) {
      item.clicked.emit(event);
    }
  }

  /**
   * The full-width submenu is rendered after the bar, so Tab is led from its button into it and
   * from its last link on to the next item of the bar, and back the same way.
   */
  protected handleTab(event: KeyboardEvent) {
    if (
      event.key !== "Tab" ||
      this.submenuFit() !== "full" ||
      !this.openItem()
    ) {
      return;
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
      return;
    }

    const next = bar[bar.indexOf(button) + 1];
    const last = panel[panel.length - 1];
    let target: HTMLElement | undefined;

    if (event.shiftKey) {
      if (event.target === panel[0]) {
        target = button;
      } else if (next && event.target === next) {
        target = last;
      }
    } else if (event.target === button) {
      target = panel[0];
    } else if (event.target === last) {
      target = next;
    }

    if (target) {
      event.preventDefault();
      target.focus();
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
