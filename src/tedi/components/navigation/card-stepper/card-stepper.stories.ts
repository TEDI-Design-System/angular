import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  ArgTypes,
  Meta,
  StoryObj,
  argsToTemplate,
  componentWrapperDecorator,
  moduleMetadata,
} from "@storybook/angular";
import { Component, ViewEncapsulation } from "@angular/core";
import { AlertComponent } from "../../notifications/alert/alert.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { IconComponent } from "../../base/icon/icon.component";
import { CollapseComponent } from "../../content/collapse/collapse.component";
import { StatusBadgeComponent } from "../../tags/status-badge/status-badge.component";
import { LinkComponent } from "../link/link.component";
import { VerticalSpacingDirective } from "../../../directives/vertical-spacing/vertical-spacing.directive";
import {
  VISUAL_TEST_VIEWPORTS,
  visualTest,
} from "../../../../../.storybook/visual-test-story";
import { CardStepperComponent } from "./card-stepper.component";
import { CardStepperStepComponent } from "./card-stepper-step/card-stepper-step.component";
import { CardStepperStepContentDirective } from "./card-stepper-step/card-stepper-step-content.directive";
import { CardStepperSubStepComponent } from "./card-stepper-sub-step/card-stepper-sub-step.component";

const booleanArgType = (name: string, description: string) => ({
  name,
  description,
  type: "boolean" as const,
  table: { category: "inputs", defaultValue: { summary: "false" } },
});

const stepArgTypes: ArgTypes = {
  title: {
    name: "title",
    description: "Step title, shown as the card heading while active.",
    type: { name: "string", required: true },
    table: { category: "inputs" },
  },
  description: {
    name: "description",
    description:
      "Secondary line placed by `descriptionPosition` on the card, and under the title in the list.",
    type: "string",
    table: { category: "inputs" },
  },
  completed: booleanArgType(
    "completed",
    "Completed progress state, independent of `disabled`. Takes precedence over `error`.",
  ),
  error: booleanArgType(
    "error",
    "Error progress state, independent of `disabled`.",
  ),
  disabled: booleanArgType(
    "disabled",
    "Excludes the step from the arrows and the step list, and renders it as disabled.",
  ),
  opened: {
    name: "opened",
    description:
      "Whether this step's sub-steps start expanded. Defaults to expanded for the active step.",
    type: "boolean",
    table: { category: "inputs" },
  },
};

const subStepArgTypes: ArgTypes = {
  title: {
    name: "title",
    description: "Sub-step title.",
    type: { name: "string", required: true },
    table: { category: "inputs" },
  },
  completed: booleanArgType(
    "completed",
    "Completed progress state, independent of `disabled`. Takes precedence over `error`.",
  ),
  error: booleanArgType(
    "error",
    "Error progress state, independent of `disabled`.",
  ),
  selected: booleanArgType("selected", "Marks the sub-step the user is on."),
  disabled: booleanArgType(
    "disabled",
    "Renders the sub-step as disabled and non-interactive.",
  ),
  informative: booleanArgType(
    "informative",
    "Non-interactive, secondary text treatment, e.g. for a sub-step filled in by an official.",
  ),
  itemSelect: {
    name: "itemSelect",
    description:
      "Emitted when the sub-step is picked; also closes the list. Disabled and informative sub-steps cannot be picked.",
    table: { category: "outputs", type: { summary: "void" } },
  },
};

@Component({
  selector: "story-card-stepper-frame",
  standalone: true,
  host: { class: "story-card-stepper-frame" },
  template: `<ng-content />`,
  styles: `
    .story-card-stepper-frame {
      display: block;
      max-width: 377px;
    }
  `,
  encapsulation: ViewEncapsulation.None,
})
class CardStepperFrameComponent {}

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.75.92?node-id=52291-184823&m=dev" target="_blank">Figma ↗</a><br>
 * `CardStepper` is a compact stepper for narrow screens. It shows the active step,
 * an `N / M` counter, a segmented progress bar, and a button that opens the full
 * step list in a bottom sheet. Use it on its own, or switch to `VerticalStepper`
 * at a breakpoint for wider screens.
 *
 * Declare steps with `tedi-card-stepper-step` children.
 *
 * To show each step as its own card instead, see <a href="?path=/docs/tedi-ready-components-buttons-cardbutton--card-stepper-button">CardButton → Card stepper button</a>.
 */
