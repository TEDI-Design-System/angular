import {
  type Meta,
  type StoryObj,
  argsToTemplate,
  moduleMetadata,
} from "@storybook/angular";
import { JsonPipe } from "@angular/common";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DateTimeFieldComponent } from "./date-time-field.component";
import { FormFieldComponent } from "../form-field/form-field.component";
import { LabelComponent } from "../../content/label/label.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { TextComponent } from "../../base/text/text.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { AlertComponent } from "../../notifications/alert/alert.component";
import type {
  DateTimeFieldAvailableTimes,
  DateTimeFieldFormatter,
  DateTimeFieldLayout,
  DateTimeFieldModalInput,
  DateTimeFieldMode,
  DateTimeFieldRangeTimeLayout,
  DateTimeFieldSize,
  DateTimeFieldTimeGridVariant,
  DateTimeFieldUseNativePicker,
  DateTimeFieldValue,
  DayAvailabilityInput,
  MonthPredicate,
  YearPredicate,
} from "./date-time-field.component";
import type { BreakpointInput } from "../../../services/breakpoint/breakpoint.service";
import type { CalendarView } from "../../content/calendar/types";
import type { Matcher } from "../../../utils/matchers.util";
import type { ModalFullscreen } from "../../overlay/modal/modal.types";

type DateTimeFieldStoryArgs = {
  inputId: string;
  value: DateTimeFieldValue;
  mode: DateTimeFieldMode;
  layout: BreakpointInput<DateTimeFieldLayout>;
  placeholder: string;
  name: string;
  availableTimes: DateTimeFieldAvailableTimes;
  timeGridVariant: DateTimeFieldTimeGridVariant;
  useNativeTimePicker: BreakpointInput<boolean>;
  minuteStep: number;
  slotColumns: number;
  rangeTimeLayout: DateTimeFieldRangeTimeLayout;
  rangeTimeAutoSwitch: boolean;
  autoAdvanceToTime: boolean;
  timeHeading: string;
  selectTimeLabel: string;
  backLabel: string;
  disabledMatchers: Matcher | Matcher[];
  inputDisabled: boolean;
  readOnly: boolean;
  required: boolean;
  size: DateTimeFieldSize;
  clearable: boolean;
  invalid: boolean;
  minDate: Date;
  maxDate: Date;
  disablePast: boolean;
  disableFuture: boolean;
  shouldDisableMonth: MonthPredicate;
  shouldDisableYear: YearPredicate;
  availableDays: DayAvailabilityInput;
  unavailableDays: DayAvailabilityInput;
  selectionLevel: CalendarView;
  monthYearSelectType: "dropdown" | "grid";
  minYear: number;
  maxYear: number;
  initialMonth: Date;
  localeCode: string;
  showOutsideDays: boolean;
  showWeekNumbers: boolean;
  numberOfMonths: BreakpointInput<number>;
  useNativePicker: DateTimeFieldUseNativePicker;
  modal: DateTimeFieldModalInput;
  fullscreen: ModalFullscreen;
  formatDate: DateTimeFieldFormatter;
  /** Story-only: text of the sibling `<label tedi-label>`. */
  label: string;
  /** Story-only: text of a `tedi-feedback-text` below the field. */
  feedback: string;
  /** Story-only: initial value of the field's form control. */
  initialValue: DateTimeFieldValue;
};

// argsToTemplate binds a function as an output, so inputs that take one are bound by hand.
const FUNCTION_INPUTS: (keyof DateTimeFieldStoryArgs)[] = [
  "availableTimes",
  "disabledMatchers",
  "shouldDisableMonth",
  "shouldDisableYear",
  "availableDays",
  "unavailableDays",
  "formatDate",
];
const FUNCTION_BINDINGS = FUNCTION_INPUTS.map(
  (key) => `[${key}]="${key}"`,
).join(" ");
const NOT_BOUND: (keyof DateTimeFieldStoryArgs)[] = [
  "value",
  "label",
  "feedback",
  "initialValue",
  ...FUNCTION_INPUTS,
];

