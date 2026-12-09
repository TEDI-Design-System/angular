import { type Meta, type StoryObj, moduleMetadata } from "@storybook/angular";
import { TooltipComponent, TooltipPosition } from "./tooltip.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { InfoButtonComponent } from "../../buttons/info-button/info-button.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { VerticalSpacingItemDirective } from "../../../directives/vertical-spacing/vertical-spacing-item.directive";
import { TextComponent } from "../../base/text/text.component";
import { TooltipTriggerComponent } from "./tooltip-trigger/tooltip-trigger.component";
import {
  TooltipContentComponent,
  TooltipWidth,
} from "./tooltip-content/tooltip-content.component";

const MAXWIDTH = ["none", "small", "medium", "large"];
const VERTICAL_POSITIONS: TooltipPosition[] = [
  "top-start",
  "top",
  "top-end",
  "bottom-start",
  "bottom",
  "bottom-end",
];

const HORIZONTAL_POSITIONS: TooltipPosition[] = [
  "left-start",
  "left",
  "left-end",
  "right-start",
  "right",
  "right-end",
];

const POSITIONS: TooltipPosition[] = [
  "auto",
  "auto-start",
  "auto-end",
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "right",
  "right-start",
  "right-end",
  "left",
  "left-start",
  "left-end",
];
const OPEN_WITH = ["hover", "click", "both", "none"];

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-(work-in-progress)?node-id=5797-117363&amp;m=dev" target="_blank">Figma ↗</a><br>
 * <a href="https://www.tedi.ee/1ee8444b7/p/035e20-tooltip" target="_blank">Zeroheight ↗</a>
 */

export default {
  title: "TEDI-Ready/Components/Overlay/Tooltip",
  component: TooltipComponent,
  decorators: [
    moduleMetadata({
      imports: [
        TooltipComponent,
        TooltipTriggerComponent,
        TooltipContentComponent,
        InfoButtonComponent,
        ButtonComponent,
        RowComponent,
        ColComponent,
        VerticalSpacingItemDirective,
        TextComponent,
      ],
    }),
  ],
  argTypes: {
    position: {
      control: "select",
      description:
        "The position of the tooltip relative to the trigger element.",
      options: POSITIONS,
      table: {
        category: "tooltip",
        type: {
          summary: "TooltipPosition",
          detail: `${POSITIONS.join(" \n")}`,
        },
        defaultValue: {
          summary: "top",
        },
      },
    },
    openWith: {
      control: "radio",
      description:
        "Which interactions open the tooltip. Use 'none' for full external control via `open`.",
      options: OPEN_WITH,
      table: {
        category: "tooltip",
        type: {
          summary: "TooltipOpenWith",
          detail: "hover \nclick \nboth \nnone",
        },
        defaultValue: {
          summary: "both",
        },
      },
    },
    preventOverflow: {
      control: "boolean",
      description:
        "Should position to opposite direction when overflowing screen?",
      table: {
        category: "tooltip",
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "true",
        },
      },
    },
    delay: {
      control: "select",
      description:
        "Time in ms the pointer has to stay over the trigger before the tooltip opens on hover. Focus and click open it right away.",
      options: [0, 100, 200, 300],
      table: {
        category: "tooltip",
        type: {
          summary: "TooltipDelay",
        },
        defaultValue: {
          summary: "0",
        },
      },
    },
    timeoutDelay: {
      control: "number",
      description:
        "Delay time (in ms) for closing tooltip when not hovering trigger or content.",
      table: {
        category: "tooltip",
        type: {
          summary: "number",
        },
        defaultValue: {
          summary: "100",
        },
      },
    },
    offset: {
      control: "number",
      description:
        "Extra distance (px) between the tooltip and its trigger, on top of the arrow allowance. Set to 0 to sit the tooltip directly against the trigger.",
      table: {
        category: "tooltip",
        type: {
          summary: "number",
        },
        defaultValue: {
          summary: "4",
        },
      },
    },
    open: {
      control: "boolean",
      description:
        "Controlled open state. When set, overrides the built-in triggers; typically paired with openWith='none'.",
      table: {
        category: "tooltip",
        type: {
          summary: "boolean | undefined",
        },
        defaultValue: {
          summary: "undefined",
        },
      },
    },
    trackPosition: {
      control: "boolean",
      description:
        "While open, continuously reposition the tooltip so it follows a moving origin (e.g. a dragging slider thumb).",
      table: {
        category: "tooltip",
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
        },
      },
    },
    ariaHidden: {
      control: "boolean",
      description:
        "Visual-only tooltip: screen readers skip this content and the trigger is not described by it. Use when it repeats the trigger's accessible name, e.g. on an icon-only button. Set on tedi-tooltip-content.",
      table: {
        category: "tooltip-content inputs",
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
        },
      },
    },
    interactive: {
      control: "boolean",
      description:
        "When false, the trigger is a pure positioning anchor (no synthesized tabindex, focus ring or aria-describedby). Set on tedi-tooltip-trigger.",
      table: {
        category: "tooltip-trigger inputs",
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "true",
        },
      },
    },
    maxWidth: {
      control: "select",
      options: MAXWIDTH,
      description: "The width of the tooltip.",
      defaultValue: {
        summary: "medium",
      },
      table: {
        category: "tooltip-content inputs",
        type: {
          summary: "TooltipWidth",
          detail: "none \nsmall \nmedium \nlarge",
        },
      },
    },
  },
} as Meta<TooltipComponent>;