export default {
  title: "TEDI-Ready/Components/Navigation/CardStepper",
  component: CardStepperComponent,
  subcomponents: {
    CardStepperStep: CardStepperStepComponent,
    CardStepperSubStep: CardStepperSubStepComponent,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: { excludeDecorators: true },
      // Compodoc does not cover library sources, so Storybook cannot generate
      // argTypes for the subcomponents; keep their API tables here.
      extractArgTypes: (component: unknown) => {
        if (component === CardStepperStepComponent) return stepArgTypes;
        if (component === CardStepperSubStepComponent) return subStepArgTypes;
        return {};
      },
    },
  },
  decorators: [
    componentWrapperDecorator(
      (story) =>
        `<story-card-stepper-frame>${story}</story-card-stepper-frame>`,
    ),
    moduleMetadata({
      imports: [
        CardStepperFrameComponent,
        VerticalSpacingDirective,
        CardStepperComponent,
        CardStepperStepComponent,
        CardStepperStepContentDirective,
        CardStepperSubStepComponent,
        AlertComponent,
        CollapseComponent,
        StatusBadgeComponent,
        ButtonComponent,
        IconComponent,
        LinkComponent,
      ],
    }),
  ],
  argTypes: {
    ariaLabel: {
      control: "text",
      description: "Accessible name for the card group.",
      table: { type: { summary: "string" }, category: "inputs" },
    },
    activeStep: {
      control: "number",
      description: "Active step index (0-based). Supports `[(activeStep)]`.",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "0" },
        category: "inputs",
      },
    },
    showStepNumber: {
      control: "boolean",
      description:
        "Show the active step's number in a ring. Ignored with `showNavigation`.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
        category: "inputs",
      },
    },
    showStatusIcon: {
      control: "boolean",
      description:
        "Show the active step's completed or error icon in the title row.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
        category: "inputs",
      },
    },
    descriptionPosition: {
      control: "radio",
      options: ["bottom", "top"],
      description: "Where the active step's description sits.",
      table: {
        type: { summary: '"top" | "bottom"' },
        defaultValue: { summary: '"bottom"' },
        category: "inputs",
      },
    },
    counterPosition: {
      control: "radio",
      options: ["inline", "top", "bottom"],
      description:
        "Counter position: beside the controls, above the label, or below the label and description.",
      table: {
        type: { summary: '"inline" | "top" | "bottom"' },
        defaultValue: { summary: '"inline"' },
        category: "inputs",
      },
    },
    showProgress: {
      control: "boolean",
      description: "Show the segmented progress bar.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
        category: "inputs",
      },
    },
    showNavigation: {
      control: "boolean",
      description: "Show previous and next arrows, skipping disabled steps.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
        category: "inputs",
      },
    },
    showStepList: {
      control: "boolean",
      description: "Show the list button and the step-list sheet.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
        category: "inputs",
      },
    },
    allowJump: {
      control: "select",
      options: [true, false, "completed", "completed-or-next"],
      description: "Which steps can be jumped to from the sheet.",
      table: {
        type: { summary: 'boolean | "completed" | "completed-or-next"' },
        defaultValue: { summary: "true" },
        category: "inputs",
      },
    },
    headingLevel: {
      control: "select",
      options: ["h2", "h3", "h4", "h5", "h6"],
      description:
        "Heading element for the label. The visual size is unchanged.",
      table: {
        type: { summary: '"h2" | "h3" | "h4" | "h5" | "h6"' },
        defaultValue: { summary: '"h4"' },
        category: "inputs",
      },
    },
  },
} as Meta<CardStepperComponent>;

type Story = StoryObj<CardStepperComponent>;

export const Default: Story = {
  args: {
    ariaLabel: "Tervisetõendi taotlemine",
    activeStep: 2,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The sheet renders in document.body, so it is outside the canvas.
    const page = within(document.body);
    const openList = canvas.getByRole("button", { name: "Ava sammud" });

    await expect(openList).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(openList);
    await waitFor(() =>
      expect(openList).toHaveAttribute("aria-expanded", "true"),
    );

    await userEvent.click(
      page.getByRole("button", { name: /Taotleja andmed/ }),
    );
    await waitFor(() =>
      expect(openList).toHaveAttribute("aria-expanded", "false"),
    );
    await expect(canvas.getByRole("heading")).toHaveTextContent(
      "Taotleja andmed",
    );
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <tedi-card-stepper ${argsToTemplate(args)}>
        <tedi-card-stepper-step title="Taotleja andmed" completed />
        <tedi-card-stepper-step title="Dokumendid" completed />
        <tedi-card-stepper-step title="Elukoht" />
        <tedi-card-stepper-step title="Ülevaade" />
      </tedi-card-stepper>
    `,
  }),
};

export const WithoutStepNumber: Story = {
  render: () => ({
    template: `
      <tedi-card-stepper ariaLabel="Tervisetõendi taotlemine" [activeStep]="2" [showStepNumber]="false">
        <tedi-card-stepper-step title="Taotleja andmed" completed />
        <tedi-card-stepper-step title="Dokumendid" completed />
        <tedi-card-stepper-step title="Elukoht" />
        <tedi-card-stepper-step title="Ülevaade" />
      </tedi-card-stepper>
    `,
  }),
};

export const WithStatusIcon: Story = {
  render: () => ({
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-card-stepper ariaLabel="Lõpetatud samm" [activeStep]="2" [showStatusIcon]="true">
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" completed />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
        <tedi-card-stepper ariaLabel="Vigane samm" [activeStep]="2" [showStatusIcon]="true">
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" error />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
      </div>
    `,
  }),
};

