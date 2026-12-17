import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { IconComponent } from "../../../base/icon/icon.component";

/**
 * What `div[tedi-sidenav-footer]` shows while the nav is collapsed: a rail item
 * with an icon and a short label. Apply it to the `<button>` or `<a>` that replaces
 * the footer's regular content on the rail.
 *
 * ```html
 * <div tedi-sidenav-footer>
 *   <button tedi-button variant="neutral-inverted">Mari Maasikas</button>
 *   <button tedi-sidenav-footer-collapsed icon="account_circle" caret aria-label="Mari Maasikas">
 *     Mari
 *   </button>
 * </div>
 * ```
 */
@Component({
  selector: "[tedi-sidenav-footer-collapsed]",
  standalone: true,
  templateUrl: "./sidenav-footer-collapsed.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [IconComponent],
  host: {
    class: "tedi-sidenav-footer-collapsed",
  },
})
export class SideNavFooterCollapsedComponent {
  /**
   * Name of the icon above the label.
   */
  icon = input.required<string>();
  /**
   * Shows a › next to the icon (visual only).
   * @default false
   */
  caret = input(false, { transform: booleanAttribute });
}
