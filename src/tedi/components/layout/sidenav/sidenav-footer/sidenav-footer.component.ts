import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from "@angular/core";
import {
  Breakpoint,
  breakpointInput,
  BreakpointInput,
  BreakpointService,
} from "../../../../services/breakpoint/breakpoint.service";

const BREAKPOINTS_DESC: Exclude<Breakpoint, "xs">[] = [
  "xxl",
  "xl",
  "lg",
  "md",
  "sm",
];

/**
 * Footer of `nav[tedi-sidenav]`, pinned below the menu (e.g. account or language actions).
 * While the nav is collapsed it shows only its `[tedi-sidenav-footer-collapsed]` item,
 * and is hidden when it has none.
 *
 * Use it only when the page has no Header component; with a Header, the user actions belong there.
 *
 * ```html
 * <nav tedi-sidenav>
 *   <ul tedi-sidenav-list>…</ul>
 *   <div tedi-sidenav-footer>
 *     <button tedi-button variant="neutral-inverted">Mari Maasikas</button>
 *     <button tedi-sidenav-footer-collapsed icon="account_circle">Mari</button>
 *   </div>
 * </nav>
 * ```
 */
@Component({
  selector: "div[tedi-sidenav-footer]",
  standalone: true,
  template: "<ng-content></ng-content>",
  styleUrl: "./sidenav-footer.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: "tedi-sidenav-footer",
    "[class.tedi-sidenav-footer--sticky]": "isSticky()",
  },
})
export class SideNavFooterComponent {
  private readonly breakpointService = inject(BreakpointService);

  /**
   * Keeps the footer in view at the bottom while a long menu scrolls. Accepts a
   * `BreakpointInput<boolean>`, e.g. `{ xs: false, lg: true }` for a footer that is sticky on
   * desktop only.
   * @default true
   */
  sticky = input(
    { xs: true },
    {
      transform: (value: BreakpointInput<boolean> | string) =>
        typeof value === "object"
          ? breakpointInput(value)
          : { xs: booleanAttribute(value) },
    },
  );

  protected readonly isSticky = computed(() => {
    const sticky = this.sticky();
    const breakpoint = BREAKPOINTS_DESC.find(
      (name) =>
        sticky[name] !== undefined &&
        this.breakpointService.isAboveBreakpoint(name)(),
    );

    return breakpoint ? sticky[breakpoint] : sticky.xs;
  });
}
