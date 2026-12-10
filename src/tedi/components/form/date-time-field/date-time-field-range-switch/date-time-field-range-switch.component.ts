import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  ViewEncapsulation,
} from "@angular/core";
import { ButtonGroupComponent } from "../../../buttons/button-group/button-group.component";
import { ButtonGroupButtonDirective } from "../../../buttons/button-group/button-group-button/button-group-button.directive";
import { TediTranslationPipe } from "../../../../services/translation/translation.pipe";
import { EMPTY_TIME, RangeEnd } from "../date-time-field.util";

/**
 * Internal to `tedi-date-time-field`: the range-mode summary of both ends plus
 * the start/end tabs for the time picker panel below it. The parent renders
 * that panel as `role="tabpanel"` with `id` set to `panelId`.
 */
@Component({
  selector: "tedi-date-time-field-range-switch",
  standalone: true,
  templateUrl: "./date-time-field-range-switch.component.html",
  styleUrl: "./date-time-field-range-switch.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    ButtonGroupComponent,
    ButtonGroupButtonDirective,
    TediTranslationPipe,
  ],
  host: { class: "tedi-date-time-field-range-switch" },
})
export class DateTimeFieldRangeSwitchComponent {
  /** Formatted start date, empty when unset. */
  readonly fromDate = input<string>("");
  /** Start time, `null` while it is still to be picked. */
  readonly fromTime = input<string | null>(null);
  /** Formatted end date, empty when unset. */
  readonly toDate = input<string>("");
  /** End time, `null` while it is still to be picked. */
  readonly toTime = input<string | null>(null);
  readonly panelId = input.required<string>();
  readonly active = model<RangeEnd>("from");

  readonly ends: RangeEnd[] = ["from", "to"];

  summaryId(end: RangeEnd): string {
    return `${this.panelId()}-${end}-summary`;
  }

  /** `date time` for one end, empty until its date is picked. */
  summary(end: RangeEnd): string {
    const date = end === "from" ? this.fromDate() : this.toDate();
    if (!date) return "";
    const time = end === "from" ? this.fromTime() : this.toTime();
    return `${date} ${time ?? EMPTY_TIME}`;
  }

  /** `summary` with the unpicked time spelled out, for the tab's description. */
  spokenSummary(end: RangeEnd, notPicked: string): string {
    const date = end === "from" ? this.fromDate() : this.toDate();
    if (!date) return "";
    const time = end === "from" ? this.fromTime() : this.toTime();
    return `${date} ${time ?? notPicked}`;
  }

  tabId(end: RangeEnd): string {
    return `${this.panelId()}-${end}-tab`;
  }

  handleValueChange(value: string | string[] | undefined): void {
    if (value === "from" || value === "to") this.active.set(value);
  }
}
