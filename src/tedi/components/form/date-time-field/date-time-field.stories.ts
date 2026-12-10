import {
  type Meta,
  type StoryObj,
  argsToTemplate,
  moduleMetadata,
} from "@storybook/angular";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DateTimeFieldComponent } from "./date-time-field.component";
import { FormFieldComponent } from "../form-field/form-field.component";
import { LabelComponent } from "../../content/label/label.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { TextComponent } from "../../base/text/text.component";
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
  mode: DateTimeFieldMode;
  layout: BreakpointInput<DateTimeFieldLayout>;
  placeholder: string;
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
 * Like DateField it owns no label: compose it with `tedi-form-field` and `tedi-label`.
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
        ReactiveFormsModule,
      ],
    }),
  ],
  parameters: {
    status: {
      type: ["breakpointSupport"],
    },
  },
  render: renderSingle,
  args: {
    inputId: "date-time-field",
    label: "Kuupäev ja kellaaeg",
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
      table: inputs("BreakpointInput<DateTimeFieldLayout>", "side-by-side"),
    },
    placeholder: {
      description: "Placeholder shown while the input is empty.",
      control: "text",
      table: inputs("string", ""),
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
      table: inputs("number", "4"),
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

export const Default: Story = {};

export const Size: Story = {
  render: (args) => {
    const controlDefault = new FormControl<DateTimeFieldValue>(null);
    const controlSmall = new FormControl<DateTimeFieldValue>(null);
    return {
      props: { ...args, controlDefault, controlSmall },
      template: `
        <tedi-row [cols]="1" [gap]="5">
          <tedi-col>
            <tedi-form-field size="default">
              <label tedi-label for="dtf-size-default">Default</label>
              <tedi-date-time-field inputId="dtf-size-default" size="default"
                [formControl]="controlDefault" placeholder="pp.kk.aaaa tt:mm" />
            </tedi-form-field>
          </tedi-col>
          <tedi-col>
            <tedi-form-field size="small">
              <label tedi-label for="dtf-size-small">Small</label>
              <tedi-date-time-field inputId="dtf-size-small" size="small"
                [formControl]="controlSmall" placeholder="pp.kk.aaaa tt:mm" />
            </tedi-form-field>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
};

const PSEUDO_STATE = ["Default", "Hover", "Focus", "Active"];

export const States: Story = {
  render: (args) => {
    const disabledControl = new FormControl<DateTimeFieldValue>({
      value: null,
      disabled: true,
    });
    return {
      props: { ...args, disabledControl, PSEUDO_STATE },
      template: `
        <tedi-row [cols]="1" [gapY]="3">
          @for (state of PSEUDO_STATE; track state) {
            <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
              <tedi-col width="1">
                <p tedi-text modifiers="bold">{{ state }}</p>
              </tedi-col>
              <tedi-col width="5">
                <tedi-form-field [size]="size">
                  <label tedi-label [for]="state">Kuupäev ja kellaaeg</label>
                  <tedi-date-time-field [inputId]="state" [size]="size" [placeholder]="placeholder" />
                </tedi-form-field>
              </tedi-col>
            </tedi-row>
          }
          <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
            <tedi-col width="1">
              <p tedi-text modifiers="bold">Disabled</p>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field [size]="size">
                <label tedi-label for="dtf-state-disabled">Kuupäev ja kellaaeg</label>
                <tedi-date-time-field inputId="dtf-state-disabled" [formControl]="disabledControl" [size]="size" [placeholder]="placeholder" />
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
          <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
            <tedi-col width="1">
              <p tedi-text modifiers="bold">Success</p>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field [size]="size">
                <label tedi-label for="dtf-state-valid">Kuupäev ja kellaaeg</label>
                <tedi-date-time-field inputId="dtf-state-valid" [size]="size" [placeholder]="placeholder" />
                <tedi-feedback-text text="Tagasiside tekst" type="valid" />
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
          <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
            <tedi-col width="1">
              <p tedi-text modifiers="bold">Error</p>
            </tedi-col>
            <tedi-col width="5">
              <tedi-form-field [size]="size">
                <label tedi-label for="dtf-state-error">Kuupäev ja kellaaeg</label>
                <tedi-date-time-field inputId="dtf-state-error" [size]="size" [placeholder]="placeholder" />
                <tedi-feedback-text text="Tagasiside tekst" type="error" />
              </tedi-form-field>
            </tedi-col>
          </tedi-row>
        </tedi-row>
      `,
    };
  },
  parameters: {
    pseudo: {
      hover: "#Hover",
      active: "#Active",
      focusVisible: "#Focus",
    },
  },
};

export const PredefinedTimeSlots: Story = {
  args: {
    inputId: "date-time-predefined",
    label: "Vastuvõtuaeg",
    availableTimes: ["09:30", "10:00", "11:30", "15:30", "18:30", "20:30"],
    timeGridVariant: "button",
  },
};

/** Weekdays, Saturdays and Sundays offer different slots. */
export const PerDayTimeSlots: Story = {
  args: {
    inputId: "date-time-per-day",
    label: "Vastuvõtuaeg",
    availableTimes: (date: Date) => {
      const day = date.getDay();
      if (day === 0) return ["10:00", "11:00", "12:00"];
      if (day === 6) return ["09:00", "10:00", "11:00", "12:00", "13:00"];
      return ["08:30", "09:30", "10:30", "11:30", "13:00", "14:00", "15:00"];
    },
    timeGridVariant: "button",
  },
};

/** The time step opens from the calendar's footer button. */
export const MultiSteps: Story = {
  args: {
    inputId: "date-time-multi-step",
    label: "Kellaaeg",
    layout: "multi-step",
    availableTimes: ["09:30", "10:00", "11:30", "15:30", "18:30", "20:30"],
    timeGridVariant: "radio",
  },
};

interface RangeExample {
  id: string;
  title: string;
  label: string;
  numberOfMonths?: number;
  availableTimes?: string[] | ((date: Date) => string[]);
  useNativeTimePicker?: boolean;
  layout?: "side-by-side" | "multi-step";
}

const rangeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "14:30",
  "15:30",
  "16:00",
  "17:30",
  "18:30",
  "20:30",
];

const RANGE_OVERRIDES: (keyof DateTimeFieldStoryArgs)[] = [
  "inputId",
  "mode",
  "layout",
  "numberOfMonths",
  "useNativeTimePicker",
];

/** One range field per example, each overriding the story args it names. */
const renderRangeExamples =
  (examples: RangeExample[]): NonNullable<Story["render"]> =>
  (args) => ({
    props: {
      ...args,
      examples: examples.map((example) => ({
        ...example,
        control: new FormControl<DateTimeFieldValue>(null),
      })),
    },
    template: `
      <tedi-row [cols]="1" [gap]="5">
        @for (example of examples; track example.id) {
          <tedi-col>
            <p tedi-text modifiers="bold">{{ example.title }}</p>
            <tedi-form-field [size]="size">
              <label tedi-label [for]="example.id">{{ example.label }}</label>
              <tedi-date-time-field
                [inputId]="example.id"
                [formControl]="example.control"
                mode="range"
                [layout]="example.layout ?? layout"
                [numberOfMonths]="example.numberOfMonths ?? numberOfMonths"
                [useNativeTimePicker]="example.useNativeTimePicker ?? useNativeTimePicker"
                ${argsToTemplate(args, { exclude: [...NOT_BOUND, ...RANGE_OVERRIDES] })}
                [availableTimes]="example.availableTimes ?? availableTimes"
                [disabledMatchers]="disabledMatchers"
                [shouldDisableMonth]="shouldDisableMonth"
                [shouldDisableYear]="shouldDisableYear"
                [availableDays]="availableDays"
                [unavailableDays]="unavailableDays"
                [formatDate]="formatDate"
              />
            </tedi-form-field>
          </tedi-col>
        }
      </tedi-row>
    `,
  });

/**
 * Both times stacked. With one month they sit beside the calendar from `md` up; with two they sit
 * under their own month.
 */
export const Range: Story = {
  args: {
    mode: "range",
    placeholder: "pp.kk.aaaa tt:mm – pp.kk.aaaa tt:mm",
    layout: { xs: "multi-step", md: "side-by-side" },
    modal: "md",
  },
  render: renderRangeExamples([
    {
      id: "dtf-range-default",
      title: "Two months",
      label: "Auto rent",
      numberOfMonths: 2,
    },
    {
      id: "dtf-range-one-month",
      title: "One month",
      label: "Koosolekuruumi broneering",
      numberOfMonths: 1,
    },
    {
      id: "dtf-range-slots-two-months",
      title: "Predefined times, two months",
      label: "Seadme laenutus",
      numberOfMonths: 2,
      availableTimes: rangeSlots,
    },
    {
      id: "dtf-range-slots",
      title: "Predefined times, one month",
      label: "Saali broneering",
      numberOfMonths: 1,
      availableTimes: rangeSlots,
    },
    {
      id: "dtf-range-native",
      title: "Native time inputs",
      label: "Töövahetus",
      useNativeTimePicker: true,
    },
    {
      id: "dtf-range-multi-step",
      title: "Multi-step on every screen",
      label: "Lähetus",
      layout: "multi-step",
    },
  ]),
};

const quarterHourSlots = (fromHour: number, toHour: number) =>
  Array.from({ length: (toHour - fromHour) * 4 + 1 }, (_, i) => {
    const minutes = fromHour * 60 + i * 15;
    const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
    const mm = String(minutes % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  });

// Opening hours per weekday, Sunday first, so the start and end grids differ.
const openingHours: [number, number][] = [
  [12, 16],
  [8, 18],
  [9, 17],
  [8, 20],
  [10, 18],
  [8, 15],
  [10, 14],
];

const openingHourSlots = (date: Date) =>
  quarterHourSlots(...openingHours[date.getDay()]);

/** One slot grid behind start/end tabs. Needs `availableTimes`. */
export const RangeWithButtonGroup: Story = {
  args: {
    mode: "range",
    placeholder: "pp.kk.aaaa tt:mm – pp.kk.aaaa tt:mm",
    layout: { xs: "multi-step", md: "side-by-side" },
    modal: "md",
    rangeTimeLayout: "button-group",
  },
  render: renderRangeExamples([
    {
      id: "dtf-range-group-two-months",
      title: "Two months",
      label: "Parkimiskoha broneering",
      numberOfMonths: 2,
      availableTimes: openingHourSlots,
    },
    {
      id: "dtf-range-group-one-month",
      title: "One month",
      label: "Ruumi broneering",
      numberOfMonths: 1,
      availableTimes: openingHourSlots,
    },
  ]),
};

/** The constraints apply to days only: any time on an allowed day can be picked. */
export const DateConstraints: Story = {
  args: {
    inputId: "date-time-disable-past",
    label: "Ainult tulevikus",
    disablePast: true,
  },
};

export const YearGrid: Story = {
  args: {
    inputId: "date-time-year-grid",
    label: "Kuupäev ja kellaaeg",
    monthYearSelectType: "grid",
  },
};

/** Single mode only: a range field falls back to the custom picker. */
export const Native: Story = {
  args: {
    inputId: "date-time-native",
    label: "Kuupäev ja kellaaeg",
    useNativePicker: true,
  },
};

/** The picker opens in a modal instead of a popover. */
export const Modal: Story = {
  args: {
    inputId: "date-time-modal",
    label: "Kuupäev ja kellaaeg",
    modal: true,
  },
};
