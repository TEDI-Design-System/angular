import { Meta, moduleMetadata, StoryObj } from "@storybook/angular";
import {
  VISUAL_TEST_VIEWPORTS,
  visualTest,
} from "../../../../../.storybook/visual-test-story";
import { CardButtonComponent } from "./card-button.component";
import { CardComponent } from "../../content/card/card.component";
import { CardContentComponent } from "../../content/card/card-content/card-content.component";
import { CardIconComponent } from "../../content/card/card-icon/card-icon.component";
import { CardRowComponent } from "../../content/card/card-row/card-row.component";
import { TextComponent } from "../../base/text/text.component";
import { IconComponent } from "../../base/icon/icon.component";
import { StatusBadgeComponent } from "../../tags/status-badge/status-badge.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TextGroupComponent } from "../../content/text-group/text-group.component";
import { TextGroupLabelComponent } from "../../content/text-group/text-group-label.component";
import { TextGroupValueComponent } from "../../content/text-group/text-group-value.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { VerticalSpacingDirective } from "../../../directives/vertical-spacing/vertical-spacing.directive";
import { ShowAtDirective } from "../../../directives/show-at/show-at.directive";

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.54.76?node-id=4620-85618&m=dev" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/4191c7-card-button" target="_BLANK">Zeroheight ↗</a>
 *
 * CardButton is an interactive wrapper around a `tedi-card`. The host anchor
 * or button provides the semantics and applies hover, active, focus and
 * disabled states to the card and its blocks inside. Any card composition
 * works inside it — content blocks, rows and icon cells. Do not place other
 * interactive elements inside.
 */
export default {
  title: "TEDI-Ready/Components/Buttons/CardButton",
  component: CardButtonComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CardButtonComponent,
        CardComponent,
        CardContentComponent,
        CardIconComponent,
        CardRowComponent,
        TextComponent,
        IconComponent,
        StatusBadgeComponent,
        SeparatorComponent,
        TextGroupComponent,
        TextGroupLabelComponent,
        TextGroupValueComponent,
        RowComponent,
        ColComponent,
        VerticalSpacingDirective,
        ShowAtDirective,
      ],
    }),
  ],
  parameters: { chromatic: { disableSnapshot: true } },
} as Meta<CardButtonComponent>;