const renderSingle: NonNullable<StoryObj<DateTimeFieldStoryArgs>["render"]> = (
  args,
) => {
  const control = new FormControl<DateTimeFieldValue>(
    args.initialValue ?? null,
  );
  return {
    props: { ...args, control },
    template: `
      <tedi-form-field [size]="size">
        <label tedi-label [for]="inputId" [required]="required">{{ label }}</label>
        <tedi-date-time-field
          [formControl]="control"
          ${argsToTemplate(args, { exclude: NOT_BOUND })}
          ${FUNCTION_BINDINGS}
        />
        @if (feedback) {
          <tedi-feedback-text [text]="feedback" />
        }
      </tedi-form-field>
    `,
  };
};

const inputs = (
  type: string,
  defaultValue?: string,
): {
  category: string;
  type: { summary: string };
  defaultValue?: { summary: string };
} => ({
  category: "inputs",
  type: { summary: type },
  ...(defaultValue === undefined
    ? {}
    : { defaultValue: { summary: defaultValue } }),
});

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.65.80?node-id=9938-87564&m=dev" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/78211a-date-and-time-picker" target="_blank">Zeroheight ↗</a>
 *
 * It owns no label: compose it with `tedi-form-field` and `tedi-label`.
 */
export default {
  title: "TEDI-Ready/Components/Form/DateTimeField",
  component: DateTimeFieldComponent,
  decorators: [
    moduleMetadata({
      imports: [
        FormFieldComponent,
        LabelComponent,
        FeedbackTextComponent,
        RowComponent,
        ColComponent,
        TextComponent,
        TagComponent,
        AlertComponent,
        JsonPipe,
        ReactiveFormsModule,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    status: {
      type: ["breakpointSupport"],
    },
  },
  render: renderSingle,
  args: {
    inputId: "date-time-field",
    label: "Kuupäev",
    mode: "single",
    layout: "side-by-side",
    size: "default",
    placeholder: "pp.kk.aaaa tt:mm",
    minuteStep: 1,
    rangeTimeLayout: "stacked",
    rangeTimeAutoSwitch: true,
    autoAdvanceToTime: false,
    numberOfMonths: { xs: 1, md: 2 },
    selectionLevel: "days",
    monthYearSelectType: "dropdown",
    localeCode: "et-EE",
    inputDisabled: false,
    readOnly: false,
    required: false,
    invalid: false,
    disablePast: false,
    disableFuture: false,
    showOutsideDays: true,
    showWeekNumbers: false,
    useNativePicker: false,
    modal: false,
    fullscreen: false,
  },
  argTypes: {
    inputId: {
      description: "Id of the input, matched by the sibling label's `for`.",
      control: "text",
      table: inputs("string"),
    },
    value: {
      description:
        "A `Date` in `single` mode; in `range`, `{ from, to }` with `to` `null` until the end has a time.",
      control: false,
      table: inputs("DateTimeFieldValue", "null"),
    },
    mode: {
      description: "Picks one date and time, or a `{ from, to }` pair.",
      control: "radio",
      options: ["single", "range"],
      table: inputs("DateTimeFieldMode", "single"),
    },
    layout: {
      description:
        "`side-by-side` shows the calendar and time together; `multi-step` picks the date first.",
      control: "object",
      table: inputs(
        "BreakpointInput<DateTimeFieldLayout>",
        '{ xs: "side-by-side" }',
      ),
    },
    placeholder: {
      description: "Placeholder shown while the input is empty.",
      control: "text",
      table: inputs("string", ""),
    },
    name: {
      description: "`name` attribute of the text input.",
      control: "text",
      table: inputs("string"),
    },
    availableTimes: {
      description:
        "Predefined `HH:mm` slots, or a function of the selected day.",
      control: "object",
      table: inputs("string[] | ((date: Date) => string[])"),
    },
    timeGridVariant: {
      description: "Slot style when `availableTimes` is set.",
      control: "radio",
      options: ["button", "radio"],
      table: inputs(
        "DateTimeFieldTimeGridVariant",
        "button, radio in multi-step",
      ),
    },
    useNativeTimePicker: {
      description: "Renders a native time input instead of the scroll wheel.",
      control: "boolean",
      table: inputs("BreakpointInput<boolean>", "below md in side-by-side"),
    },
    minuteStep: {
      description:
        "Minute interval of the scroll wheel and the native time input.",
      control: "number",
      table: inputs("number", "1"),
    },
    slotColumns: {
      description: "Maximum number of columns in the slot grid.",
      control: "number",
      table: inputs("number", "4, or 9 for two-month button-group"),
    },
    rangeTimeLayout: {
      description:
        "Range times stacked, or one at a time behind start and end tabs.",
      control: "radio",
      options: ["stacked", "button-group"],
      table: inputs("DateTimeFieldRangeTimeLayout", "stacked"),
    },
    rangeTimeAutoSwitch: {
      description:
        "With `button-group`, a start slot click switches to the end time.",
      control: "boolean",
      table: inputs("boolean", "true"),
    },
    autoAdvanceToTime: {
      description:
        "With `multi-step`, moves to the time step once the date is picked.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    timeHeading: {
      description: "Heading above the time picker in `single` mode.",
      control: "text",
      table: inputs("string"),
    },
    selectTimeLabel: {
      description: "Label of the multi-step calendar's select-time button.",
      control: "text",
      table: inputs("string"),
    },
    backLabel: {
      description: "Label of the multi-step time step's Back button.",
      control: "text",
      table: inputs("string"),
    },
    disabledMatchers: {
      description: "Matchers for days that can't be picked.",
      control: false,
      table: inputs("Matcher | Matcher[]"),
    },
    inputDisabled: {
      description: "Disables the input, the picker button and the picker.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    readOnly: {
      description: "Blocks typing but keeps the picker usable.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    required: {
      description: "Marks the input as required.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    size: {
      description: "Field size; inherits from a wrapping `tedi-form-field`.",
      control: "radio",
      options: ["default", "small"],
      table: inputs("DateTimeFieldSize", "inherited"),
    },
    clearable: {
      description: "Shows the clear button once there is a value.",
      control: "boolean",
      table: inputs("boolean", "inherited, else true"),
    },
    invalid: {
      description: "Forces the error state.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    minDate: {
      description: "Earliest day that can be picked.",
      control: false,
      table: inputs("Date"),
    },
    maxDate: {
      description: "Latest day that can be picked.",
      control: false,
      table: inputs("Date"),
    },
    disablePast: {
      description: "Disables days before today.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    disableFuture: {
      description: "Disables days after today.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    shouldDisableMonth: {
      description: "Returns `true` for months that can't be picked.",
      control: false,
      table: inputs("(month: Date) => boolean"),
    },
    shouldDisableYear: {
      description: "Returns `true` for years that can't be picked.",
      control: false,
      table: inputs("(year: Date) => boolean"),
    },
    availableDays: {
      description: "The only days that can be picked.",
      control: false,
      table: inputs("Date[] | ((date: Date) => boolean)"),
    },
    unavailableDays: {
      description: "Days that can't be picked; wins over `availableDays`.",
      control: false,
      table: inputs("Date[] | ((date: Date) => boolean)"),
    },
    selectionLevel: {
      description: "Lowest calendar level the user can pick at.",
      control: "radio",
      options: ["days", "months", "years"],
      table: inputs("CalendarView", "days"),
    },
    monthYearSelectType: {
      description: "Month and year picking in the calendar header.",
      control: "radio",
      options: ["dropdown", "grid"],
      table: inputs('"dropdown" | "grid"', "dropdown"),
    },
    minYear: {
      description: "Earliest year in the calendar's year picker.",
      control: "number",
      table: inputs("number", "100 years back"),
    },
    maxYear: {
      description: "Latest year in the calendar's year picker.",
      control: "number",
      table: inputs("number", "20 years ahead"),
    },
    initialMonth: {
      description: "Month the calendar opens on without a value.",
      control: false,
      table: inputs("Date"),
    },
    localeCode: {
      description: "BCP 47 locale of the calendar and the formatted value.",
      control: "text",
      table: inputs("string", "et-EE"),
    },
    showOutsideDays: {
      description: "Shows days of the adjacent months in the day grid.",
      control: "boolean",
      table: inputs("boolean", "true"),
    },
    showWeekNumbers: {
      description: "Shows ISO week numbers in the day grid.",
      control: "boolean",
      table: inputs("boolean", "false"),
    },
    numberOfMonths: {
      description: "Months shown in `range` mode.",
      control: "object",
      table: inputs("BreakpointInput<number>", "{ xs: 1, md: 2 }"),
    },
    useNativePicker: {
      description:
        "Uses the native `datetime-local` picker in `single` mode, always or below a breakpoint.",
      control: "radio",
      options: [false, true, "sm", "md", "lg", "xl"],
      table: inputs("boolean | Breakpoint", "false"),
    },
    modal: {
      description: "Opens the picker in a modal, always or below a breakpoint.",
      control: "radio",
      options: [false, true, "sm", "md", "lg", "xl"],
      table: inputs("boolean | Breakpoint", "false"),
    },
    fullscreen: {
      description: "Makes the modal fullscreen, always or below a breakpoint.",
      control: "radio",
      options: [false, true, "sm", "md", "lg", "xl"],
      table: inputs("ModalFullscreen", "false"),
    },
    formatDate: {
      description: "Formats the value shown in the input.",
      control: false,
      table: inputs("(value: DateTimeFieldValue) => string"),
    },
    label: { table: { disable: true } },
    feedback: { table: { disable: true } },
    initialValue: { table: { disable: true } },
  },
} as Meta<DateTimeFieldStoryArgs>;

type Story = StoryObj<DateTimeFieldStoryArgs>;

export const Default: Story = {
  parameters: { controls: { disable: false } },
};

const SIZES = [
  { tag: "Default", size: "default" },
  { tag: "Small", size: "small" },
];

export const Size: Story = {
  render: (args) => ({
    props: { ...args, SIZES },
    template: `
      <tedi-row class="example-list" [cols]="1">
        @for (row of SIZES; track row.size) {
          <tedi-row cols="1" [sm]="{ cols: 6 }" [gap]="3" alignItems="center" class="padding-14-16" [class.border-bottom]="!$last">
            <tedi-col width="1">
              <tedi-tag type="secondary">{{ row.tag }}</tedi-tag>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field [size]="row.size">
                <label tedi-label [for]="'dtf-size-' + row.size">Kuupäev</label>
                <tedi-date-time-field [inputId]="'dtf-size-' + row.size" [placeholder]="placeholder" />
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
        }
      </tedi-row>
    `,
  }),
};

export const PredefinedTimeSlots: Story = {
  name: "Predefined time slots",
  args: {
    inputId: "date-time-predefined",
    label: "Kuupäev",
    availableTimes: ["09:30", "10:00", "11:30", "15:30", "18:30", "20:30"],
    timeGridVariant: "button",
  },
};

/** The time step opens from the calendar's footer button. */
export const MultiSteps: Story = {
  name: "Multi steps",
  args: {
    inputId: "date-time-multi-step",
    label: "Kellaaeg",
    layout: "multi-step",
    availableTimes: ["09:30", "10:00", "11:30", "15:30", "18:30", "20:30"],
    timeGridVariant: "radio",
  },
};

const PREDEFINED_TIMES = ["09:30", "10:00", "11:30", "15:30", "18:30", "20:30"];

const RANGES = [
  { tags: ["Range stacked", "Wheel"], numberOfMonths: 1 },
  {
    tags: ["Range stacked", "Wheel", "Multiple months"],
    numberOfMonths: 2,
  },
  {
    tags: ["Range stacked", "Predefined"],
    numberOfMonths: 1,
    availableTimes: PREDEFINED_TIMES,
  },
  {
    tags: ["Range stacked", "Predefined", "Multiple months"],
    numberOfMonths: 2,
    availableTimes: PREDEFINED_TIMES,
  },
  {
    tags: ["Range split", "Predefined"],
    numberOfMonths: 1,
    availableTimes: PREDEFINED_TIMES,
    rangeTimeLayout: "button-group",
  },
  {
    tags: ["Range split", "Predefined", "Multiple months"],
    numberOfMonths: 2,
    availableTimes: PREDEFINED_TIMES,
    rangeTimeLayout: "button-group",
  },
];

export const Range: Story = {
  render: () => ({
    props: {
      rows: RANGES.map((row, i) => ({
        ...row,
        id: `dtf-range-${i}`,
      })),
    },
    template: `
      <tedi-row class="example-list" [cols]="1">
        @for (row of rows; track row.id) {
          <tedi-row cols="1" [sm]="{ cols: 6 }" [gap]="3" alignItems="center" class="padding-14-16" [class.border-bottom]="!$last">
            <tedi-col width="1">
              <div class="flex flex-column align-items-start gap-2">
                @for (tag of row.tags; track tag) {
                  <tedi-tag type="secondary">{{ tag }}</tedi-tag>
                }
              </div>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field>
                <label tedi-label [for]="row.id">Kuupäevavahemik</label>
                <tedi-date-time-field
                  [inputId]="row.id"
                  mode="range"
                  [numberOfMonths]="row.numberOfMonths"
                  [availableTimes]="row.availableTimes"
                  [rangeTimeLayout]="row.rangeTimeLayout ?? 'stacked'"
                  placeholder="pp.kk.aaaa tt:mm – pp.kk.aaaa tt:mm"
                />
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
        }
      </tedi-row>
    `,
  }),
};

const STATES = [
  { tag: "Default", id: "Default" },
  { tag: "Hover", id: "Hover" },
  { tag: "Focus", id: "Focus" },
  { tag: "Active", id: "Active" },
  { tag: "Disabled", id: "dtf-state-disabled", disabled: true },
  { tag: "Success", id: "dtf-state-valid", feedback: "valid" },
  { tag: "Error", id: "dtf-state-error", feedback: "error" },
];

export const States: Story = {
  render: (args) => ({
    props: { ...args, STATES },
    template: `
      <tedi-row class="example-list" [cols]="1">
        @for (state of STATES; track state.id) {
          <tedi-row cols="1" [sm]="{ cols: 6 }" [gap]="3" alignItems="center" class="padding-14-16" [class.border-bottom]="!$last">
            <tedi-col width="1">
              <tedi-tag type="secondary">{{ state.tag }}</tedi-tag>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field>
                <label tedi-label [for]="state.id">Kuupäev</label>
                <tedi-date-time-field [inputId]="state.id" [inputDisabled]="!!state.disabled" [placeholder]="placeholder" />
                @if (state.feedback) {
                  <tedi-feedback-text text="Tagasiside tekst" [type]="state.feedback" />
                }
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
        }
      </tedi-row>
    `,
  }),
  parameters: {
    pseudo: {
      hover: "#Hover",
      active: "#Active",
      focusVisible: "#Focus",
    },
  },
};

/** Weekdays, Saturdays and Sundays offer different slots. */
export const PerDayTimeSlots: Story = {
  name: "Per-day time slots",
  args: {
    inputId: "date-time-per-day",
    label: "Kuupäev",
    availableTimes: (date: Date) => {
      const day = date.getDay();
      if (day === 0) return ["10:00", "11:00", "12:00"];
      if (day === 6) return ["09:00", "10:00", "11:00", "12:00", "13:00"];
      return ["08:30", "09:30", "10:30", "11:30", "13:00", "14:00", "15:00"];
    },
    timeGridVariant: "button",
  },
};

/** The constraints apply to days only: any time on an allowed day can be picked. */
export const DateConstraints: Story = {
  name: "Date constraints",
  args: {
    inputId: "date-time-disable-past",
    label: "Kuupäev",
    disablePast: true,
  },
};

export const YearGrid: Story = {
  name: "Year grid",
  args: {
    inputId: "date-time-year-grid",
    label: "Kuupäev",
    monthYearSelectType: "grid",
  },
};

/** Single mode only: a range field falls back to the custom picker. */
export const Native: Story = {
  args: {
    inputId: "date-time-native",
    label: "Kuupäev",
    useNativePicker: true,
  },
};

export const Modal: Story = {
  args: {
    inputId: "date-time-modal",
    label: "Kuupäev",
    modal: true,
  },
};

export const WithReactiveForms: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => {
    const single = new FormControl<DateTimeFieldValue>(
      new Date(2026, 11, 15, 10, 0),
    );
    const range = new FormControl<DateTimeFieldValue>(null);

    return {
      props: { single, range },
      template: `
        <tedi-row cols="1" [gap]="3">
          <tedi-col>
            <tedi-row cols="1" [md]="{ cols: 2 }" [gap]="3">
              <tedi-col>
                <tedi-form-field>
                  <label tedi-label for="reactive-date-time">Vastuvõtu aeg</label>
                  <tedi-date-time-field inputId="reactive-date-time" [formControl]="single" />
                </tedi-form-field>
              </tedi-col>
              <tedi-col>
                <tedi-form-field>
                  <label tedi-label for="reactive-date-time-range">Puhkuse periood</label>
                  <tedi-date-time-field inputId="reactive-date-time-range" mode="range" [formControl]="range" />
                </tedi-form-field>
              </tedi-col>
            </tedi-row>
          </tedi-col>
          <tedi-col>
            <tedi-alert type="info" [showClose]="false">
              <pre tedi-text modifiers="small">{{ {
  single: { value: single.value, touched: single.touched, dirty: single.dirty },
  range: { value: range.value, touched: range.touched, dirty: range.dirty }
} | json }}</pre>
            </tedi-alert>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
};
