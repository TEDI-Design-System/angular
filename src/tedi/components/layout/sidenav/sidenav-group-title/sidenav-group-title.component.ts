import {
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { IconComponent } from "../../../base/icon/icon.component";

/**
 * Title for a group of sidenav items: an `li` inside the menu list, or a `div`
 * inside `div[tedi-sidenav-footer]` (e.g. an "Admin" section of footer actions).
 */
@Component({
  selector: "li[tedi-sidenav-group-title], div[tedi-sidenav-group-title]",
  standalone: true,
  templateUrl: "./sidenav-group-title.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [IconComponent],
  host: {
    class: "tedi-sidenav-group-title",
  },
})
export class SideNavGroupTitleComponent {
  /** Icon name shown before the title. */
  icon = input<string>();
}