export const WithInfoBottom: Story = {
  render: () => ({
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-card-stepper ariaLabel="Ilma numbrita" [activeStep]="2" [showStepNumber]="false">
          <tedi-card-stepper-step title="Isikuandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Üldandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Taotleja andmed" description="Taotleja või esindatav" />
          <tedi-card-stepper-step title="Ülevaade" description="Taotleja või esindatav" />
        </tedi-card-stepper>
        <tedi-card-stepper
          ariaLabel="Nooltega"
          [activeStep]="1"
          [showNavigation]="true"
          counterPosition="bottom"
        >
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
        <tedi-card-stepper ariaLabel="Numbriga" [activeStep]="2">
          <tedi-card-stepper-step title="Isikuandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Üldandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Taotleja andmed" description="Taotleja või esindatav" />
          <tedi-card-stepper-step title="Ülevaade" description="Taotleja või esindatav" />
        </tedi-card-stepper>
      </div>
    `,
  }),
};

export const WithInfoTop: Story = {
  render: () => ({
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-card-stepper
          ariaLabel="Loendur pealkirja kohal"
          [activeStep]="1"
          counterPosition="top"
          [showStepNumber]="false"
        >
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
        <tedi-card-stepper ariaLabel="Numbriga, kirjeldus üleval" [activeStep]="2" descriptionPosition="top">
          <tedi-card-stepper-step title="Isikuandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Üldandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Taotleja andmed" description="Taotleja või esindatav" />
          <tedi-card-stepper-step title="Ülevaade" description="Taotleja või esindatav" />
        </tedi-card-stepper>
        <tedi-card-stepper
          ariaLabel="Nooltega, kirjeldus üleval"
          [activeStep]="1"
          descriptionPosition="top"
          [showNavigation]="true"
        >
          <tedi-card-stepper-step title="Isikuandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Üldandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Taotleja andmed" description="Taotleja või esindatav" />
          <tedi-card-stepper-step title="Ülevaade" description="Taotleja või esindatav" />
        </tedi-card-stepper>
        <tedi-card-stepper
          ariaLabel="Ilma numbrita, kirjeldus üleval"
          [activeStep]="2"
          descriptionPosition="top"
          [showStepNumber]="false"
        >
          <tedi-card-stepper-step title="Isikuandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Üldandmed" description="Taotleja või esindatav" completed />
          <tedi-card-stepper-step title="Taotleja andmed" description="Taotleja või esindatav" />
          <tedi-card-stepper-step title="Ülevaade" description="Taotleja või esindatav" />
        </tedi-card-stepper>
      </div>
    `,
  }),
};

export const HasNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole("button", { name: "Järgmine samm" });
    const previous = canvas.getByRole("button", { name: "Eelmine samm" });

    next.focus();
    await expect(next).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(canvas.getByRole("heading")).toHaveTextContent("Ülevaade"),
    );
    // Last step: forward is spent, back still works.
    await expect(next).toBeDisabled();

    previous.focus();
    await userEvent.keyboard(" ");
    await waitFor(() =>
      expect(canvas.getByRole("heading")).toHaveTextContent("Elukoht"),
    );
    previous.blur();
  },
  render: () => ({
    template: `
      <tedi-card-stepper ariaLabel="Taotluse sammud" [activeStep]="2" [showNavigation]="true">
        <tedi-card-stepper-step title="Taotleja andmed" completed />
        <tedi-card-stepper-step title="Dokumendid" completed />
        <tedi-card-stepper-step title="Elukoht" />
        <tedi-card-stepper-step title="Ülevaade" />
      </tedi-card-stepper>
    `,
  }),
};

