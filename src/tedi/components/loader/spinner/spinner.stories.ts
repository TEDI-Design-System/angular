import {
  argsToTemplate,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";
import {
  VISUAL_TEST_VIEWPORTS,
  visualTest,
} from "../../../../../.storybook/visual-test-story";
import { SpinnerComponent } from "./spinner.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { TextComponent } from "../../base/text/text.component";

const SIZES = [8, 10, 12, 16, 18, 24, 36, 48];
const COLORS = ["primary", "secondary"];

/**
 * <a href="https://www.figma.com/file/jWiRIXhHRxwVdMSimKX2FF/TEDI-Design-System-(draft)?type=design&node-id=2768-42334&mode=dev" target="_BLANK">Figma ↗</a><br/>
 * <a href="https://www.tedi.ee/1ee8444b7/p/13d6ac-spinner" target="_BLANK">Zeroheight ↗</a>
 */

export default {
  title: "TEDI-Ready/Components/Loader/Spinner",
  component: SpinnerComponent,
  decorators: [
    moduleMetadata({
      imports: [RowComponent, ColComponent, TextComponent],
    }),
  ],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  argTypes: {
    size: {
      control: "radio",
      options: SIZES,
      description: "Size of the spinner in px.",
      table: {
        category: "inputs",
        defaultValue: {
          summary: "16",
        },
        type: {
          summary: "SpinnerSize",
          detail: "8 \n10 \n12 \n16 \n18 \n24 \n36 \n48",
        },
      },
    },
    color: {
      control: "radio",
      options: COLORS,
      description:
        "Specifies the color theme of the spinner. The color should meet accessibility standards for color contrast.",
      table: {
        category: "inputs",
        defaultValue: { summary: "primary" },
        type: { summary: "SpinnerColor", detail: "primary \nsecondary" },
      },
    },
    label: {
      control: "text",
      description:
        "Provides a text label for screen readers to announce the spinners purpose or status.",
      table: {
        category: "inputs",
      },
    },
  },
} as Meta<SpinnerComponent>;

export const Default: StoryObj<SpinnerComponent> = {
  args: {
    size: 16,
    color: "primary",
    label: "Loading...",
  },
  render: (args) => ({
    props: args,
    template: `<tedi-spinner ${argsToTemplate(args)} />`,
  }),
};

export const Size: StoryObj<SpinnerComponent> = {
  args: {
    color: "primary",
    label: "Loading...",
  },
  render: (args) => ({
    props: {
      ...args,
      sizes: SIZES,
    },
    template: `
      <div class="example-list">
        @for (size of sizes; track size; let last = $last) {
          <tedi-row [cols]="2" alignItems="center" class="padding-14-16" [class.border-bottom]="!last">
            <tedi-col>{{ size }}</tedi-col>
            <tedi-col><tedi-spinner ${argsToTemplate(args)} [size]="size" /></tedi-col>
          </tedi-row>
        }
      </div>
    `,
  }),
};

export const Color: StoryObj<SpinnerComponent> = {
  args: {
    size: 48,
    label: "Loading...",
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="flex align-items-center gap-4">
        <tedi-spinner ${argsToTemplate(args)} color="primary" />
        <div
          [ngStyle]="{
            'background': 'var(--general-surface-brand-primary)',
            'borderRadius': '4px',
            'padding': '24px'
          }"
        >
          <tedi-spinner ${argsToTemplate(args)} color="secondary" />
        </div>
        <div
          [ngStyle]="{
            'background': 'var(--general-status-danger-background-secondary)',
            'borderRadius': '4px',
            'padding': '24px'
          }"
        >
          <tedi-spinner ${argsToTemplate(args)} color="secondary" />
        </div>
        <div
          [ngStyle]="{
            'background': 'var(--general-status-success-background-secondary)',
            'borderRadius': '4px',
            'padding': '24px'
          }"
        >
          <tedi-spinner ${argsToTemplate(args)} color="secondary" />
        </div>
      </div>
    `,
  }),
};

/** Chromatic snapshot for Spinner: add every new visual variant here too. */
export const VisualTest: StoryObj<SpinnerComponent> = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
  },
  render: () =>
    visualTest([
      { label: "Default", story: Default },
      { label: "Size", story: Size },
      { label: "Color", story: Color },
    ]),
};
