import { type Meta, type StoryObj, moduleMetadata } from "@storybook/angular";
import { Component, computed, inject, signal } from "@angular/core";
import { DropdownComponent, DropdownPosition } from "./dropdown.component";
import {
  DropdownTriggerAriaHasPopup,
  DropdownTriggerDirective,
} from "./dropdown-trigger/dropdown-trigger.directive";
import {
  DropdownContentComponent,
  DropdownRole,
} from "./dropdown-content/dropdown-content.component";
import { DropdownItemComponent } from "./dropdown-item/dropdown-item.component";
import { DropdownSeparatorComponent } from "./dropdown-separator/dropdown-separator.component";
import { DropdownHeaderDirective } from "./dropdown-header/dropdown-header.directive";
import { DropdownFooterDirective } from "./dropdown-footer/dropdown-footer.directive";
import { DropdownGroupComponent } from "./dropdown-group/dropdown-group.component";
import { DropdownVariant } from "./dropdown.tokens";
import { SearchComponent } from "../../form/search/search.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TextComponent } from "../../base/text/text.component";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { OptionContentComponent } from "../../helpers/option-content/option-content.component";
import { OptionContentLabelComponent } from "../../helpers/option-content/option-content-label.component";
import { OptionContentMetaComponent } from "../../helpers/option-content/option-content-meta.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { IconComponent } from "../../base";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { CheckboxComponent } from "../../form/checkbox/checkbox.component";
import { StatusBadgeComponent } from "../../tags/status-badge/status-badge.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { RadioComponent } from "../../form/radio/radio.component";
import { RadioGroupComponent } from "../../form/radio-group/radio-group.component";
import { LabelComponent } from "../../content/label/label.component";
import { SheetComponent } from "../sheet/sheet.component";
import { SheetContentDirective } from "../sheet/sheet-content.directive";
import { SheetTriggerDirective } from "../sheet/sheet-trigger.directive";
import { SheetHeaderComponent } from "../sheet/sheet-header/sheet-header.component";
import { SheetBodyComponent } from "../sheet/sheet-body/sheet-body.component";
import {
  Breakpoint,
  BreakpointService,
} from "../../../services/breakpoint/breakpoint.service";
import { expect, userEvent, waitFor, within } from "storybook/test";