export const WithoutProgressbar: Story = {
  render: () => ({
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-card-stepper ariaLabel="Ilma edenemisribata" [activeStep]="2" [showProgress]="false">
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
        <tedi-card-stepper
          ariaLabel="Ilma edenemisribata, nooltega"
          [activeStep]="2"
          [showProgress]="false"
          [showNavigation]="true"
        >
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Dokumendid" completed />
          <tedi-card-stepper-step title="Elukoht" />
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
      </div>
    `,
  }),
};

/**
 * Use `ng-template tediCardStepperStepContent` for content at the bottom of
 * the card, shown only while its step is active.
 */
export const WithBottomSlot: Story = {
  render: () => ({
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-card-stepper ariaLabel="Hoiatusega samm" [activeStep]="2" [showProgress]="false">
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Üldandmed" completed />
          <tedi-card-stepper-step title="Dokumendid">
            <ng-template tediCardStepperStepContent>
              <tedi-alert type="warning" icon="warning" size="small">
                Andmeväljad sisaldavad ebatäpseid väärtuseid
              </tedi-alert>
            </ng-template>
          </tedi-card-stepper-step>
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>

        <tedi-card-stepper ariaLabel="Õnnestumisega samm" [activeStep]="2">
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Üldandmed" completed />
          <tedi-card-stepper-step title="Minu andmed">
            <ng-template tediCardStepperStepContent>
              <tedi-status-badge
                color="success"
                icon="check"
                text="Isikuandmed vastavad nõuetele"
              />
            </ng-template>
          </tedi-card-stepper-step>
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>

        <tedi-card-stepper
          ariaLabel="Lisainfoga samm"
          [activeStep]="2"
          [showProgress]="false"
          [showNavigation]="true"
        >
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Üldandmed" completed />
          <tedi-card-stepper-step title="Dokumendid">
            <ng-template tediCardStepperStepContent>
              <tedi-collapse openText="Loe lähemalt" closeText="Sulge">
                <p tedi-text>Lisainfo dokumentide kohta, mida selles sammus on vaja esitada.</p>
              </tedi-collapse>
            </ng-template>
          </tedi-card-stepper-step>
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>

        <tedi-card-stepper
          ariaLabel="Nupuga samm"
          [activeStep]="2"
          [showProgress]="false"
          [showNavigation]="true"
        >
          <tedi-card-stepper-step title="Taotleja andmed" completed />
          <tedi-card-stepper-step title="Üldandmed" completed />
          <tedi-card-stepper-step title="Dokumendid">
            <ng-template tediCardStepperStepContent>
              <div>
                <button tedi-button variant="secondary">
                  <tedi-icon name="add" [size]="18" />
                  Lisa dokument
                </button>
              </div>
            </ng-template>
          </tedi-card-stepper-step>
          <tedi-card-stepper-step title="Ülevaade" />
        </tedi-card-stepper>
      </div>
    `,
  }),
};

export const ManySteps: Story = {
  render: () => ({
    template: `
      <tedi-card-stepper ariaLabel="Geeniuuring" [activeStep]="2">
        <tedi-card-stepper-step title="Isikuandmed" completed />
        <tedi-card-stepper-step title="Tahteavaldus" completed />
        <tedi-card-stepper-step title="Geeniuuring" />
        <tedi-card-stepper-step title="Järeltestimine" />
        <tedi-card-stepper-step title="Tervise ajalugu" />
        <tedi-card-stepper-step title="Küsitlus" />
        <tedi-card-stepper-step title="Analüüs" />
        <tedi-card-stepper-step title="Testid" />
        <tedi-card-stepper-step title="Uuringud" />
        <tedi-card-stepper-step title="Dokumenteerimine" />
        <tedi-card-stepper-step title="Korduv geeniuuring" />
        <tedi-card-stepper-step title="Vastused" />
      </tedi-card-stepper>
    `,
  }),
};

/**
 * Sub-steps appear in an expandable list. Picking one emits `itemSelect` and
 * closes the list; update `activeStep` and `selected` in response.
 */
