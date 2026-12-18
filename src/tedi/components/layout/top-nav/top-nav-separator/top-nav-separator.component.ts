import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  ViewEncapsulation,
} from "@angular/core";
import { TOP_NAV_ENTRY } from "../top-nav-entry";

/** Vertical divider between the items of a `tedi-top-nav`. The mobile menu leaves it out. */
@Component({
  selector: "tedi-top-nav-separator",
  standalone: true,
  template: "",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: TOP_NAV_ENTRY,
      useExisting: forwardRef(() => TopNavSeparatorComponent),
    },
  ],
})
export class TopNavSeparatorComponent {}
