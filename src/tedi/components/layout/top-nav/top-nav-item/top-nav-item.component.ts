import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  input,
  output,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { TOP_NAV_ENTRY } from "../top-nav-entry";
import { TopNavGroupComponent } from "../top-nav-group/top-nav-group.component";

/**
 * Item of a `tedi-top-nav`. With `tedi-top-nav-group` children it is a button that opens them
 * as a submenu, otherwise a link.
 */
@Component({
  selector: "tedi-top-nav-item",
  standalone: true,
  template: `
    <ng-template #start
      ><ng-content select="[tediTopNavItemStart]"
    /></ng-template>
    <ng-template #content><ng-content /></ng-template>
    <ng-template #end><ng-content select="[tediTopNavItemEnd]" /></ng-template>
    <!-- Keeps the groups out of the label. -->
    <ng-template><ng-content select="tedi-top-nav-group" /></ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: TOP_NAV_ENTRY,
      useExisting: forwardRef(() => TopNavItemComponent),
    },
  ],
})
export class TopNavItemComponent {
  /**
   * Marks the item as the current page or section; an item with a submenu starts open.
   * @default false
   */
  selected = input(false, { transform: booleanAttribute });
  /** Name of the icon before the label. */
  iconLeft = input<string>();
  /** Name of the icon after the label, e.g. `arrow_outward` for an external link. */
  iconRight = input<string>();
  /** URL of a plain `<a href>` link. Not used when the item has a submenu. */
  href = input<string>();
  /** Angular Router path; takes precedence over `href`. Not used when the item has a submenu. */
  route = input<string>();
  /** Where the link opens, e.g. `_blank` for a new tab. */
  target = input<string>();
  /** The link's `rel` attribute. With `target="_blank"` it defaults to `noopener noreferrer`. */
  rel = input<string>();
  /** Emits when the item is clicked, in the bar and in the mobile menu. */
  clicked = output<MouseEvent>();

  /** @internal */
  readonly start = viewChild.required<TemplateRef<unknown>>("start");
  /** @internal */
  readonly content = viewChild.required<TemplateRef<unknown>>("content");
  /** @internal */
  readonly end = viewChild.required<TemplateRef<unknown>>("end");
  /** @internal */
  readonly groups = contentChildren(TopNavGroupComponent);
  /** @internal */
  readonly hasSubmenu = computed(() => this.groups().length > 0);
}
