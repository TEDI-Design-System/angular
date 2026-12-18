import { Meta, StoryObj, argsToTemplate } from "@storybook/angular";
import {
  VISUAL_TEST_VIEWPORTS,
  visualTest,
} from "../../../../../../.storybook/visual-test-story";
import {
  VerticalStepNumberComponent,
  VerticalStepNumberType,
} from "./vertical-step-number.component";

const TYPES: VerticalStepNumberType[] = [
  "default",
  "success",
  "danger",
  "selected",
  "disabled",
];

/**
 * Numbered step circle shared by `VerticalStepper`, `CardStepper` and the
 * card stepper button pattern. Display only: the surrounding control names
 * the step and its status.
 *
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.102.102?node-id=11277-158833&m=dev" target="_blank">Figma ↗</a>
 */
const meta: Meta<VerticalStepNumberComponent> = {
  title: "TEDI-Ready/Components/Navigation/VerticalStepNumber",
  component: VerticalStepNumberComponent,
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => ({
    props: args,
    template: `<tedi-vertical-step-number ${argsToTemplate(args)} />`,
  }),
  argTypes: {
    number: {
      control: "number",
      description: "Step number shown in the circle.",
      table: { category: "inputs", type: { summary: "number | string" } },
    },
    type: {
      control: "radio",
      options: TYPES,
      description: "Visual state.",
      table: {
        category: "inputs",
        type: { summary: TYPES.map((type) => `"${type}"`).join(" | ") },
        defaultValue: { summary: '"default"' },
      },
    },
  },
};

export default meta;

type Story = StoryObj<VerticalStepNumberComponent>;

export const Default: Story = {
  args: { number: 1, type: "default" },
};

export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { TYPES },
    template: `
      <div class="flex gap-3">
        @for (type of TYPES; track type) {
          <tedi-vertical-step-number [number]="1" [type]="type" />
        }
      </div>
    `,
  }),
};

/** Chromatic snapshot for VerticalStepNumber: add every new visual variant here too. */
export const VisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    controls: { disable: true },
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
  },
  render: () =>
    visualTest(
      [
        { label: "Default", story: Default },
        { label: "Types", story: Types },
      ],
      { render: meta.render },
    ),
};
