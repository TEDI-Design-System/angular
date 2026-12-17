import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { TopNavSubitemComponent } from "../top-nav-subitem/top-nav-subitem.component";

let nextId = 0;

/** Column of `tedi-top-nav-subitem` links in the submenu of a `tedi-top-nav-item`. */
@Component({
  selector: "tedi-top-nav-group",
  standalone: true,
  template: "",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class TopNavGroupComponent {
  /** Title above the links; without it the group is a plain list. */
  title = input<string>();
  /** Name of the icon before the title. */
  icon = input<string>();

  /** @internal */
  readonly subitems = contentChildren(TopNavSubitemComponent);
  /** @internal */
  readonly titleId = `tedi-top-nav-group-title-${nextId++}`;
}