type Story = StoryObj<
  TooltipComponent & {
    maxWidth: TooltipWidth;
    interactive: boolean;
    ariaHidden: boolean;
  }
>;

export const Default: Story = {
  args: {
    position: "top",
    preventOverflow: true,
    delay: 0,
    timeoutDelay: 100,
    offset: 4,
    ariaHidden: false,
    interactive: true,
    maxWidth: "medium",
    openWith: "both",
  },
  render: (args) => ({
    props: args,
    template: `
      <tedi-tooltip [position]="position" [delay]="delay" [timeoutDelay]="timeoutDelay" [offset]="offset" [preventOverflow]="preventOverflow" [openWith]="openWith">
        <tedi-tooltip-trigger [interactive]="interactive">
          <button tedi-info-button></button>
        </tedi-tooltip-trigger>
        <tedi-tooltip-content [maxWidth]="maxWidth" [ariaHidden]="ariaHidden">
          This is tooltip content. The quick brown fox jumps over the lazy dog.
        </tedi-tooltip-content>
      </tedi-tooltip>
    `,
  }),
};

export const Positions: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  name: "Tooltip positions",
  render: (args) => ({
    props: {
      ...args,
      positions: POSITIONS,
    },
    template: `
      <tedi-row [cols]="3" [gapY]="3" justifyItems="center">
        @for (pos of positions; track pos) {
          <tedi-col>
            <tedi-tooltip [position]="pos">
              <tedi-tooltip-trigger>
                {{ pos.charAt(0).toUpperCase() + pos.slice(1) }}
              </tedi-tooltip-trigger>
              <tedi-tooltip-content>
                Tooltip content
              </tedi-tooltip-content>
            </tedi-tooltip>
          </tedi-col>
        }
      </tedi-row>
    `,
  }),
};

export const TextTrigger: Story = {
  render: (args) => ({
    props: args,
    template: `
      <p>
        Tooltip works even inside a text. Hover over
        <tedi-tooltip>
          <tedi-tooltip-trigger>
            this
          </tedi-tooltip-trigger>
          <tedi-tooltip-content>
            If tooltip trigger is a text, it will have an underline.
          </tedi-tooltip-content>
        </tedi-tooltip>
        text to see the tooltip.
      </p>
    `,
  }),
};

export const Widths: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => ({
    props: args,
    template: `
      <tedi-row [cols]="4">
        <tedi-col>
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              Small tooltip width
            </tedi-tooltip-trigger>
            <tedi-tooltip-content maxWidth="small">
              This is an example for small tooltip. The quick brown fox jumps over the lazy dog.
            </tedi-tooltip-content>
          </tedi-tooltip>
        </tedi-col>
        <tedi-col>
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              Medium tooltip width
            </tedi-tooltip-trigger>
            <tedi-tooltip-content maxWidth="medium">
              This is an example for medium tooltip. The quick brown fox jumps over the lazy dog.
            </tedi-tooltip-content>
          </tedi-tooltip>
        </tedi-col>
        <tedi-col>
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              Large tooltip width
            </tedi-tooltip-trigger>
            <tedi-tooltip-content maxWidth="large">
              This is an example for large tooltip. The quick brown fox jumps over the lazy dog.
            </tedi-tooltip-content>
          </tedi-tooltip>
        </tedi-col>
        <tedi-col>
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              Tooltip with no width limit
            </tedi-tooltip-trigger>
            <tedi-tooltip-content maxWidth="none">
              This is an example for no max width tooltip. The quick brown fox jumps over the lazy dog.
            </tedi-tooltip-content>
          </tedi-tooltip>
        </tedi-col>
      </tedi-row>
    `,
  }),
};

export const CustomContent: Story = {
  render: (args) => ({
    props: args,
    template: `
      <tedi-tooltip>
        <tedi-tooltip-trigger>
          <span>Trigger</span>
        </tedi-tooltip-trigger>
        <tedi-tooltip-content>
          This <b>tooltip trigger</b> does not have an <u>underline,</u> because it is <i>wrapped in a span.</i>
        </tedi-tooltip-content>
      </tedi-tooltip>
    `,
  }),
};

