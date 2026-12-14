import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { HorizontalStepperItemComponent } from "./horizontal-stepper-item/horizontal-stepper-item.component";
import { BreakpointFlag } from "../../../services/breakpoint/breakpoint.service";

export type HorizontalStepperBackground = "default" | "transparent";

@Component({
  selector: "tedi-horizontal-stepper",
  templateUrl: "./horizontal-stepper.component.html",
  styleUrl: "./horizontal-stepper.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[class.tedi-horizontal-stepper]": "true",
    "[class.tedi-horizontal-stepper--transparent]":
      "resolvedBackgroundColor() === 'transparent'",
    "[class.tedi-horizontal-stepper--compact]": "compact() === true",
    "[class.tedi-horizontal-stepper--compact-sm]": "compact() === 'sm'",
    "[class.tedi-horizontal-stepper--compact-md]": "compact() === 'md'",
    "[class.tedi-horizontal-stepper--compact-lg]": "compact() === 'lg'",
    "[class.tedi-horizontal-stepper--compact-xl]": "compact() === 'xl'",
    "[class.tedi-horizontal-stepper--compact-xxl]": "compact() === 'xxl'",
    role: "navigation",
    "[attr.aria-label]": "ariaLabel()",
  },
})
export class HorizontalStepperComponent {
  /**
   * Accessible name for the navigation landmark.
   */
  ariaLabel = input<string>();
  /**
   * Background style of the stepper track.
   * @default "default"
   */
  backgroundColor = input<HorizontalStepperBackground | undefined>(undefined);
  /**
   * **Deprecated.** Use `backgroundColor` instead.
   * @deprecated Use `backgroundColor` instead.
   */
  background = input<HorizontalStepperBackground | undefined>(undefined);

  readonly resolvedBackgroundColor = computed<HorizontalStepperBackground>(
    () => this.backgroundColor() ?? this.background() ?? "default",
  );
  /**
   * Collapse labels so only indicators plus the selected step's label are visible.
   * `true` — always collapsed. A breakpoint (`'sm'`, `'md'`, `'lg'`, `'xl'`, `'xxl'`) — collapsed below that breakpoint. @default 'sm'
   */
  compact = input<BreakpointFlag>("sm");

  items = contentChildren(HorizontalStepperItemComponent);

  private assignStepNumbers = effect(() => {
    this.items().forEach((item, index) => {
      item._stepNumber.set(index + 1);
    });
  });
}
