import { Directive } from "@angular/core";

/** Places an element before the icon and label of a `tedi-top-nav-item`. */
@Directive({
  selector: "[tediTopNavItemStart]",
  standalone: true,
})
export class TopNavItemStartDirective {}

/** Places an element after the label of a `tedi-top-nav-item`, e.g. a status badge. */
@Directive({
  selector: "[tediTopNavItemEnd]",
  standalone: true,
})
export class TopNavItemEndDirective {}