type Story = StoryObj<CardButtonComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <button tedi-card-button type="button">
        <tedi-card>
          <tedi-card-content class="flex align-items-center justify-content-between gap-3">
            <div>
              <p tedi-text modifiers="bold">Töövõime</p>
              <p tedi-text modifiers="small" color="secondary">Näiteks töövõimetuslehed, töövõime hindamine</p>
            </div>
            <tedi-icon name="arrow_right_alt" color="secondary" />
          </tedi-card-content>
        </tedi-card>
      </button>
    `,
  }),
};

const CARD_ROWS_TEMPLATE = `
      <div [tediVerticalSpacing]="1">
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <p tedi-text modifiers="bold">8:30</p>
              <div class="flex-fill">
                <p tedi-text modifiers="bold">Kardioloog</p>
                <p tedi-text modifiers="small" color="secondary">Valdkond</p>
              </div>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <p tedi-text modifiers="bold">8:30</p>
              <p tedi-text modifiers="bold" class="flex-fill">Kardioloog</p>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <tedi-icon name="monitor_heart" color="secondary" />
              <div class="flex-fill">
                <p tedi-text modifiers="bold">Kardioloog</p>
                <p tedi-text modifiers="small" color="secondary">Valdkond</p>
              </div>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <tedi-icon name="monitor_heart" color="secondary" />
              <p tedi-text modifiers="bold" class="flex-fill">Kardioloog</p>
              <p tedi-text modifiers="small" color="secondary">Valdkond</p>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-row>
              <tedi-card-icon>
                <tedi-icon name="monitor_heart" />
              </tedi-card-icon>
              <tedi-separator axis="vertical" size="auto" />
              <tedi-card-content class="flex align-items-center gap-3">
                <div class="flex-fill">
                  <p tedi-text modifiers="bold">Kardioloog</p>
                  <p tedi-text modifiers="small" color="secondary">Valdkond</p>
                </div>
                <span tedi-text color="brand" class="flex align-items-center gap-2">
                  <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                  <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
                </span>
              </tedi-card-content>
            </tedi-card-row>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <div class="flex-fill">
                <p tedi-text modifiers="bold">Kardioloog</p>
                <p tedi-text modifiers="small" color="secondary">Valdkond</p>
              </div>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <div class="flex-fill">
                <p tedi-text modifiers="bold">Kardioloog</p>
                <tedi-status-badge color="success" text="Kindlustatud | Tervisekassa" />
              </div>
              <span tedi-text color="brand" class="flex align-items-center gap-2">
                <span *showAt="'sm'" aria-hidden="true">Broneerima</span>
                <tedi-icon name="arrow_right_alt" color="brand" label="Broneerima" />
              </span>
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <tedi-icon name="monitor_heart" color="secondary" />
              <div class="flex-fill">
                <p tedi-text modifiers="bold">Perearst</p>
                <p tedi-text modifiers="small" color="secondary">Dr. Mari Maasikas</p>
              </div>
              <tedi-status-badge color="success" text="Aktiivne" />
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <p tedi-text modifiers="bold" class="flex-fill">Üldandmed</p>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center justify-content-between gap-3">
              <div>
                <h4 tedi-text color="brand">Minu andmed</h4>
                <p tedi-text modifiers="small" color="secondary">Isikuandmed ja sinu perearstiga seotud info.</p>
              </div>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
      </div>
    `;

export const CardRows: Story = {
  render: () => ({
    template: CARD_ROWS_TEMPLATE,
  }),
};

const CARD_SHORTCUT_TEMPLATE = `
      <tedi-row [cols]="1" [lg]="{ cols: 2 }" [gap]="3">
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center justify-content-between gap-3">
              <div>
                <p tedi-text modifiers="bold">Töövõime</p>
                <p tedi-text modifiers="small" color="secondary">Näiteks töövõimetuslehed, töövõime hindamine</p>
              </div>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center justify-content-between gap-3">
              <div>
                <p tedi-text modifiers="bold">Esindusõigus Terviseportaalis</p>
                <p tedi-text modifiers="small" color="secondary">Võimaldab jagada ligipääsu sinu terviseandmetele</p>
              </div>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center justify-content-between gap-3">
              <div>
                <p tedi-text modifiers="bold">Mootorsõiduki juhiloa tõend</p>
                <p tedi-text modifiers="small" color="secondary">Kehtib kuni 28.05.2024</p>
              </div>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center justify-content-between gap-3">
              <div>
                <p tedi-text modifiers="bold">Minu hammaste tervis</p>
                <p tedi-text modifiers="small" color="secondary">Ülevaade sinu vastuvõttudest</p>
              </div>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
      </tedi-row>
    `;

export const CardShortcut: Story = {
  render: () => ({
    template: CARD_SHORTCUT_TEMPLATE,
  }),
};

const WITH_ICON_CARD_TEMPLATE = `
      <tedi-row [cols]="1" [lg]="{ cols: 3 }" [gap]="3">
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-row>
              <tedi-card-icon>
                <tedi-icon name="euro_symbol" />
              </tedi-card-icon>
              <tedi-separator axis="vertical" size="auto" />
              <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                <div>
                  <p tedi-text modifiers="bold">Isiku toetused</p>
                  <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                </div>
                <tedi-icon name="arrow_right_alt" color="secondary" />
              </tedi-card-content>
            </tedi-card-row>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-row>
              <tedi-card-icon>
                <tedi-icon name="checklist" />
              </tedi-card-icon>
              <tedi-separator axis="vertical" size="auto" />
              <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                <div>
                  <p tedi-text modifiers="bold">Isiku hindamised</p>
                  <p tedi-text modifiers="small" color="secondary">Hindamised toetuste saamiseks</p>
                </div>
                <tedi-icon name="arrow_right_alt" color="secondary" />
              </tedi-card-content>
            </tedi-card-row>
          </tedi-card>
        </button>
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-row>
              <tedi-card-icon>
                <tedi-icon name="contract" />
              </tedi-card-icon>
              <tedi-separator axis="vertical" size="auto" />
              <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                <div>
                  <p tedi-text modifiers="bold">Isiku teenused</p>
                  <p tedi-text modifiers="small" color="secondary">Teenused mis on võimaldatud peale hinnagu andmist</p>
                </div>
                <tedi-icon name="arrow_right_alt" color="secondary" />
              </tedi-card-content>
            </tedi-card-row>
          </tedi-card>
        </button>
      </tedi-row>
    `;

export const WithIconCard: Story = {
  render: () => ({
    template: WITH_ICON_CARD_TEMPLATE,
  }),
};

const STATES_TEMPLATE = `
      <tedi-row [cols]="1" [sm]="{ cols: 6 }" [gapY]="3" alignItems="center">
        <tedi-col width="1">
          <p tedi-text modifiers="bold">Default</p>
        </tedi-col>
        <tedi-col width="5">
          <button tedi-card-button id="Default" type="button">
            <tedi-card>
              <tedi-card-row>
                <tedi-card-icon><tedi-icon name="euro_symbol" /></tedi-card-icon>
                <tedi-separator axis="vertical" size="auto" />
                <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                  <div>
                    <p tedi-text modifiers="bold">Isiku toetused</p>
                    <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                  </div>
                  <tedi-icon name="arrow_right_alt" color="secondary" />
                </tedi-card-content>
              </tedi-card-row>
            </tedi-card>
          </button>
        </tedi-col>
        <tedi-col width="1">
          <p tedi-text modifiers="bold">Hover</p>
        </tedi-col>
        <tedi-col width="5">
          <button tedi-card-button id="Hover" type="button">
            <tedi-card>
              <tedi-card-row>
                <tedi-card-icon><tedi-icon name="euro_symbol" /></tedi-card-icon>
                <tedi-separator axis="vertical" size="auto" />
                <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                  <div>
                    <p tedi-text modifiers="bold">Isiku toetused</p>
                    <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                  </div>
                  <tedi-icon name="arrow_right_alt" color="secondary" />
                </tedi-card-content>
              </tedi-card-row>
            </tedi-card>
          </button>
        </tedi-col>
        <tedi-col width="1">
          <p tedi-text modifiers="bold">Active</p>
        </tedi-col>
        <tedi-col width="5">
          <button tedi-card-button id="Active" type="button">
            <tedi-card>
              <tedi-card-row>
                <tedi-card-icon><tedi-icon name="euro_symbol" /></tedi-card-icon>
                <tedi-separator axis="vertical" size="auto" />
                <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                  <div>
                    <p tedi-text modifiers="bold">Isiku toetused</p>
                    <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                  </div>
                  <tedi-icon name="arrow_right_alt" color="secondary" />
                </tedi-card-content>
              </tedi-card-row>
            </tedi-card>
          </button>
        </tedi-col>
        <tedi-col width="1">
          <p tedi-text modifiers="bold">Focus</p>
        </tedi-col>
        <tedi-col width="5">
          <button tedi-card-button id="Focus" type="button">
            <tedi-card>
              <tedi-card-row>
                <tedi-card-icon><tedi-icon name="euro_symbol" /></tedi-card-icon>
                <tedi-separator axis="vertical" size="auto" />
                <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                  <div>
                    <p tedi-text modifiers="bold">Isiku toetused</p>
                    <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                  </div>
                  <tedi-icon name="arrow_right_alt" color="secondary" />
                </tedi-card-content>
              </tedi-card-row>
            </tedi-card>
          </button>
        </tedi-col>
        <tedi-col width="1">
          <p tedi-text modifiers="bold">Disabled</p>
        </tedi-col>
        <tedi-col width="5">
          <button tedi-card-button id="Disabled" disabled>
            <tedi-card>
              <tedi-card-row>
                <tedi-card-icon><tedi-icon name="euro_symbol" /></tedi-card-icon>
                <tedi-separator axis="vertical" size="auto" />
                <tedi-card-content class="flex align-items-center justify-content-between gap-3">
                  <div>
                    <p tedi-text modifiers="bold">Isiku toetused</p>
                    <p tedi-text modifiers="small" color="secondary">Toetused mis on isikule ette nähtud</p>
                  </div>
                  <tedi-icon name="arrow_right_alt" color="secondary" />
                </tedi-card-content>
              </tedi-card-row>
            </tedi-card>
          </button>
        </tedi-col>
      </tedi-row>
    `;

export const States: Story = {
  parameters: {
    pseudo: {
      hover: "#Hover",
      active: "#Active",
      focusVisible: "#Focus",
    },
  },
  render: () => ({
    template: STATES_TEMPLATE,
  }),
};

const AS_LINK_TEMPLATE = `
      <a tedi-card-button href="#">
        <tedi-card>
          <tedi-card-content class="flex align-items-center justify-content-between gap-3">
            <div>
              <p tedi-text modifiers="bold">Töövõime</p>
              <p tedi-text modifiers="small" color="secondary">Näiteks töövõimetuslehed, töövõime hindamine</p>
            </div>
            <tedi-icon name="arrow_right_alt" color="secondary" />
          </tedi-card-content>
        </tedi-card>
      </a>
    `;

export const AsLink: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use an anchor host when the card navigates to another page or route. The button host is the default; only the button host supports the disabled state.",
      },
    },
  },
  render: () => ({
    template: AS_LINK_TEMPLATE,
  }),
};

const COMPLEX_CARD_TEMPLATE = `
      <button tedi-card-button type="button">
        <tedi-card>
          <tedi-card-row>
            <tedi-card-icon>
              <tedi-icon name="prescriptions" />
            </tedi-card-icon>
            <tedi-separator axis="vertical" size="auto" />
            <tedi-card-content class="flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <p tedi-text modifiers="bold">Amlodipiin 50mg</p>
                <p tedi-text modifiers="small" color="secondary">Amlodipin-rathiopharm 50mg</p>
              </div>
              <div class="flex flex-wrap align-items-center gap-3">
                <tedi-status-badge color="success" variant="bordered" text="Kehtiv" />
                <p tedi-text modifiers="small" color="secondary">Kehtiv kuni 12.05.2024</p>
                <tedi-icon name="arrow_right_alt" color="secondary" />
              </div>
            </tedi-card-content>
          </tedi-card-row>
          <tedi-separator />
          <tedi-card-content>
            <tedi-row [cols]="1" [md]="{ cols: 3 }" [gap]="2">
              <tedi-col>
                <tedi-text-group type="vertical">
                  <tedi-text-group-label>Toimeaine</tedi-text-group-label>
                  <tedi-text-group-value>Amlodipiin</tedi-text-group-value>
                </tedi-text-group>
              </tedi-col>
              <tedi-col>
                <tedi-text-group type="vertical">
                  <tedi-text-group-label>Kogus</tedi-text-group-label>
                  <tedi-text-group-value>30 tk</tedi-text-group-value>
                </tedi-text-group>
              </tedi-col>
              <tedi-col>
                <tedi-text-group type="vertical">
                  <tedi-text-group-label>Välja ostmata</tedi-text-group-label>
                  <tedi-text-group-value>5 / 6 retsepti</tedi-text-group-value>
                </tedi-text-group>
              </tedi-col>
            </tedi-row>
          </tedi-card-content>
        </tedi-card>
      </button>
    `;

export const ComplexCard: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Any card composition works inside the wrapper — rows, icon cells, separators, text groups and badges. Avoid interactive elements inside.",
      },
    },
  },
  render: () => ({
    template: COMPLEX_CARD_TEMPLATE,
  }),
};

export const StepList: Story = {
  render: () => ({
    styles: [
      `
        .step-list {
          max-width: 360px;
        }
        .step-ring {
          display: flex;
          flex-shrink: 0;
          align-self: flex-start;
          align-items: center;
          justify-content: center;
          width: var(--stepper-item-vertical-step-size-lg);
          height: var(--stepper-item-vertical-step-size-lg);
          font-size: var(--body-small-regular-size);
          font-weight: var(--body-bold-weight);
          line-height: 1;
          border-radius: 50%;
          background-color: var(--stepper-step-default-bg);
          border: var(--tedi-borders-01) solid var(--stepper-step-default-border);
          color: var(--general-text-secondary);
        }
        .step-ring--completed {
          background-color: var(--stepper-step-completed-bg);
          border-color: var(--stepper-step-completed-bg);
          color: var(--general-text-white);
        }
        .step-ring--current {
          background-color: var(--stepper-step-selected-bg);
          border: var(--tedi-borders-02) solid var(--stepper-step-selected-border);
          color: var(--stepper-item-vertical-text-selected);
        }
        .step-ring--upcoming {
          background-color: var(--stepper-step-disabled-bg);
          border-color: var(--stepper-step-disabled-border);
          color: var(--stepper-item-vertical-text-disabled);
        }
      `,
    ],
    template: `
      <div class="step-list" [tediVerticalSpacing]="0.5">
        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--completed" aria-hidden="true">1</span>
              <span tedi-text class="flex-fill flex align-items-center gap-2">
                Minu andmed
                <tedi-icon name="check" color="success" [size]="18" label="Lõpetatud" />
              </span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>

        <button tedi-card-button type="button">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--completed" aria-hidden="true">2</span>
              <span tedi-text class="flex-fill flex align-items-center gap-2">
                Tervise ajalugu
                <tedi-icon name="check" color="success" [size]="18" label="Lõpetatud" />
              </span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>

        <button tedi-card-button type="button" aria-current="step">
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--current" aria-hidden="true">3</span>
              <span class="flex-fill">
                <span tedi-text class="block">Analüüside tulemused</span>
                <span tedi-text modifiers="small" color="tertiary">Täidab meditsiini töötaja</span>
              </span>
              <span tedi-text modifiers="small" color="tertiary">15p</span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>

        <button tedi-card-button type="button" disabled>
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--upcoming" aria-hidden="true">4</span>
              <span tedi-text class="flex-fill">Harjumused</span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>

        <button tedi-card-button type="button" disabled>
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--upcoming" aria-hidden="true">5</span>
              <span tedi-text class="flex-fill">Praegune terviseseisund</span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>

        <button tedi-card-button type="button" disabled>
          <tedi-card>
            <tedi-card-content class="flex align-items-center gap-3">
              <span class="step-ring step-ring--upcoming" aria-hidden="true">6</span>
              <span tedi-text class="flex-fill">Ülevaade</span>
              <tedi-icon name="arrow_right_alt" color="secondary" />
            </tedi-card-content>
          </tedi-card>
        </button>
      </div>
    `,
  }),
};

/** Chromatic snapshot for CardButton: add every new visual variant here too. */
export const VisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
    pseudo: States.parameters?.["pseudo"],
  },
  render: () =>
    visualTest([
      { label: "Default", story: Default },
      { label: "Card rows", story: CardRows },
      { label: "Card shortcut", story: CardShortcut },
      { label: "With icon card", story: WithIconCard },
      { label: "States", story: States },
      { label: "As link", story: AsLink },
      { label: "Complex card", story: ComplexCard },
      { label: "Step list", story: StepList },
    ]),
};
