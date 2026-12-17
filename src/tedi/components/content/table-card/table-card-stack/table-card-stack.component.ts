import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
} from "@angular/core";

/**
 * Stacks `tedi-table-card`s into one outlined block, e.g. a list of selectable
 * rows. The cards sit without a gap and share their borders. Only the first
 * and last card keep the outer radius.
 *
 * ```html
 * <tedi-table-card-stack>
 *   <tedi-table-card title="Meelis Mägi" selectable>…</tedi-table-card>
 *   <tedi-table-card title="Madis Tamm" selectable>…</tedi-table-card>
 * </tedi-table-card-stack>
 * ```
 */
@Component({
  selector: "tedi-table-card-stack",
  standalone: true,
  template: "<ng-content />",
  styleUrl: "./table-card-stack.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: "tedi-table-card-stack",
  },
})
export class TableCardStackComponent {}
