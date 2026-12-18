import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  input,
  model,
  signal,
  ViewEncapsulation,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { IconComponent } from "../../base/icon/icon.component";
import {
  HeadingModifiers,
  TextComponent,
} from "../../base/text/text.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { SheetComponent } from "../../overlay/sheet/sheet.component";
import { SheetContentDirective } from "../../overlay/sheet/sheet-content.directive";
import { SheetTriggerDirective } from "../../overlay/sheet/sheet-trigger.directive";
import { SheetHeaderComponent } from "../../overlay/sheet/sheet-header/sheet-header.component";
import { SheetBodyComponent } from "../../overlay/sheet/sheet-body/sheet-body.component";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { CardStepperStepComponent } from "./card-stepper-step/card-stepper-step.component";
import { CardStepperSubStepComponent } from "./card-stepper-sub-step/card-stepper-sub-step.component";
import { VerticalStepNumberComponent } from "../vertical-stepper/vertical-step-number/vertical-step-number.component";
import { VerticalStepperComponent } from "../vertical-stepper/vertical-stepper.component";
import { VerticalStepperItemComponent } from "../vertical-stepper/vertical-stepper-item/vertical-stepper-item.component";

export type CardStepperDescriptionPosition = "top" | "bottom";
export type CardStepperCounterPosition = "inline" | "top" | "bottom";
export type CardStepperAllowJump = boolean | "completed" | "completed-or-next";
export type CardStepperHeadingLevel = Exclude<HeadingModifiers, "h1">;

interface CardStepperListSubStep {
  subStep: CardStepperSubStepComponent;
  selected: boolean;
  disabled: boolean;
}

interface CardStepperListStep {
  step: CardStepperStepComponent;
  /** Not available in the list: disabled, or excluded by `allowJump`. */
  disabled: boolean;
  /** Whether `allowJump` lets this step be picked. */
  navigable: boolean;
  selected: boolean;
  opened: boolean;
  /**
   * Title control when the step's selectability differs from the item's own
   * default (a button for a leaf, text for a parent), or `null` when it matches.
   */
  ownTitle: "button" | "text" | null;
  subSteps: CardStepperListSubStep[];
}

@Component({
  selector: "tedi-card-stepper",
  imports: [
    NgTemplateOutlet,
    IconComponent,
    TextComponent,
    ButtonComponent,
    TediTranslationPipe,
    VerticalStepNumberComponent,
    VerticalStepperComponent,
    VerticalStepperItemComponent,
    SheetComponent,
    SheetContentDirective,
    SheetTriggerDirective,
    SheetHeaderComponent,
    SheetBodyComponent,
  ],
  templateUrl: "./card-stepper.component.html",
  styleUrl: "./card-stepper.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-card-stepper",
    "[class.tedi-card-stepper--reserve-description]": "reserveDescription()",
    "[class.tedi-card-stepper--progress-flush]": "progressFlush()",
    role: "group",
    "[attr.aria-label]": "ariaLabel()",
  },
})
export class CardStepperComponent {
  /**
   * Accessible name for the card group.
   */
  ariaLabel = input<string>();
  /**
   * Show the active step number. Replaced by the back arrow with `showNavigation`.
   * @default true
   */
  showStepNumber = input(true, { transform: booleanAttribute });
  /**
   * Show the active step's completed or error icon in the title row.
   * @default false
   */
  showStatusIcon = input(false, { transform: booleanAttribute });
  /**
   * Whether the active step's description sits above or below its label.
   * @default "bottom"
   */
  descriptionPosition = input<CardStepperDescriptionPosition>("bottom");
  /**
   * Position of the `N / M` counter: beside the controls, above the label,
   * or below the label and description.
   * @default "inline"
   */
  counterPosition = input<CardStepperCounterPosition>("inline");
  /**
   * Show the segmented progress bar under the row.
   * @default true
   */
  showProgress = input(true, { transform: booleanAttribute });
  /**
   * Show previous and next arrows, skipping disabled steps.
   * @default false
   */
  showNavigation = input(false, { transform: booleanAttribute });
  /**
   * Show the list button and the step-list sheet.
   * @default true
   */
  showStepList = input(true, { transform: booleanAttribute });
  /**
   * Allow selection of any, no, completed, or completed plus the next
   * available step in the sheet, where the excluded steps show as disabled. Disabled steps
   * remain unavailable. Does not restrict arrows.
   * @default true
   */
  allowJump = input<CardStepperAllowJump>(true);
  /**
   * Heading element for the active label. Does not change its visual size.
   * @default "h4"
   */
  headingLevel = input<CardStepperHeadingLevel>("h4");

  /**
   * Active step index (0-based). Supports `[(activeStep)]`. Clamped into range,
   * but not away from `disabled` steps — those stay settable on purpose.
   * @default 0
   */
  activeStep = model(0);