export const WithSubSteps: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Ava sammud" }));
    await waitFor(() =>
      expect(page.getByRole("button", { name: /Sõbrad/ })).toBeVisible(),
    );
    await expect(page.getByRole("button", { name: /Pere/ })).toHaveAttribute(
      "aria-current",
      "step",
    );

    // Picking another sub-step moves the selection and closes the list.
    await userEvent.click(page.getByRole("button", { name: /Kolleegid/ }));
    await waitFor(() =>
      expect(page.queryByRole("button", { name: /Kolleegid/ })).toBeNull(),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Ava sammud" }));
    await waitFor(() =>
      expect(page.getByRole("button", { name: /Kolleegid/ })).toHaveAttribute(
        "aria-current",
        "step",
      ),
    );
    await expect(
      page.getByRole("button", { name: /Pere/ }),
    ).not.toHaveAttribute("aria-current");
  },
  render: () => ({
    props: { flowStep: 1, flowSub: 1 },
    template: `
      <tedi-card-stepper ariaLabel="Hindamise edenemine" [(activeStep)]="flowStep">
        <tedi-card-stepper-step title="Sotsiaalne võrgustik" [completed]="flowStep > 0" />
        <tedi-card-stepper-step title="Sotsiaalsed suhted" [completed]="flowStep > 1">
          <tedi-card-stepper-sub-step title="Sõbrad" [completed]="flowSub > 0" [selected]="flowStep === 1 && flowSub === 0" (itemSelect)="flowStep = 1; flowSub = 0" />
          <tedi-card-stepper-sub-step title="Pere" [completed]="flowSub > 1" [selected]="flowStep === 1 && flowSub === 1" (itemSelect)="flowStep = 1; flowSub = 1" />
          <tedi-card-stepper-sub-step title="Kolleegid" [selected]="flowStep === 1 && flowSub === 2" (itemSelect)="flowStep = 1; flowSub = 2" />
        </tedi-card-stepper-step>
        <tedi-card-stepper-step title="Vaimne tervis" [completed]="flowStep > 2" />
        <tedi-card-stepper-step title="Ülevaade" />
      </tedi-card-stepper>
    `,
  }),
};

/**
 * `allowJump="completed-or-next"` lets users pick completed steps and the next
 * available step in the list; later steps show as disabled. Moving back keeps
 * the steps already passed completed.
 */
export const WithLimitedJumping: Story = {
  parameters: {
    chromatic: { disableSnapshot: false },
    a11y: {
      config: {
        rules: [
          {
            id: "color-contrast",
            // Only the list's disabled rows are exempt from WCAG 1.4.3.
            selector: ":not(.tedi-vertical-stepper-item--disabled *)",
          },
        ],
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Ava sammud" }));
    // The next step is selectable; later steps are not.
    await waitFor(() =>
      expect(page.getByRole("button", { name: /Elukoht/ })).toBeVisible(),
    );
    await expect(
      page.queryByRole("button", { name: /Kontaktandmed/ }),
    ).toBeNull();
    // A step allowJump excludes looks like a disabled one.
    await expect(
      page.getByText("Ülevaade").closest(".tedi-vertical-stepper-item"),
    ).toHaveClass("tedi-vertical-stepper-item--disabled");
    // Leave the list open for the accessibility scan.
  },
  render: () => ({
    props: {
      flowStep: 1,
      flowReached: 1,
      flowSteps: [
        { title: "Taotleja andmed" },
        { title: "Dokumendid" },
        { title: "Elukoht", description: "Täidab ametnik" },
        { title: "Kontaktandmed" },
        { title: "Leibkonna liikmed" },
        { title: "Sissetulekud ja eluasemekulud" },
        { title: "Lisadokumendid" },
        { title: "Ülevaade" },
      ],
    },
    template: `
      <tedi-card-stepper
        ariaLabel="Tervisetõendi taotlemine"
        [showNavigation]="true"
        allowJump="completed-or-next"
        [activeStep]="flowStep"
        (activeStepChange)="flowStep = $event; flowReached = $event > flowReached ? $event : flowReached"
      >
        @for (step of flowSteps; track step.title; let i = $index) {
          <tedi-card-stepper-step [title]="step.title" [description]="step.description" [completed]="i < flowReached" />
        }
      </tedi-card-stepper>
    `,
  }),
};

/** Chromatic snapshot for CardStepper: add every new visual variant here too. */
export const VisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    controls: { disable: true },
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
  },
  render: () =>
    visualTest([
      {
        label: "Default",
        story: Default,
        args: { ariaLabel: "Tervisetõendi taotlus" },
      },
      { label: "Without step number", story: WithoutStepNumber },
      { label: "With status icon", story: WithStatusIcon },
      { label: "With info bottom", story: WithInfoBottom },
      { label: "With info top", story: WithInfoTop },
      { label: "Has navigation", story: HasNavigation },
      { label: "Without progressbar", story: WithoutProgressbar },
      { label: "With bottom slot", story: WithBottomSlot },
      { label: "Many steps", story: ManySteps },
    ]),
};