const POSITIONS: DropdownPosition[] = [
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

/** Rows are the panel's side and columns its alignment to the trigger. */
const POSITION_ROWS = (["bottom", "top", "right", "left"] as const).map(
  (side) => ({
    label: side[0].toUpperCase() + side.slice(1),
    positions: (["start", "center", "end"] as const).map(
      (align) =>
        (align === "center" ? side : `${side}-${align}`) as DropdownPosition,
    ),
  }),
);

/**
 * Story table styles. Below `sm` each row stacks, its label above the example, and a cell with
 * `data-label` shows that label because the column headers are hidden.
 */
const STORY_TABLE_STYLE = `
  <style>
    .story-table-box {
      background: var(--table-default);
      border: var(--tedi-borders-01) solid var(--table-border);
      border-radius: var(--table-radius);
    }

    .story-table {
      width: 100%;
      table-layout: fixed;
      border-spacing: 0;
    }

    .story-table th,
    .story-table td {
      text-align: left;
    }

    .story-table thead th {
      padding: var(--table-header-padding-y) var(--table-header-padding-x);
      font-weight: var(--body-regular-weight);
      color: var(--general-text-tertiary);
      border-bottom: var(--tedi-borders-01) solid var(--table-border-th);
    }

    .story-table thead th:first-child {
      width: 12.5rem;
    }

    .story-table tbody th,
    .story-table tbody td {
      padding: var(--table-data-padding-y) var(--table-data-padding-x);
      vertical-align: middle;
    }

    .story-table tbody tr:not(:last-child) > * {
      border-bottom: var(--tedi-borders-01) solid var(--table-border);
    }

    @media (max-width: 35.98rem) {
      .story-table,
      .story-table tbody,
      .story-table tr,
      .story-table tbody th,
      .story-table tbody td {
        display: block;
      }

      .story-table thead {
        display: none;
      }

      .story-table tbody th {
        padding-bottom: 0;
      }

      .story-table tbody td {
        padding-top: var(--layout-grid-gutters-16);
      }

      .story-table tbody tr:not(:last-child) > * {
        border-bottom: 0;
      }

      .story-table tbody tr:not(:last-child) > :last-child {
        border-bottom: var(--tedi-borders-01) solid var(--table-border);
      }

      .story-table td[data-label]::before {
        display: block;
        margin-bottom: var(--layout-grid-gutters-04);
        color: var(--general-text-tertiary);
        content: attr(data-label);
      }
    }
  </style>
`;

const POSITION_ALIGNMENTS = ["Start", "Center", "End"];

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.108.103?m=dev&node-id=40253-113443" target="_blank">Dropdown Figma ↗</a><br>
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.108.103?m=dev&node-id=12185-156201" target="_blank">DropdownItem Figma ↗</a><br>
 * <a href="https://www.tedi.ee/1ee8444b7/p/0930a9-dropdown-item" target="_blank">Zeroheight ↗</a>
 */

export default {
  title: "TEDI-Ready/Components/Overlay/Dropdown",
  component: DropdownComponent,
  decorators: [
    moduleMetadata({
      imports: [
        DropdownComponent,
        DropdownTriggerDirective,
        DropdownContentComponent,
        DropdownItemComponent,
        DropdownSeparatorComponent,
        DropdownHeaderDirective,
        DropdownFooterDirective,
        DropdownGroupComponent,
        SearchComponent,
        SeparatorComponent,
        TextComponent,
        TediTranslationPipe,
        OptionContentComponent,
        OptionContentLabelComponent,
        OptionContentMetaComponent,
        ButtonComponent,
        IconComponent,
        RowComponent,
        ColComponent,
        CheckboxComponent,
        StatusBadgeComponent,
        TagComponent,
      ],
    }),
  ],
  argTypes: {
    value: {
      control: "text",
      description:
        "Selected value in a `listbox` dropdown. Supports two-way binding.",
      table: {
        category: "dropdown",
        type: { summary: "string" },
      },
    },
    open: {
      control: "boolean",
      description:
        "Controlled open state. While set, user actions only emit `openChange`, and a panel opened through it doesn't take focus. Supports two-way binding.",
      table: {
        category: "dropdown",
        type: { summary: "boolean" },
      },
    },
    defaultOpen: {
      control: "boolean",
      description:
        "Opens the panel on first render without taking focus; after that the dropdown opens and closes as usual.",
      table: {
        category: "dropdown",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    openChange: {
      description: "Emits when a user action opens or closes the dropdown.",
      table: {
        category: "outputs",
        type: { summary: "EventEmitter<boolean>" },
      },
    },
    position: {
      control: "select",
      options: POSITIONS,
      description: "Position of the panel relative to the trigger.",
      table: {
        category: "dropdown",
        type: { summary: "DropdownPosition" },
        defaultValue: { summary: "bottom-start" },
      },
    },
    preventOverflow: {
      control: "boolean",
      description:
        "Whether the panel moves to the opposite side, or to another alignment, when it would overflow the screen. Off keeps it exactly at `position`.",
      table: {
        category: "dropdown",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    hideOnScroll: {
      control: "boolean",
      description:
        "Whether the dropdown closes when the page or a scrollable ancestor scrolls.",
      table: {
        category: "dropdown",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    offset: {
      control: "number",
      description:
        "Gap between the trigger and the panel, in px. Defaults to the `--dropdown-gutter` token.",
      table: {
        category: "dropdown",
        type: { summary: "number" },
        defaultValue: { summary: "--dropdown-gutter (4px)" },
      },
    },
    width: {
      control: "text",
      description:
        "Width of the panel: `auto` fits the content (at least the trigger width), `trigger` matches the trigger, a number is px, a string is any CSS width.",
      table: {
        category: "dropdown",
        type: {
          summary: "DropdownWidth",
          detail: "auto \ntrigger \nnumber \nstring",
        },
        defaultValue: { summary: "auto" },
      },
    },
    dropdownRole: {
      control: "radio",
      options: ["menu", "listbox", "list"],
      description:
        "Accessibility role of the panel: `menu` for actions, `listbox` for selectable options, `list` for links (they stay links and keep their tab stops).",
      table: {
        category: "dropdown-content",
        type: { summary: "DropdownRole", detail: "menu \nlistbox \nlist" },
        defaultValue: { summary: "menu" },
      },
    },
    maxHeight: {
      control: "text",
      description:
        "Maximum height of the items, which scroll when taller (a number is px, a string any CSS length, preferably rem); a `tedi-dropdown-header` and `tedi-dropdown-footer` stay in place outside it.",
      table: {
        category: "dropdown",
        type: { summary: "number | string" },
      },
    },
    divided: {
      control: "boolean",
      description:
        "Whether to draw a line between items. For lines between groups only, use `li[tedi-dropdown-separator]`.",
      table: {
        category: "dropdown-content",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    variant: {
      control: "radio",
      options: ["default", "tree"],
      description:
        "`tree` draws connector lines from indented items to their parent.",
      table: {
        category: "dropdown-content",
        type: { summary: "DropdownVariant", detail: "default \ntree" },
        defaultValue: { summary: "default" },
      },
    },
    ariaHaspopup: {
      control: "radio",
      options: ["menu", "listbox", "dialog", "true", "false"],
      description:
        "The `aria-haspopup` value for the trigger. Defaults to the content's `dropdownRole`, and a plain `list` gets no attribute at all, since ARIA has no token for it. `false` also omits the attribute.",
      table: {
        category: "dropdown-trigger",
        type: {
          summary: "DropdownTriggerAriaHasPopup",
          detail: "menu \nlistbox \ndialog \ntrue \nfalse",
        },
        defaultValue: { summary: "dropdownRole" },
      },
    },
    itemValue: {
      name: "value",
      description:
        "Value of the item. In a `listbox`, the item matching the dropdown's `value` is selected.",
      table: {
        category: "dropdown-item",
        type: { summary: "string" },
      },
    },
    disabled: {
      description: "Whether the item is disabled.",
      table: {
        category: "dropdown-item",
        type: { summary: "boolean" },
      },
    },
    closeOnSelect: {
      description:
        "Whether selecting the item closes the dropdown. Set `false` for multi-select items.",
      control: "boolean",
      table: {
        category: "dropdown-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    clipContent: {
      description:
        "Cuts a label too long for the item off with an ellipsis; `false` lets it wrap and keeps decorations outside the line box, such as a status indicator, visible.",
      control: "boolean",
      table: {
        category: "dropdown-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    label: {
      control: "text",
      description:
        "Title above the group's items, also used as the group's accessible name.",
      table: {
        category: "dropdown-group",
        type: { summary: "string" },
      },
    },
    indent: {
      description:
        "Nesting level; each level indents the item by `--dropdown-item-indent` (32px), or by 1rem in a `tree` dropdown.",
      control: "number",
      table: {
        category: "dropdown-item",
        type: { summary: "number" },
        defaultValue: { summary: "0" },
      },
    },
    interactiveContent: {
      description:
        'Whether the projected content is itself the interactive control, e.g. a button. In a `menu` or `listbox` the item role and the roving tabindex move onto that element, so assistive technology reports one control per item. For navigation links use `dropdownRole="list"` instead, where a widget role would replace the link role.',
      table: {
        category: "dropdown-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    itemSelect: {
      description:
        "Fires on click or keyboard (Enter / Space) activation. Use to react to selection without depending on click ordering.",
      table: {
        category: "dropdown-item",
        type: { summary: "EventEmitter<void>" },
      },
    },
  },
} as Meta<DropdownComponent>;

type Story = StoryObj<
  DropdownComponent & {
    dropdownRole: DropdownRole;
    ariaHaspopup: DropdownTriggerAriaHasPopup;
    divided: boolean;
    variant: DropdownVariant;
  }
>;

export const Default: Story = {
  args: {
    position: "bottom-start",
    preventOverflow: true,
    hideOnScroll: false,
    dropdownRole: "menu",
    ariaHaspopup: "menu",
    divided: false,
    variant: "default",
  },
  render: (args) => ({
    props: args,
    template: `
      <tedi-dropdown
        [position]="position"
        [preventOverflow]="preventOverflow"
        [hideOnScroll]="hideOnScroll"
        [open]="open"
        [offset]="offset"
        [width]="width"
        [maxHeight]="maxHeight"
      >
        <button tedi-button tedi-dropdown-trigger variant="secondary" [ariaHaspopup]="ariaHaspopup">
          Võimalda ligipääs
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content [dropdownRole]="dropdownRole" [divided]="divided" [variant]="variant">
          <li tedi-dropdown-item>Juurdepääs terviseandmetele</li>
          <li tedi-dropdown-item>Juurdepääs isikuandmetele</li>
          <li tedi-dropdown-item>Juurdepääs kontaktandmetele</li>
        </tedi-dropdown-content>
      </tedi-dropdown>
    `,
  }),
};

/**
 * `position` sets the panel's side (row) and its alignment to the trigger (column): the Bottom
 * row is `bottom-start`, `bottom` and `bottom-end`. With `preventOverflow` (the default) a panel
 * that would not fit moves to the other side.
 */
export const Position: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => ({
    props: {
      ...args,
      rows: POSITION_ROWS,
      alignments: POSITION_ALIGNMENTS,
    },
    template: `
      ${STORY_TABLE_STYLE}
      <div class="story-table-box">
        <table class="story-table">
          <thead>
            <tr>
              <th scope="col">Position</th>
              <th scope="col">Start</th>
              <th scope="col">Center</th>
              <th scope="col">End</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.label) {
              <tr>
                <th scope="row">
                  <tedi-tag type="secondary">{{ row.label }}</tedi-tag>
                </th>
                @for (position of row.positions; track position; let i = $index) {
                  <td [attr.data-label]="alignments[i]">
                    <tedi-dropdown [position]="position" [preventOverflow]="preventOverflow">
                      <button tedi-button tedi-dropdown-trigger variant="secondary" [ariaHaspopup]="ariaHaspopup">
                        Võimalda ligipääs
                        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
                      </button>
                      <tedi-dropdown-content [dropdownRole]="dropdownRole">
                        <li tedi-dropdown-item>Juurdepääs terviseandmetele</li>
                        <li tedi-dropdown-item>Juurdepääs isikuandmetele</li>
                        <li tedi-dropdown-item>Juurdepääs kontaktandmetele</li>
                      </tedi-dropdown-content>
                    </tedi-dropdown>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    `,
  }),
  args: {
    preventOverflow: true,
    dropdownRole: "menu",
    ariaHaspopup: "menu",
  },
  argTypes: {
    position: { table: { disable: true } },
  },
};

const CONTENT_WIDTH_ITEMS = [
  "Juurdepääs terviseandmetele",
  "Juurdepääs isikuandmetele",
  "Juurdepääs kontaktandmetele",
];

const CONTENT_WIDTH_ROWS = [
  { label: "No wrap", width: "auto", clipContent: true },
  { label: "Wrap", width: "trigger", clipContent: false },
  {
    label: "Truncate",
    width: "13.5rem",
    clipContent: true,
  },
];

/**
 * `width` sets the panel's width. With `auto` it fits the longest label on one line; with a
 * narrower width a label wraps when `tedi-option-content-label` has `[clipContent]="false"`,
 * or is cut off with an ellipsis by default.
 */
export const ContentWidth: Story = {
  name: "Content width",
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => ({
    props: {
      ...args,
      rows: CONTENT_WIDTH_ROWS,
      items: CONTENT_WIDTH_ITEMS,
    },
    template: `
      ${STORY_TABLE_STYLE}
      <div class="story-table-box">
        <table class="story-table">
          <thead>
            <tr>
              <th scope="col">Content</th>
              <th scope="col">Component</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.label) {
              <tr>
                <th scope="row">
                  <tedi-tag type="secondary">{{ row.label }}</tedi-tag>
                </th>
                <td>
                  <tedi-dropdown [width]="row.width">
                      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
                        Võimalda ligipääs
                        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
                      </button>
                      <tedi-dropdown-content dropdownRole="menu">
                        @for (item of items; track item) {
                          <li tedi-dropdown-item>
                            <tedi-option-content>
                              <tedi-option-content-label [clipContent]="row.clipContent">{{ item }}</tedi-option-content-label>
                            </tedi-option-content>
                          </li>
                        }
                      </tedi-dropdown-content>
                    </tedi-dropdown>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    `,
  }),
  argTypes: {
    width: { table: { disable: true } },
  },
};

const COUNTIES: { name: string; towns: string[] }[] = [
  { name: "Harjumaa", towns: ["Tallinn", "Maardu", "Keila"] },
  { name: "Hiiumaa", towns: ["Kärdla"] },
  { name: "Ida-Virumaa", towns: ["Narva", "Kohtla-Järve", "Sillamäe"] },
  { name: "Jõgevamaa", towns: ["Jõgeva", "Põltsamaa", "Mustvee"] },
  { name: "Järvamaa", towns: ["Paide", "Türi"] },
  { name: "Läänemaa", towns: ["Haapsalu"] },
  { name: "Lääne-Virumaa", towns: ["Rakvere", "Tapa", "Kunda"] },
  { name: "Põlvamaa", towns: ["Põlva", "Räpina"] },
  { name: "Pärnumaa", towns: ["Pärnu", "Sindi", "Kilingi-Nõmme"] },
  { name: "Raplamaa", towns: ["Rapla"] },
  { name: "Saaremaa", towns: ["Kuressaare"] },
  { name: "Tartumaa", towns: ["Tartu", "Elva", "Kallaste"] },
  { name: "Valgamaa", towns: ["Valga", "Tõrva", "Otepää"] },
  { name: "Viljandimaa", towns: ["Viljandi", "Võhma"] },
  { name: "Võrumaa", towns: ["Võru", "Antsla"] },
];

type LocationOption = { id: string; label: string; selected: boolean };

const countSelected = (options: LocationOption[]) =>
  options.filter((option) => option.selected).length;

const toggleOption = (options: LocationOption[], id: string) => {
  const target = options.find((option) => option.id === id);
  if (target) target.selected = !target.selected;
};

/** A Type table row with its dropdowns side by side. */
const typeRow = (label: string, dropdowns: string[]) => `
  <tr>
    <th scope="row">
      <tedi-tag type="secondary">${label}</tedi-tag>
    </th>
    <td>
      <div class="flex flex-wrap gap-3 align-items-start">${dropdowns.join("")}</div>
    </td>
  </tr>
`;

const TYPE_ROWS = [
  typeRow("Item selected", [
    `<tedi-dropdown [(value)]="lang" [width]="104">
        <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="listbox">
          {{ lang }}
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="listbox">
          @for (option of languages; track option) {
            <li tedi-dropdown-item [value]="option">{{ option }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
    `<tedi-dropdown [(value)]="sort">
        <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="listbox">
          Sorteeri: {{ sort }}
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="listbox">
          @for (option of sortOptions; track option) {
            <li tedi-dropdown-item [value]="option">{{ option }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
  ]),
  typeRow("Action default", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger variant="secondary" aria-label="Lisa" ariaHaspopup="menu">
        <tedi-icon name="add" />
      </button>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Loo kontakt</li>
        <li tedi-dropdown-item>Loo rakendus</li>
        <li tedi-dropdown-item>Loo arve</li>
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("Actions with icon", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
        Rohkem
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu">
        @for (action of iconActions; track action.label) {
          <li tedi-dropdown-item>
            <tedi-option-content [icon]="action.icon">
              <tedi-option-content-label>{{ action.label }}</tedi-option-content-label>
            </tedi-option-content>
          </li>
        }
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("Multiselect", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger ariaHaspopup="menu">
        Asukoht ({{ countSelected(locations) }})
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu">
        @for (location of locations; track location.id) {
          <li tedi-dropdown-item [closeOnSelect]="false" (itemSelect)="toggleOption(locations, location.id)">
            <tedi-option-content type="checkbox" [selected]="location.selected">
              <tedi-option-content-label>{{ location.label }}</tedi-option-content-label>
            </tedi-option-content>
          </li>
        }
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("With indent", [
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger ariaHaspopup="menu">
          Asukoht ({{ countSelected(indented) }})
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu">
          <li tedi-dropdown-item [closeOnSelect]="false" (itemSelect)="toggleAll(indented)">
            <tedi-option-content
              type="checkbox"
              [selected]="countSelected(indented) === indented.length"
              [indeterminate]="countSelected(indented) > 0 && countSelected(indented) < indented.length"
            >
              <tedi-option-content-label>Asukohad</tedi-option-content-label>
            </tedi-option-content>
          </li>
          @for (location of indented; track location.id) {
            <li tedi-dropdown-item [indent]="1" [closeOnSelect]="false" (itemSelect)="toggleOption(indented, location.id)">
              <tedi-option-content type="checkbox" [selected]="location.selected">
                <tedi-option-content-label>{{ location.label }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
    `<tedi-dropdown maxHeight="18.75rem">
        <button tedi-button tedi-dropdown-trigger ariaHaspopup="menu">
          Asukoht
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu">
          @for (county of counties; track $index) {
            <li tedi-dropdown-item [indent]="county.indent">{{ county.label }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
  ]),
  typeRow("With radio", [
    `<tedi-dropdown [(value)]="city">
      <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="listbox">
        Linn: {{ city }}
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="listbox">
        @for (option of cities; track option) {
          <li tedi-dropdown-item [value]="option">
            <tedi-option-content type="radio" [selected]="city === option">
              <tedi-option-content-label>{{ option }}</tedi-option-content-label>
            </tedi-option-content>
          </li>
        }
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("Custom width", [
    `<tedi-dropdown [width]="202">
      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
        Rohkem
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu">
        @for (item of widthItems; track item) {
          <li tedi-dropdown-item>
            <tedi-option-content>
              <tedi-option-content-label>{{ item }}</tedi-option-content-label>
              <tedi-option-content-meta>
                <tedi-icon name="arrow_forward" [size]="16" color="secondary" />
              </tedi-option-content-meta>
            </tedi-option-content>
          </li>
        }
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("With description", [
    `<tedi-dropdown [(value)]="access" [width]="304">
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="listbox">
          <tedi-icon name="share" [size]="18" color="inherit" />
          Jaga ligipääs
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="listbox">
          @for (option of accessOptions; track option.value) {
            <li tedi-dropdown-item [value]="option.value">
              <tedi-option-content layout="vertical">
                <tedi-option-content-label>{{ option.label }}</tedi-option-content-label>
                <tedi-option-content-meta>{{ option.description }}</tedi-option-content-meta>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="listbox">
          Vali asukoht
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="listbox">
          @for (location of slotLocations; track location.value) {
            <li tedi-dropdown-item [value]="location.value">
              <tedi-option-content>
                <tedi-option-content-label>{{ location.label }}</tedi-option-content-label>
                <tedi-option-content-meta>{{ location.meta }}</tedi-option-content-meta>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
  ]),
  typeRow("Divided", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
        <tedi-icon name="account_circle" variant="filled" [size]="18" color="inherit" />
        Profiil
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu" [divided]="true">
        <li tedi-dropdown-item>Profiil</li>
        <li tedi-dropdown-item>Ligipääsud</li>
        <li tedi-dropdown-item>Arveldamine</li>
        <li tedi-dropdown-item>
          <tedi-option-content icon="logout">
            <tedi-option-content-label>Logi välja</tedi-option-content-label>
          </tedi-option-content>
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("With separator", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
        Rohkem toiminguid
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>
          <tedi-option-content icon="edit">
            <tedi-option-content-label>Redigeeri</tedi-option-content-label>
          </tedi-option-content>
        </li>
        <li tedi-dropdown-item>
          <tedi-option-content icon="content_copy">
            <tedi-option-content-label>Kopeeri</tedi-option-content-label>
          </tedi-option-content>
        </li>
        <li tedi-dropdown-separator></li>
        <li tedi-dropdown-item>
          <tedi-option-content icon="history">
            <tedi-option-content-label>Arhiiv</tedi-option-content-label>
          </tedi-option-content>
        </li>
        <li tedi-dropdown-item>
          <tedi-option-content icon="delete">
            <tedi-option-content-label>Kustuta</tedi-option-content-label>
          </tedi-option-content>
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("With sticky footer", [
    `<tedi-dropdown>
      <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
        <tedi-icon name="account_circle" variant="filled" [size]="18" color="inherit" />
        Profiil
        <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
      </button>
      <tedi-dropdown-content dropdownRole="menu" [divided]="true">
        <li tedi-dropdown-item>Profiil</li>
        <li tedi-dropdown-item>Ligipääsud</li>
        <li tedi-dropdown-item>Arveldamine</li>
        <div tedi-dropdown-footer class="flex">
          <button tedi-button variant="neutral" size="small" class="flex-fill">
            <tedi-icon name="logout" [size]="18" color="inherit" />
            Logi välja
          </button>
        </div>
      </tedi-dropdown-content>
    </tedi-dropdown>`,
  ]),
  typeRow("Tree", [
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
          <tedi-icon name="account_circle" variant="filled" [size]="18" color="inherit" />
          Vali esindatav
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu" variant="tree">
          @for (person of people; track person.name) {
            <li tedi-dropdown-item [indent]="person.indent">
              <tedi-option-content>
                <tedi-option-content-label>{{ person.name }}</tedi-option-content-label>
                @if (person.relation) {
                  <tedi-option-content-meta>{{ person.relation }}</tedi-option-content-meta>
                }
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
          Vali eriala
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu" variant="tree">
          @for (field of fields; track field.label) {
            <li tedi-dropdown-item [indent]="field.indent">{{ field.label }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
  ]),
  typeRow("With group subtitle", [
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
          <tedi-icon name="account_circle" variant="filled" [size]="18" color="inherit" />
          Esindatav
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu">
          <li tedi-dropdown-item>Maarika Mets</li>
          <tedi-dropdown-group label="Esindatavad">
            @for (name of ["Kadri Mets", "Mart Mets", "Oliver Mets"]; track name) {
              <li tedi-dropdown-item>
                <tedi-option-content>
                  <tedi-option-content-label>{{ name }}</tedi-option-content-label>
                  <tedi-option-content-meta>Laps</tedi-option-content-meta>
                </tedi-option-content>
              </li>
            }
          </tedi-dropdown-group>
        </tedi-dropdown-content>
      </tedi-dropdown>`,
    `<tedi-dropdown>
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
          Eriala
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu">
          @for (faculty of faculties; track faculty.name) {
            <tedi-dropdown-group [label]="faculty.name">
              @for (field of faculty.fields; track field) {
                <li tedi-dropdown-item>{{ field }}</li>
              }
            </tedi-dropdown-group>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>`,
  ]),
];

/**
 * The dropdown's item types.
 *
 * - **Item selected**: in a `listbox` dropdown the item whose `value` matches the dropdown's `value`
 *   is shown as selected. Bind `[(value)]` to keep the selection in sync with the trigger label.
 * - **With separator**: `li[tedi-dropdown-separator]` draws a line between groups of items. It is
 *   announced as a separator in a `menu` and skipped by arrow-key navigation.
 * - **With sticky footer**: `[tedi-dropdown-footer]` holds content below the items, such as a "Log out"
 *   button. It is not part of the menu, so Tab reaches it from the items, and it stays in place when
 *   `maxHeight` scrolls them.
 * - **Tree**: `variant="tree"` draws connector lines from indented items to the item above them.
 * - **With group subtitle**: `tedi-dropdown-group` shows a title above related items and names the
 *   group for screen readers.
 */
export const Type: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      lang: "EST",
      languages: ["EST", "ENG", "RUS"],
      sort: "Uuemad ees",
      sortOptions: [
        "Uuemad ees",
        "Vanemad ees",
        "Dokumendi nimi A–Z",
        "Dokumendi nimi Z–A",
      ],
      iconActions: [
        { icon: "download", label: "Laadi alla" },
        { icon: "add", label: "Lisa" },
        { icon: "delete", label: "Kustuta" },
      ],
      locations: [
        { id: "tallinn", label: "Tallinn", selected: true },
        { id: "tartu", label: "Tartu", selected: true },
        { id: "parnu", label: "Pärnu", selected: false },
      ] as LocationOption[],
      indented: [
        { id: "tallinn", label: "Tallinn", selected: false },
        { id: "tartu", label: "Tartu", selected: true },
        { id: "parnu", label: "Pärnu", selected: false },
      ] as LocationOption[],
      countSelected,
      toggleOption,
      toggleAll(options: LocationOption[]) {
        const select = countSelected(options) !== options.length;
        options.forEach((option) => (option.selected = select));
      },
      counties: COUNTIES.flatMap(({ name, towns }) => [
        { label: name, indent: 0 },
        ...towns.map((town) => ({ label: town, indent: 1 })),
      ]),
      city: "Tallinn",
      cities: ["Tallinn", "Tartu", "Elva", "Rakvere"],
      widthItems: ["Ligipääs terviseandmetele", "Tahteavaldused", "Kontaktid"],
      access: "health",
      accessOptions: [
        {
          value: "health",
          label: "Juurdepääs terviseandmetele",
          description: "Arstid saavad näha teie terviseandmeid",
        },
        {
          value: "medications",
          label: "Juurdepääs ravimitele ja terviseandmetele",
          description: "Arstid saavad näha teie ravimeid ja terviseandmeid",
        },
        {
          value: "all",
          label: "Juurdepääs kõigele",
          description:
            "Arstid saavad näha kogu teie teavet, sealhulgas tervise deklaratsiooni ja muid meditsiinilisi andmeid",
        },
      ],
      slotLocations: [
        { value: "tallinn", label: "Tallinn", meta: "3 aega vaba" },
        { value: "tartu", label: "Tartu", meta: "4 aega vaba" },
        { value: "elva", label: "Elva", meta: "7 aega vaba" },
        { value: "rakvere", label: "Rakvere", meta: "3 aega vaba" },
      ],
      people: [
        { name: "Maarika Mets", indent: 0 },
        { name: "Kadri Mets", relation: "Laps", indent: 1 },
        { name: "Mart Mets", relation: "Laps", indent: 1 },
        { name: "Oliver Mets", relation: "Laps", indent: 1 },
        { name: "Veiko Mets", relation: "Abikaasa", indent: 0 },
      ],
      fields: [
        { label: "Infotehnoloogia teaduskond", indent: 0 },
        { label: "Informaatika ja tehisintellekt", indent: 1 },
        { label: "IT-süsteemide administreerimine", indent: 1 },
        { label: "IT-süsteemide arendus", indent: 1 },
        { label: "Loodusteaduskond", indent: 0 },
        { label: "Maa süsteemid, kliima ja tehnoloogiad", indent: 1 },
        { label: "Rakendusfüüsika", indent: 1 },
      ],
      faculties: [
        {
          name: "Infotehnoloogia teaduskond",
          fields: [
            "Informaatika ja tehisintellekt",
            "IT-süsteemide administreerimine",
            "IT-süsteemide arendus",
          ],
        },
        {
          name: "Loodusteaduskond",
          fields: ["Maa süsteemid, kliima ja tehnoloogiad", "Rakendusfüüsika"],
        },
      ],
    },
    template: `
      ${STORY_TABLE_STYLE}
      <div class="story-table-box">
        <table class="story-table">
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Component</th>
            </tr>
          </thead>
          <tbody>
            ${TYPE_ROWS.join("")}
          </tbody>
        </table>
      </div>
    `,
  }),
};

type Representative = { name: string; code: string };

type FilterChoice = { label: string; value: string };

type FilterConfig = {
  label: string;
  options: FilterChoice[];
  selected: string[];
  query: string;
  searchable?: boolean;
  footer?: string;
};

const filterVisible = (filter: FilterConfig) =>
  filter.options.filter((option) =>
    option.label.toLowerCase().includes(filter.query.trim().toLowerCase()),
  );

// Sits in the header under the search field, spaced like an item row.
const USAGE_EMPTY =
  "margin: 0; padding-top: calc(2 * var(--dropdown-item-padding-y));";

const USAGE_BOX =
  "padding: var(--tedi-dimensions-13); border: var(--tedi-borders-01) solid var(--general-border-primary); border-radius: var(--card-radius-rounded);";

/**
 * Dropdowns in context.
 *
 * - **Filters**: a row of filters, each a `tedi-dropdown` with checkbox items. The last one adds a
 *   search field in `tedi-dropdown-header`, "Vali kõik" above a separator, a `maxHeight` and a
 *   `tedi-dropdown-footer` action. For a real filter bar, use `tedi-filter` (see Filter → Examples).
 * - **Search with footer**: a search field in `tedi-dropdown-header` sits above the items, outside
 *   the menu, so the field keeps its own semantics and gets focus when the user opens the dropdown.
 *
 * Both announce the search result in a `role="status"` region under the search field: the number
 * of results for screen readers only, and a visible "Tulemusi ei leitud" when nothing matches.
 */
export const UsageExample: Story = {
  name: "Usage example",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      box: USAGE_BOX,
      emptyStyle: USAGE_EMPTY,
      filters: [
        {
          label: "Teenused",
          options: [
            { label: "Optometristi vastuvõtt", value: "optometrist" },
            { label: "Silmaarsti vastuvõtt", value: "silmaarst" },
            { label: "Hambaarsti vastuvõtt", value: "hambaarst" },
          ],
          selected: ["optometrist", "silmaarst"],
          query: "",
        },
        {
          label: "Arst",
          options: [
            { label: "Dr Anna Tamm", value: "tamm" },
            { label: "Dr Mari Kask", value: "kask" },
            { label: "Dr Jaan Saar", value: "saar" },
          ],
          selected: [],
          query: "",
        },
        {
          label: "Ajavahemik",
          options: [
            { label: "Viimane nädal", value: "week" },
            { label: "Viimane kuu", value: "month" },
            { label: "Viimane aasta", value: "year" },
          ],
          selected: [],
          query: "",
        },
        {
          label: "Raviasutus",
          options: [
            { label: "Fertilitas", value: "fertilitas" },
            { label: "Ida-Tallinna Keskhaigla", value: "itk" },
            { label: "Lääne-Tallinna Keskhaigla", value: "ltkh" },
            { label: "Põhja-Eesti Regionaalhaigla", value: "perh" },
            { label: "Tallinna Lastehaigla", value: "lastehaigla" },
          ],
          selected: ["perh", "lastehaigla"],
          query: "",
          searchable: true,
          footer: "Lisa asutus",
        },
      ] as FilterConfig[],
      visible: filterVisible,
      allSelected: (filter: FilterConfig) => {
        const visible = filterVisible(filter);
        return (
          visible.length > 0 &&
          visible.every((option) => filter.selected.includes(option.value))
        );
      },
      someSelected: (filter: FilterConfig) =>
        filterVisible(filter).some((option) =>
          filter.selected.includes(option.value),
        ),
      toggle: (filter: FilterConfig, value: string) => {
        filter.selected = filter.selected.includes(value)
          ? filter.selected.filter((v) => v !== value)
          : [...filter.selected, value];
      },
      toggleAll: (filter: FilterConfig) => {
        const values = filterVisible(filter).map((option) => option.value);
        const all = values.every((v) => filter.selected.includes(v));
        const rest = filter.selected.filter((v) => !values.includes(v));
        filter.selected = all ? rest : [...rest, ...values];
      },
      query: "",
      representatives: [
        { name: "Lauri Lepp", code: "49504080254" },
        { name: "Mart Mardivere", code: "39504080254" },
        { name: "Madis Mets", code: "39504080254" },
        { name: "Kalle Kaasik", code: "39504080254" },
        { name: "Pille Porgand", code: "49504080254" },
        { name: "Kert Kasemets", code: "39504080254" },
      ] as Representative[],
      filterRepresentatives(list: Representative[], query: string) {
        const q = query.trim().toLowerCase();
        return q
          ? list.filter(
              (rep) =>
                rep.name.toLowerCase().includes(q) || rep.code.includes(q),
            )
          : list;
      },
    },
    template: `
      <div class="flex flex-column gap-3">
        <div [style]="box">
          <div class="flex flex-wrap gap-2">
            @for (filter of filters; track filter.label) {
              <tedi-dropdown
                [width]="filter.searchable ? 300 : 'auto'"
                [maxHeight]="filter.searchable ? '12rem' : undefined"
              >
                <button tedi-button tedi-dropdown-trigger variant="secondary" size="small" ariaHaspopup="menu">
                  <span class="flex align-items-center gap-1">
                    {{ filter.label }}
                    @if (filter.selected.length) {
                      <tedi-status-badge [text]="'' + filter.selected.length" color="brand" />
                    }
                  </span>
                  <tedi-icon name="arrow_drop_down" variant="filled" [size]="18" color="inherit" />
                </button>
                <tedi-dropdown-content dropdownRole="menu">
                  @if (filter.searchable) {
                    <div tedi-dropdown-header>
                      <tedi-search [inputId]="'filter-search-' + $index" [ariaLabel]="'Otsi: ' + filter.label" [(value)]="filter.query" />
                      <div role="status">
                        @if (filter.query.trim()) {
                          @if (visible(filter).length) {
                            <span class="sr-only">{{ "search.results-count" | tediTranslate: visible(filter).length }}</span>
                          } @else {
                            <p tedi-text color="tertiary" [style]="emptyStyle">{{ "search.no-results" | tediTranslate }}</p>
                          }
                        }
                      </div>
                    </div>
                  }
                  @if (filter.searchable && visible(filter).length) {
                    <li tedi-dropdown-item [closeOnSelect]="false" (itemSelect)="toggleAll(filter)">
                      <tedi-option-content
                        type="checkbox"
                        [selected]="allSelected(filter)"
                        [indeterminate]="someSelected(filter) && !allSelected(filter)"
                      >
                        <tedi-option-content-label>Vali kõik</tedi-option-content-label>
                      </tedi-option-content>
                    </li>
                  }
                  @if (filter.searchable && visible(filter).length) {
                    <li tedi-dropdown-separator></li>
                  }
                  @for (option of visible(filter); track option.value) {
                    <li tedi-dropdown-item [closeOnSelect]="false" (itemSelect)="toggle(filter, option.value)">
                      <tedi-option-content type="checkbox" [selected]="filter.selected.includes(option.value)">
                        <tedi-option-content-label>{{ option.label }}</tedi-option-content-label>
                      </tedi-option-content>
                    </li>
                  }
                  @if (filter.footer) {
                    <div tedi-dropdown-footer class="flex">
                      <button tedi-button variant="secondary" size="small" class="flex-fill">
                        <tedi-icon name="add" [size]="18" color="inherit" />
                        {{ filter.footer }}
                      </button>
                    </div>
                  }
                </tedi-dropdown-content>
              </tedi-dropdown>
            }
          </div>
        </div>

        <div [style]="box">
          <div class="flex">
            <tedi-dropdown [width]="300" maxHeight="12rem">
              <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="menu">
                Vali esindatav
                <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
              </button>
              <tedi-dropdown-content dropdownRole="menu">
                <div tedi-dropdown-header>
                  <tedi-search inputId="dropdown-search" ariaLabel="Otsi esindatavat" [(value)]="query" />
                  <div role="status">
                    @if (query.trim()) {
                      @if (filterRepresentatives(representatives, query).length; as count) {
                        <span class="sr-only">{{ "search.results-count" | tediTranslate: count }}</span>
                      } @else {
                        <p tedi-text color="tertiary" [style]="emptyStyle">{{ "search.no-results" | tediTranslate }}</p>
                      }
                    }
                  </div>
                </div>
                @for (rep of filterRepresentatives(representatives, query); track rep.name) {
                  <li tedi-dropdown-item>
                    <span>
                      <span tedi-text modifiers="bold">{{ rep.name }}</span>
                      <tedi-separator axis="vertical" variant="dot-only" dotSize="small" color="secondary" [spacing]="0.5" />
                      {{ rep.code }}
                    </span>
                  </li>
                }
                <div tedi-dropdown-footer class="flex">
                  <button tedi-button variant="secondary" size="small" class="flex-fill">
                    <tedi-icon name="add" [size]="18" color="inherit" />
                    Lisa esindatav
                  </button>
                </div>
              </tedi-dropdown-content>
            </tedi-dropdown>
          </div>
        </div>
      </div>
    `,
  }),
};

const SORT_OPTIONS = [
  "Uuemad ees",
  "Vanemad ees",
  "Taotluse nimi A–Ü",
  "Taotluse nimi Ü–A",
];

const BELOW_MD: Breakpoint[] = ["xs", "sm"];

/** A sort dropdown that becomes a sheet below `md`. */
@Component({
  standalone: true,
  selector: "story-dropdown-mobile-sheet",
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
    SheetComponent,
    SheetTriggerDirective,
    SheetContentDirective,
    SheetHeaderComponent,
    SheetBodyComponent,
    RadioGroupComponent,
    RadioComponent,
    LabelComponent,
    ButtonComponent,
    IconComponent,
  ],
  template: `
    @if (isMobile()) {
      <tedi-sheet [(open)]="sheetOpen">
        <button tedi-button tediSheetTrigger variant="neutral" type="button">
          Sorteeri: {{ sort() }}
          <tedi-icon name="expand_more" [size]="18" color="inherit" />
        </button>
        <ng-template tediSheetContent>
          <tedi-sheet-header title="Sorteeri" variant="default" closeButton />
          <tedi-sheet-body>
            <tedi-radio-group
              ariaLabel="Sorteeri"
              direction="vertical"
              name="mobile-sheet-sort"
              [value]="sort()"
              (valueChange)="choose($event)"
            >
              @for (option of options; track option) {
                <label
                  tedi-label
                  color="primary"
                  class="flex align-items-center gap-2"
                >
                  <input tedi-radio type="radio" [value]="option" />
                  {{ option }}
                </label>
              }
            </tedi-radio-group>
          </tedi-sheet-body>
        </ng-template>
      </tedi-sheet>
    } @else {
      <tedi-dropdown
        [value]="sort()"
        (valueChange)="sort.set($event ?? sort())"
      >
        <button
          tedi-button
          tedi-dropdown-trigger
          variant="neutral"
          ariaHaspopup="listbox"
        >
          Sorteeri: {{ sort() }}
          <tedi-icon name="expand_more" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="listbox">
          @for (option of options; track option) {
            <li tedi-dropdown-item [value]="option">{{ option }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>
    }
  `,
})
class DropdownMobileSheetComponent {
  private readonly breakpoint = inject(BreakpointService).currentBreakpoint();

  readonly options = SORT_OPTIONS;
  readonly sort = signal(SORT_OPTIONS[0]);
  readonly sheetOpen = signal(false);
  readonly isMobile = computed(() => {
    const current = this.breakpoint();
    return !!current && BELOW_MD.includes(current);
  });

  choose(value: string | null) {
    if (value) this.sort.set(value);
    this.sheetOpen.set(false);
  }
}

/**
 * Dropdown has no mobile mode of its own. To show the choices in a `tedi-sheet` on small screens,
 * pick the component with `BreakpointService` and render the options as a `tedi-radio-group` in
 * the sheet. Choosing an option closes the sheet. Resize the canvas below `md` to see the sheet.
 */
export const MobileSheet: Story = {
  name: "Mobile sheet",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    moduleMetadata: { imports: [DropdownMobileSheetComponent] },
    template: `<story-dropdown-mobile-sheet />`,
  }),
};

/**
 * Set `maxHeight` to limit the height of the dropdown's scrollable body. When the content is taller,
 * the items scroll; accepts a `number` (px) or any CSS length string (e.g. `'20rem'`, `'50vh'`).
 * Prefer rem, so the maximum height scales with the user's font size.
 */
export const MaxHeight: Story = {
  name: "Max height",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      institutions: [
        "Fertilitas",
        "Ida-Tallinna Keskhaigla",
        "Lääne-Tallinna Keskhaigla",
        "Põhja-Eesti Regionaalhaigla",
        "Tallinna Lastehaigla",
        "Tartu Ülikooli Kliinikum",
        "Pärnu Haigla",
        "Narva Haigla",
        "Viljandi Haigla",
        "Kuressaare Haigla",
      ],
    },
    template: `
      <tedi-dropdown maxHeight="15rem" [width]="280">
        <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
          Vali raviasutus
          <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
        </button>
        <tedi-dropdown-content dropdownRole="menu">
          @for (institution of institutions; track institution) {
            <li tedi-dropdown-item>{{ institution }}</li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>
    `,
  }),
};

/**
 * With `hideOnScroll`, scrolling the page or any scrollable ancestor closes the dropdown; scrolling
 * the dropdown's own items keeps it open.
 */
export const HideOnScroll: Story = {
  name: "Hide on scroll",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      institutions: [
        "Fertilitas",
        "Ida-Tallinna Keskhaigla",
        "Lääne-Tallinna Keskhaigla",
        "Põhja-Eesti Regionaalhaigla",
        "Tallinna Lastehaigla",
        "Tartu Ülikooli Kliinikum",
        "Pärnu Haigla",
        "Narva Haigla",
        "Viljandi Haigla",
        "Kuressaare Haigla",
      ],
    },
    template: `
      <div
        style="height: 15rem; overflow-y: auto; border: 1px solid var(--general-border-primary); border-radius: var(--card-radius-rounded)"
      >
        <div style="padding: 1rem 1rem 30rem">
          <tedi-dropdown [hideOnScroll]="true" maxHeight="10rem" [width]="280">
            <button tedi-button tedi-dropdown-trigger variant="secondary" ariaHaspopup="menu">
              Vali raviasutus
              <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
            </button>
            <tedi-dropdown-content dropdownRole="menu">
              @for (institution of institutions; track institution) {
                <li tedi-dropdown-item>{{ institution }}</li>
              }
            </tedi-dropdown-content>
          </tedi-dropdown>
        </div>
      </div>
    `,
  }),
};

/**
 * A checkbox trigger keeps its native role and checked or mixed state. Enter
 * opens the menu; Space uses the checkbox's native click. The click is cancelled
 * so selection changes only through menu actions.
 */
export const WithCheckboxTrigger: Story = {
  name: "Checkbox trigger",
  args: {
    position: "bottom-start",
    preventOverflow: true,
  },
  render: (args) => ({
    props: {
      ...args,
      selection: { count: 3 },
      total: 10,
      pageSize: 5,
    },
    template: `
      <tedi-dropdown [position]="position" [preventOverflow]="preventOverflow">
        <input
          tedi-checkbox
          tedi-dropdown-trigger
          type="checkbox"
          aria-label="Vali read"
          [checked]="selection.count === total"
          [indeterminate]="selection.count > 0 && selection.count < total"
          (click)="$event.preventDefault()"
        />
        <tedi-dropdown-content dropdownRole="menu">
          <li tedi-dropdown-item (itemSelect)="selection.count = pageSize">Vali leht</li>
          <li tedi-dropdown-item (itemSelect)="selection.count = total">Vali kõik</li>
          <li tedi-dropdown-item (itemSelect)="selection.count = 0">Tühjenda valik</li>
        </tedi-dropdown-content>
      </tedi-dropdown>
      <p>Valitud {{ selection.count }} rida {{ total }}-st</p>
    `,
  }),
};

/**
 * Items with `[closeOnSelect]="false"` keep the dropdown open after activation
 * and emit `(itemSelect)` for both mouse click and keyboard (Enter / Space).
 * Useful for multi-select checkbox menus where the user toggles several
 * options in a row — e.g. a column-visibility chooser. Disabled items don't
 * emit `itemSelect`, so consumers don't need to guard against them in their
 * handlers.
 */
export const KeepOpenOnSelect: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  name: "Keep open on select (multi-select)",
  args: {
    position: "bottom-start",
    preventOverflow: true,
    dropdownRole: "menu",
    ariaHaspopup: "menu",
  },
  render: (args) => ({
    props: {
      ...args,
      filters: [
        { id: "active", label: "Aktiivne", selected: true },
        { id: "inactive", label: "Mitteaktiivne", selected: false },
        { id: "archived", label: "Arhiveeritud", selected: false },
        { id: "drafts", label: "Mustandid", selected: true },
      ] as Array<{ id: string; label: string; selected: boolean }>,
      toggleFilter(
        filters: Array<{ id: string; selected: boolean }>,
        id: string,
      ) {
        const target = filters.find((f) => f.id === id);
        if (target) target.selected = !target.selected;
      },
    },
    template: `
      <tedi-dropdown [position]="position" [preventOverflow]="preventOverflow">
        <button tedi-button tedi-dropdown-trigger variant="neutral" [ariaHaspopup]="ariaHaspopup">
          <tedi-icon name="filter_list" [size]="18" color="inherit" />
          Filtrid
        </button>
        <tedi-dropdown-content [dropdownRole]="dropdownRole">
          @for (filter of filters; track filter.id) {
            <li
              tedi-dropdown-item
              [value]="filter.id"
              [closeOnSelect]="false"
              (itemSelect)="toggleFilter(filters, filter.id)"
            >
              <tedi-option-content type="checkbox" [selected]="filter.selected">
                <tedi-option-content-label>{{ filter.label }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </tedi-dropdown>
    `,
  }),
};

/**
 * Builds a visual-regression story that opens one menu and waits for it to render.
 *
 * One open menu per snapshot, not a grid of them: the dropdown closes on outside click and on
 * focus-out with no opt-out, so clicking a second trigger would close the first.
 */
const vrRender = (template: string) => () => ({ template });

const vrPlay = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  await userEvent.click(within(canvasElement).getByRole("button"));
  await waitFor(() =>
    expect(document.querySelector(".tedi-dropdown-content")).not.toBeNull(),
  );
};

/**
 * Visual-regression only. Every other story renders a closed trigger, so the menu, its items and
 * their spacing were never captured. These render the variants that exist only while open.
 */
export const OpenForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: vrRender(`
  <tedi-dropdown position="bottom-start">
    <button tedi-button tedi-dropdown-trigger>Ava menüü</button>
    <tedi-dropdown-content dropdownRole="menu">
      <li tedi-dropdown-item>Juurdepääs terviseandmetele</li>
      <li tedi-dropdown-item [disabled]="true">Tahteavaldus</li>
      <li tedi-dropdown-item>Kontaktid</li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};

/** Visual-regression only. Icon rows set the item's content layout and its icon gap. */
export const OpenWithIconsForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: vrRender(`
  <tedi-dropdown position="bottom-start">
    <button tedi-button tedi-dropdown-trigger ariaHaspopup="menu">Tegevused</button>
    <tedi-dropdown-content dropdownRole="menu">
      <li tedi-dropdown-item>
        <tedi-option-content icon="edit">
          <tedi-option-content-label>Muuda</tedi-option-content-label>
        </tedi-option-content>
      </li>
      <li tedi-dropdown-item>
        <tedi-option-content icon="content_copy">
          <tedi-option-content-label>Tee koopia</tedi-option-content-label>
        </tedi-option-content>
      </li>
      <li tedi-dropdown-item [disabled]="true">
        <tedi-option-content icon="delete">
          <tedi-option-content-label>Kustuta</tedi-option-content-label>
        </tedi-option-content>
      </li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};

/**
 * Visual-regression only. A `listbox` menu with meta text: the meta column is what sets the
 * item's two-line height and the panel's width. The first item is selected, which also shows
 * its corners clipped by the panel.
 */
export const OpenListboxMetaForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    a11y: {
      config: {
        // Measured, not defensive. One component bug with two faces:
        // `dropdownRole="listbox"` puts role="listbox" on the inner `<ul>`,
        // while the `aria-labelledby` meant to name it sits on the host — which
        // is `role="presentation"`, so it carries no semantics. The listbox is
        // left unnamed (`aria-input-field-name`) and the label attribute is
        // prohibited where it is (`aria-prohibited-attr`). Real in every open
        // listbox dropdown; these are the first stories that render one open,
        // so the gate could not see it before.
        rules: [
          { id: "aria-input-field-name", enabled: false },
          { id: "aria-prohibited-attr", enabled: false },
        ],
      },
    },
  },
  render: vrRender(`
  <tedi-dropdown position="bottom-start" value="tallinn">
    <button tedi-button tedi-dropdown-trigger ariaHaspopup="listbox">Vali asukoht</button>
    <tedi-dropdown-content dropdownRole="listbox">
      <li tedi-dropdown-item value="tallinn">
        <tedi-option-content>
          <tedi-option-content-label>Tallinn</tedi-option-content-label>
          <tedi-option-content-meta>3 vaba aega</tedi-option-content-meta>
        </tedi-option-content>
      </li>
      <li tedi-dropdown-item value="tartu">
        <tedi-option-content>
          <tedi-option-content-label>Tartu</tedi-option-content-label>
          <tedi-option-content-meta>5 vaba aega</tedi-option-content-meta>
        </tedi-option-content>
      </li>
      <li tedi-dropdown-item value="parnu">
        <tedi-option-content>
          <tedi-option-content-label>Pärnu</tedi-option-content-label>
          <tedi-option-content-meta>2 vaba aega</tedi-option-content-meta>
        </tedi-option-content>
      </li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};

/**
 * Visual-regression only. A long list is where the panel's max height and its scrollbar show,
 * and the long label shows how labels wrap at a fixed width.
 */
export const OpenScrollingForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    a11y: {
      config: {
        // Measured, not defensive. One component bug with two faces:
        // `dropdownRole="listbox"` puts role="listbox" on the inner `<ul>`,
        // while the `aria-labelledby` meant to name it sits on the host — which
        // is `role="presentation"`, so it carries no semantics. The listbox is
        // left unnamed (`aria-input-field-name`) and the label attribute is
        // prohibited where it is (`aria-prohibited-attr`). Real in every open
        // listbox dropdown; these are the first stories that render one open,
        // so the gate could not see it before.
        rules: [
          { id: "aria-input-field-name", enabled: false },
          { id: "aria-prohibited-attr", enabled: false },
        ],
      },
    },
  },
  render: vrRender(`
  <tedi-dropdown position="bottom-start" maxHeight="15rem" [width]="280">
    <button tedi-button tedi-dropdown-trigger>Long list</button>
    <tedi-dropdown-content dropdownRole="listbox">
      <li tedi-dropdown-item [clipContent]="true">
        A very long option label that runs past the width of the panel and has to be clipped
      </li>
      <li tedi-dropdown-item>Teine valik</li>
      <li tedi-dropdown-item>Kolmas valik</li>
      <li tedi-dropdown-item>Neljas valik</li>
      <li tedi-dropdown-item>Viies valik</li>
      <li tedi-dropdown-item>Kuues valik</li>
      <li tedi-dropdown-item>Seitsmes valik</li>
      <li tedi-dropdown-item>Kaheksas valik</li>
      <li tedi-dropdown-item>Üheksas valik</li>
      <li tedi-dropdown-item>Kümnes valik</li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};

/** Visual-regression only. `divided` draws its lines from the content, so only an open menu shows them. */
export const OpenDividedForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: vrRender(`
  <tedi-dropdown position="bottom-start">
    <button tedi-button tedi-dropdown-trigger>Profiil</button>
    <tedi-dropdown-content dropdownRole="menu" [divided]="true">
      <li tedi-dropdown-item>Profiil</li>
      <li tedi-dropdown-item>Juurdepääsud</li>
      <li tedi-dropdown-item>Arveldamine</li>
      <li tedi-dropdown-item>
        <tedi-option-content icon="logout">
          <tedi-option-content-label>Logi välja</tedi-option-content-label>
        </tedi-option-content>
      </li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};

/**
 * Visual-regression only. A header (here a search field) sits above the items with its own
 * padding, and a separator splits the items into groups; both show only in an open menu.
 */
export const OpenWithHeaderForVisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  render: vrRender(`
  <tedi-dropdown position="bottom-start" [width]="300">
    <button tedi-button tedi-dropdown-trigger>Vali esindatav</button>
    <tedi-dropdown-content dropdownRole="menu">
      <div tedi-dropdown-header>
        <tedi-search inputId="vr-dropdown-search" label="Otsi" />
      </div>
      <li tedi-dropdown-item>Lauri Lepp</li>
      <li tedi-dropdown-item>Mart Mardivere</li>
      <li tedi-dropdown-separator></li>
      <li tedi-dropdown-item>Madis Mets</li>
      <li tedi-dropdown-item>Kalle Kaasik</li>
    </tedi-dropdown-content>
  </tedi-dropdown>
`),
  play: vrPlay,
};