  constructor() {
    // Keep `[(activeStep)]` pointing at the step actually shown, in case the
    // list shrank under it. An empty stepper has no valid index, so the model
    // is left alone.
    effect(() => {
      const total = this.total();
      if (total === 0) return;

      const current = this.activeStep();
      const normalized = this.normalizeIndex(current, total);

      if (normalized !== current) {
        this.activeStep.set(normalized);
      }
    });
  }

  protected readonly steps = contentChildren(CardStepperStepComponent, {
    descendants: false,
  });

  /** Whether the step-list sheet is open. */
  protected readonly listOpen = signal(false);

  protected readonly total = computed(() => this.steps().length);

  protected readonly active = computed(() =>
    this.normalizeIndex(this.activeStep(), this.total()),
  );

  /** Undefined only while the stepper has no steps at all. */
  protected readonly current = computed<CardStepperStepComponent | undefined>(
    () => this.steps()[this.active()],
  );

  protected readonly showIndicator = computed(
    () => this.showStepNumber() && !this.showNavigation(),
  );

  protected readonly hasLead = computed(
    () => this.showNavigation() || this.showIndicator(),
  );

  protected readonly previousIndex = computed(() =>
    this.adjacentEnabled(this.active() - 1, -1),
  );

  protected readonly nextIndex = computed(() =>
    this.adjacentEnabled(this.active() + 1, 1),
  );

  protected readonly progressFlush = computed(
    () => this.showProgress() && !this.current()?.content(),
  );
  /**
   * Reserve one description line when any step has a bottom description.
   */
  protected readonly reserveDescription = computed(
    () =>
      this.descriptionPosition() === "bottom" &&
      this.steps().some((step) => step.description()),
  );

  protected readonly showTopDescription = computed(
    () =>
      this.descriptionPosition() === "top" && !!this.current()?.description(),
  );

  protected readonly showTopRow = computed(
    () => this.counterPosition() === "top" || this.showTopDescription(),
  );

  protected goTo(index: number): void {
    const step = this.steps()[index];
    if (index < 0 || index >= this.total() || index === this.active()) return;
    if (!step || step.disabled()) return;
    this.activeStep.set(index);
  }

  /** The steps as the list shows them, kept current while the sheet is open. */
  protected readonly listSteps = computed<CardStepperListStep[]>(() =>
    this.steps().map((step, index) => {
      const disabled = !this.isAvailableInList(index);
      const navigable = this.isNavigable(index);

      return {
        step,
        disabled,
        navigable,
        selected: index === this.active() && !step.hasSelectedSubStep(),
        opened: this.isOpened(step, index),
        ownTitle: this.ownTitle(
          disabled,
          navigable,
          step.subSteps().length > 0,
        ),
        subSteps: step.subSteps().map((subStep) => ({
          subStep,
          // A sub-step can only be selected while its own step is active.
          selected: subStep.selected() && index === this.active(),
          disabled: subStep.disabled() || disabled,
        })),
      };
    }),
  );

  protected selectStep(index: number): void {
    this.listOpen.set(false);
    if (this.isNavigable(index)) this.goTo(index);
  }

  protected selectSubStep(item: CardStepperListSubStep): void {
    this.listOpen.set(false);
    if (item.disabled || item.subStep.informative()) return;

    item.subStep.itemSelect.emit();
  }

  private ownTitle(
    disabled: boolean,
    navigable: boolean,
    isParent: boolean,
  ): CardStepperListStep["ownTitle"] {
    if (disabled) return null;
    if (navigable && isParent) return "button";
    if (!navigable && !isParent) return "text";
    return null;
  }

  private isNavigable(index: number): boolean {
    const step = this.steps()[index];
    if (!step || step.disabled()) return false;

    const allowJump = this.allowJump();

    if (allowJump === true) return true;
    if (allowJump === false) return false;
    if (allowJump === "completed") return step.completed();

    // "Next" is the step the next arrow goes to, which skips disabled steps.
    return step.completed() || index === this.nextIndex();
  }

  /**
   * A step, and with it its sub-steps, can be picked in the list when it is not
   * disabled and is either the active step or one `allowJump` permits. The
   * active step stays available even when `allowJump` excludes it, since the
   * user is on it. Unavailable steps render as disabled.
   */
  private isAvailableInList(index: number): boolean {
    const step = this.steps()[index];
    if (!step || step.disabled()) return false;
    return index === this.active() || this.isNavigable(index);
  }

  private isOpened(step: CardStepperStepComponent, index: number): boolean {
    return step.opened() ?? index === this.active();
  }

  /**
   * `activeStep` accepts any number, so turn fractions, out-of-range and
   * non-finite values into a real step index.
   */
  private normalizeIndex(value: number, total: number): number {
    if (!Number.isFinite(value)) return 0;

    return Math.min(Math.max(Math.trunc(value), 0), Math.max(total - 1, 0));
  }

  private adjacentEnabled(from: number, direction: -1 | 1): number {
    const steps = this.steps();

    for (let i = from; i >= 0 && i < steps.length; i += direction) {
      if (!steps[i].disabled()) return i;
    }

    return -1;
  }
}
