import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from "@angular/core";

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
    "[class.tedi-sidenav-footer--sticky]": "sticky()",
  },
})
export class SideNavFooterComponent {
  /**
   * Keeps the footer in view at the bottom while a long menu scrolls.
   * @default true
   */
  sticky = input(true, { transform: booleanAttribute });
}
