import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { SideNavSecondaryTextSize } from "../sidenav-dropdown/sidenav-dropdown.component";

/**
 * Nested list that makes a `li[tedi-sidenav-dropdown-item]` the parent of a 3rd level.
 * Renders as a real `<ul>` holding the child `li[tedi-sidenav-dropdown-item]`s.
 */
@Component({
  selector: "ul[tedi-sidenav-dropdown-list]",
  standalone: true,
  template: "<ng-content></ng-content>",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: "tedi-sidenav-dropdown-list",
    "[class.tedi-sidenav-dropdown-list--small]": 'textSize() === "small"',
    "[class.tedi-sidenav-dropdown-list--divided]": "divided()",
  },
})
export class SideNavDropdownListComponent {
  /**
   * Text size of the items when they show in a secondary sidenav: `default` (16px) or
   * `small` (14px).
   * @default "default"
   */
  textSize = input<SideNavSecondaryTextSize>("default");
  /**
   * Draw a line between the items when they show in a secondary sidenav.
   * @default false
   */
  divided = input(false, { transform: booleanAttribute });
  /**
   * Show the parent's name as the title of the secondary sidenav, whether or not the parent
   * has its own page.
   * @default true
   */
  showTitle = input(true, { transform: booleanAttribute });
}
