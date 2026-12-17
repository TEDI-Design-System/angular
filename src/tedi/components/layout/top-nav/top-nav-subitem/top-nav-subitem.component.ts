import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";

/** Link inside a `tedi-top-nav-group`. */
@Component({
  selector: "tedi-top-nav-subitem",
  standalone: true,
  template: "<ng-template #content><ng-content /></ng-template>",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class TopNavSubitemComponent {
  /**
   * Marks the link as the current page.
   * @default false
   */
  selected = input(false, { transform: booleanAttribute });
  /** URL of a plain `<a href>` link. */
  href = input<string>();
  /** Angular Router path; takes precedence over `href`. */
  route = input<string>();
  /** Where the link opens, e.g. `_blank` for a new tab. */
  target = input<string>();
  /** The link's `rel` attribute. With `target="_blank"` it defaults to `noopener noreferrer`. */
  rel = input<string>();
  /** Emits when the link is clicked, in the submenu and in the mobile menu. */
  clicked = output<MouseEvent>();

  /** @internal */
  readonly content = viewChild.required<TemplateRef<unknown>>("content");
}