/**
 * With `openWith="none"` the built-in triggers are disabled and visibility is driven
 * entirely by the `open` model. Enable `trackPosition` when the origin can move (e.g. a
 * dragging slider thumb) so the tooltip follows it.
 *
 * Because focus never opens a controlled tooltip, its content cannot be announced via
 * the trigger's `aria-describedby` — so the anchor is marked `[interactive]="false"`
 * (a pure positioning origin, matching the slider) and accessibility lives on the real
 * control instead: here the toggle button conveys its own state with `aria-expanded`,
 * and the tooltip is a purely visual bubble. If the revealed content must be read by a
 * screen reader, use `tedi-popover` (a focus-managed dialog), not a tooltip.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  name: "Controlled (open + trackPosition)",
  args: {
    position: "top",
    open: false,
    trackPosition: false,
  },
  render: (args) => {
    const state = { isOpen: args.open ?? false };
    return {
      props: {
        ...args,
        state,
        toggle: () => (state.isOpen = !state.isOpen),
      },
      template: `
        <tedi-row justifyItems="center">
          <tedi-col>
            <tedi-tooltip openWith="none" [position]="position" [open]="state.isOpen" [trackPosition]="trackPosition">
              <tedi-tooltip-trigger [interactive]="false">
                <button tedi-button (click)="toggle()" [attr.aria-expanded]="state.isOpen">{{ state.isOpen ? 'Hide' : 'Show' }} tooltip</button>
              </tedi-tooltip-trigger>
              <tedi-tooltip-content>Controlled tooltip content</tedi-tooltip-content>
            </tedi-tooltip>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
};

/**
 * Visual-regression only. Renders the tooltip open from inputs alone
 * (`openWith="none"` + `[open]="true"`), so the screenshot pipeline captures the
 * bubble rather than a bare trigger.
 */
/**
 * Visual-regression only. `Tooltip positions` renders closed triggers, so the bubble and its
 * arrow were never captured. `openWith="none"` + `[open]="true"` renders them open from inputs
 * alone, with no interaction to drive.
 *
 * Vertical and horizontal placements are split across two stories because the overlay is kept
 * inside the viewport: a story taller than the canvas would drag its lowest bubbles back up and
 * the placement under test would not be the one rendered.
 */
export const OpenVerticalPlacementsForVisualTest: Story = {
  // Hidden from the sidebar; still indexed, so test-runner and Chromatic see it.
  tags: ["!dev", "!autodocs"],
  render: () => ({
    props: { positions: VERTICAL_POSITIONS },
    template: `
      <tedi-row [cols]="3" [gapY]="5" [gapX]="5" justifyItems="center" class="py-5">
        @for (pos of positions; track pos) {
          <tedi-col>
            <tedi-tooltip openWith="none" [open]="true" [position]="pos">
              <tedi-tooltip-trigger [interactive]="false">{{ pos }}</tedi-tooltip-trigger>
              <tedi-tooltip-content>Tooltip content</tedi-tooltip-content>
            </tedi-tooltip>
          </tedi-col>
        }
      </tedi-row>
    `,
  }),
};

/**
 * Visual-regression only. Side placements put the arrow on the left or right edge of the bubble,
 * where `-start` / `-end` align it against the content's height rather than its width.
 */
export const OpenHorizontalPlacementsForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: () => ({
    props: { positions: HORIZONTAL_POSITIONS },
    template: `
      <tedi-row [cols]="2" [gapY]="5" [gapX]="5" justifyItems="center" class="py-5">
        @for (pos of positions; track pos) {
          <tedi-col>
            <tedi-tooltip openWith="none" [open]="true" [position]="pos">
              <tedi-tooltip-trigger [interactive]="false">{{ pos }}</tedi-tooltip-trigger>
              <tedi-tooltip-content>Tooltip content</tedi-tooltip-content>
            </tedi-tooltip>
          </tedi-col>
        }
      </tedi-row>
    `,
  }),
};

/**
 * Visual-regression only. `maxWidth` decides where the text wraps, which only shows once the
 * bubble is open. Stacked rather than side by side, because `none` and `large` are wider than a
 * quarter of the canvas.
 */
export const OpenWidthsForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: () => ({
    props: { widths: ["none", "small", "medium", "large"] },
    template: `
      <tedi-row [cols]="1" [gapY]="5" class="py-5">
        @for (width of widths; track width) {
          <tedi-col>
            <tedi-tooltip openWith="none" [open]="true" position="bottom-start">
              <tedi-tooltip-trigger [interactive]="false">{{ width }}</tedi-tooltip-trigger>
              <tedi-tooltip-content [maxWidth]="width">
                This is tooltip content. The quick brown fox jumps over the lazy dog.
              </tedi-tooltip-content>
            </tedi-tooltip>
          </tedi-col>
        }
      </tedi-row>
    `,
  }),
};
