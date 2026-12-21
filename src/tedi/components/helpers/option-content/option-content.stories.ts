import {
  Component,
  forwardRef,
  input,
  linkedSignal,
  signal,
  ViewEncapsulation,
} from "@angular/core";
import { type Meta, type StoryObj, moduleMetadata } from "@storybook/angular";
import { OptionContentComponent } from "./option-content.component";
import { OptionContentLabelComponent } from "./option-content-label.component";
import { OptionContentMetaComponent } from "./option-content-meta.component";
import { IconComponent } from "../../base";
import { TextComponent } from "../../base/text/text.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { SearchComponent } from "../../form/search/search.component";
import { SelectComponent } from "../../form/select/select.component";
import { SelectOptionTemplateDirective } from "../../form/select/select-templates.directive";
import { DropdownComponent } from "../../overlay/dropdown/dropdown.component";
import { TooltipComponent } from "../../overlay/tooltip/tooltip.component";
import { TooltipTriggerComponent } from "../../overlay/tooltip/tooltip-trigger/tooltip-trigger.component";
import { TooltipContentComponent } from "../../overlay/tooltip/tooltip-content/tooltip-content.component";
import { DropdownContentComponent } from "../../overlay/dropdown/dropdown-content/dropdown-content.component";
import { DropdownHeaderDirective } from "../../overlay/dropdown/dropdown-header/dropdown-header.directive";
import { DropdownItemComponent } from "../../overlay/dropdown/dropdown-item/dropdown-item.component";
import { DropdownSeparatorComponent } from "../../overlay/dropdown/dropdown-separator/dropdown-separator.component";
import { DropdownTriggerDirective } from "../../overlay/dropdown/dropdown-trigger/dropdown-trigger.directive";
import {
  DROPDOWN_API,
  DropdownApi,
} from "../../overlay/dropdown/dropdown.tokens";
import { TagComponent } from "../../tags/tag/tag.component";
import { SeparatorComponent } from "../separator/separator.component";

const noop = () => undefined;

let showcaseCount = 0;

/**
 * Stands in for an open dropdown around a `tedi-dropdown-content`, so items can be shown side by
 * side outside one. `selectedValue` sets which item looks selected in a `listbox`.
 */
@Component({
  selector: "[app-dropdown-item-showcase]",
  standalone: true,
  // Hidden, it still names the list through the list's `aria-labelledby`, as a trigger would.
  template: `
    <span hidden [id]="containerId() + '_trigger'">{{ label() }}</span>
    <ng-content />
  `,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: DROPDOWN_API,
      useExisting: forwardRef(() => DropdownItemShowcaseComponent),
    },
  ],
})
class DropdownItemShowcaseComponent implements DropdownApi {
  /** Value of the item shown as selected. */
  readonly selectedValue = input<string>();

  /** Name of the list, which a real dropdown takes from its trigger. */
  readonly label = input("Valikud");

  // Read-only: clicking an item in a listbox selects it, which would change what the story shows.
  readonly value = Object.assign(
    linkedSignal<string | undefined>(() => this.selectedValue()),
    { set: noop, update: noop },
  );

  readonly containerId = signal(`dropdown-item-showcase-${showcaseCount++}`);

  focusNextItem = noop;
  focusPrevItem = noop;
  focusFirstItem = noop;
  focusLastItem = noop;
  focusActiveItem = (): boolean => false;
  hideDropdown = noop;
  closeAndFocusTrigger = noop;
  tabOutOfDropdown = noop;
  dropdownTrigger = noop;
}

/** Sizes a stand-in menu's `tedi-dropdown-content`: `width` px wide. */
const menuStyle = (width: number) => `width: ${width}px; max-width: 100%`;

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

    .story-table__examples {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: flex-start;
    }

    .story-table__examples > * {
      min-width: 0;
      max-width: 100%;
    }

    /* A single item shown on its own, without the panel's frame or rounded corners. */
    .story-table .story-table__state {
      --dropdown-item-radius: 0;

      width: 264px;
      max-width: 100%;
      border: 0;
      border-radius: 0;
      box-shadow: none;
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

/** A two-column story table: a tagged label per row, then its examples side by side. */
const storyTable = (
  heading: string,
  rows: { label: string; content: string }[],
) => `
  ${STORY_TABLE_STYLE}
  <div class="story-table-box">
    <table class="story-table">
      <thead>
        <tr>
          <th scope="col">${heading}</th>
          <th scope="col">Component</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            ({ label, content }) => `
        <tr>
          <th scope="row">
            <tedi-tag type="secondary">${label}</tedi-tag>
          </th>
          <td>
            <div class="story-table__examples">${content}</div>
          </td>
        </tr>`,
          )
          .join("")}
      </tbody>
    </table>
  </div>
`;

const STATES = [
  { id: "Default", label: "Default" },
  { id: "Hover", label: "Hover" },
  { id: "Selected", label: "Selected", selected: true },
  { id: "Disabled", label: "Disabled", disabled: true },
  { id: "Focus", label: "Focus" },
  { id: "SelectedFocus", label: "Selected focus", selected: true },
];

// "Show code" snippets. The tables render items in a stand-in menu so they can be shown side by
// side; these show how the same items are used in a real dropdown.
const SOURCE = {
  type: `<tedi-dropdown>
  <button tedi-button tedi-dropdown-trigger>Ava menüü</button>
  <tedi-dropdown-content variant="tree">
    <li tedi-dropdown-item>
      <tedi-option-content>
        <tedi-option-content-label>Terviseandmed</tedi-option-content-label>
      </tedi-option-content>
    </li>
    <li tedi-dropdown-item [indent]="1" [closeOnSelect]="false" (itemSelect)="toggle()">
      <tedi-option-content type="checkbox" [selected]="selected">
        <tedi-option-content-label>Diagnoosid</tedi-option-content-label>
      </tedi-option-content>
    </li>
    <li tedi-dropdown-item>
      <tedi-option-content icon="download">
        <tedi-option-content-label>Laadi alla</tedi-option-content-label>
      </tedi-option-content>
    </li>
    <li tedi-dropdown-item>
      <tedi-option-content layout="vertical">
        <tedi-option-content-label>Ligipääs terviseandmetele</tedi-option-content-label>
        <tedi-option-content-meta>Arstid näevad sinu terviseandmeid</tedi-option-content-meta>
      </tedi-option-content>
    </li>
  </tedi-dropdown-content>
</tedi-dropdown>`,

  divider: `<tedi-dropdown [(value)]="city">
  <button tedi-button tedi-dropdown-trigger>Linn: {{ city }}</button>
  <tedi-dropdown-content dropdownRole="listbox" [divided]="true">
    @for (option of cities; track option) {
      <li tedi-dropdown-item [value]="option">
        <tedi-option-content type="radio" [selected]="city === option">
          <tedi-option-content-label>{{ option }}</tedi-option-content-label>
        </tedi-option-content>
      </li>
    }
  </tedi-dropdown-content>
</tedi-dropdown>`,

  states: `<tedi-dropdown value="selected">
  <button tedi-button tedi-dropdown-trigger>Ava menüü</button>
  <tedi-dropdown-content dropdownRole="listbox">
    <li tedi-dropdown-item value="selected">
      <tedi-option-content icon="download">
        <tedi-option-content-label>Laadi alla</tedi-option-content-label>
      </tedi-option-content>
    </li>
    <li tedi-dropdown-item value="disabled" [disabled]="true">
      <tedi-option-content icon="download">
        <tedi-option-content-label>Laadi alla</tedi-option-content-label>
      </tedi-option-content>
    </li>
  </tedi-dropdown-content>
</tedi-dropdown>`,
};

const sourceParams = (code: string) => ({
  docs: { source: { language: "html", code } },
});

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.108.103?m=dev&node-id=12185-156201" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/0930a9-dropdown-item" target="_blank">Zeroheight ↗</a>
 *
 * Layout only: place it inside an interactive parent such as `li[tedi-dropdown-item]`, which owns
 * the role, selection and keyboard handling.
 */

export default {
  title: "TEDI-Ready/Components/Helpers/OptionContent",
  component: OptionContentComponent,
  decorators: [
    moduleMetadata({
      imports: [
        OptionContentComponent,
        OptionContentLabelComponent,
        OptionContentMetaComponent,
        IconComponent,
        TextComponent,
        ButtonComponent,
        SearchComponent,
        SelectComponent,
        SelectOptionTemplateDirective,
        TooltipComponent,
        TooltipTriggerComponent,
        TooltipContentComponent,
        DropdownComponent,
        DropdownContentComponent,
        DropdownHeaderDirective,
        DropdownItemComponent,
        DropdownSeparatorComponent,
        DropdownTriggerDirective,
        DropdownItemShowcaseComponent,
        SeparatorComponent,
        TagComponent,
      ],
    }),
  ],
  argTypes: {
    type: {
      control: "radio",
      options: ["default", "checkbox", "radio"],
      description: "Type of selection indicator",
      table: {
        type: { summary: "OptionContentType" },
        defaultValue: { summary: "default" },
      },
    },
    layout: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "Whether the label and meta sit side by side or stacked.",
      table: {
        type: { summary: "OptionContentLayout" },
        defaultValue: { summary: "horizontal" },
      },
    },
    selected: {
      control: "boolean",
      description: "Whether the checkbox or radio is checked.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    indeterminate: {
      control: "boolean",
      description: "Whether the checkbox is partly checked.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Whether the item is disabled.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    icon: {
      control: "text",
      description:
        "Leading icon name, or an object to override its size, colour, type or variant.",
      table: {
        type: { summary: "string | OptionContentIcon" },
      },
    },
    clipContent: {
      control: "boolean",
      description:
        "`tedi-option-content-label` input. Cuts a label too long for the item off with an ellipsis; `false` lets it wrap and keeps decorations outside the line box, such as a status indicator, visible.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
  },
  args: {
    type: "default",
    layout: "horizontal",
    selected: false,
    indeterminate: false,
    disabled: false,
    clipContent: true,
  },
} as Meta<OptionContentComponent>;

type Story = StoryObj<OptionContentComponent>;

export const Default: Story = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: (args) => ({
    props: args,
    template: `
      <tedi-option-content [type]="type" [layout]="layout" [selected]="selected" [indeterminate]="indeterminate" [disabled]="disabled" [icon]="icon">
        <tedi-option-content-label [clipContent]="clipContent">Tekst</tedi-option-content-label>
      </tedi-option-content>
    `,
  }),
};

const FOODS = [
  "Rukkileib",
  "Kartulisalat",
  "Kiluvõileib",
  "Kohuke",
  "Verivorst",
  "Hapukapsas",
  "Suitsulest",
  "Marineeritud heeringas",
];

const CHECKBOX_GROUPS = [
  { label: "Asukohad", children: ["Tallinn", "Tartu"] },
  { label: "Arstid", children: ["Mari Allikas", "Tõnu Liblikas"] },
  { label: "Haiglad", children: ["PERH", "ITK", "Fertilitas"] },
];

const TYPE_ROWS = [
  {
    label: "Default",
    content: `
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox">
          @for (item of plainItems; track item) {
            <li tedi-dropdown-item [value]="item">
              <tedi-option-content>
                <tedi-option-content-label>{{ item }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox">
          @for (level of levels; track level) {
            <li tedi-dropdown-item [value]="level" [indent]="$index">
              <tedi-option-content>
                <tedi-option-content-label>{{ level }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>`,
  },
  {
    label: "Multiselect",
    content: `
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox">
          @for (food of foods; track food) {
            <li tedi-dropdown-item [value]="food" [closeOnSelect]="false" (itemSelect)="toggle(food)">
              <tedi-option-content type="checkbox" [selected]="isChecked(food)">
                <tedi-option-content-label>{{ food }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox">
          <li tedi-dropdown-item value="all" [closeOnSelect]="false" (itemSelect)="toggleAll(allChildren)">
            <tedi-option-content type="checkbox" [selected]="allChecked(allChildren)" [indeterminate]="someChecked(allChildren)">
              <tedi-option-content-label>Kõik</tedi-option-content-label>
            </tedi-option-content>
          </li>
          <li tedi-dropdown-separator></li>
          @for (row of groupRows; track row.label) {
            <li
              tedi-dropdown-item
              [value]="row.label"
              [indent]="row.children ? 0 : 1"
              [closeOnSelect]="false"
              (itemSelect)="row.children ? toggleAll(row.children) : toggle(row.label)"
            >
              <tedi-option-content
                type="checkbox"
                [selected]="row.children ? allChecked(row.children) : isChecked(row.label)"
                [indeterminate]="!!row.children && someChecked(row.children)"
              >
                <tedi-option-content-label>{{ row.label }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>`,
  },
  {
    label: "Radio selection",
    content: `
      @for (divided of [true, false]; track divided; let i = $index) {
        <div app-dropdown-item-showcase>
          <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox" [divided]="divided">
            @for (city of cities; track city) {
              <li tedi-dropdown-item [value]="city" [closeOnSelect]="false" (itemSelect)="selectedCities[i].set(city)">
                <tedi-option-content type="radio" [selected]="selectedCities[i]() === city">
                  <tedi-option-content-label>{{ city }}</tedi-option-content-label>
                </tedi-option-content>
              </li>
            }
          </tedi-dropdown-content>
        </div>
      }`,
  },
  {
    label: "Actions",
    content: `
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)">
          @for (link of links; track link) {
            <li tedi-dropdown-item>
              <tedi-option-content>
                <tedi-option-content-label>{{ link }}</tedi-option-content-label>
                <tedi-option-content-meta>
                  <tedi-icon name="arrow_forward" [size]="16" color="secondary" />
                </tedi-option-content-meta>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)">
          @for (action of actions; track action.label) {
            <li tedi-dropdown-item>
              <tedi-option-content [icon]="action.icon">
                <tedi-option-content-label>{{ action.label }}</tedi-option-content-label>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>`,
  },
  {
    label: "Actions with description",
    content: `
      <div app-dropdown-item-showcase selectedValue="health">
        <tedi-dropdown-content [style]="menu(326)" dropdownRole="listbox">
          @for (option of accessOptions; track option.value) {
            <li tedi-dropdown-item [value]="option.value">
              <tedi-option-content layout="vertical">
                <tedi-option-content-label>{{ option.label }}</tedi-option-content-label>
                <tedi-option-content-meta>{{ option.description }}</tedi-option-content-meta>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>
      <div app-dropdown-item-showcase>
        <tedi-dropdown-content [style]="menu(270)" dropdownRole="listbox">
          @for (location of locations; track location.label) {
            <li tedi-dropdown-item [value]="location.label">
              <tedi-option-content>
                <tedi-option-content-label>{{ location.label }}</tedi-option-content-label>
                <tedi-option-content-meta>{{ location.meta }}</tedi-option-content-meta>
              </tedi-option-content>
            </li>
          }
        </tedi-dropdown-content>
      </div>`,
  },
  {
    label: "With tree",
    content: `
      @for (tree of trees; track $index) {
        <div app-dropdown-item-showcase>
          <tedi-dropdown-content [style]="menu(270)" variant="tree">
            @for (row of tree; track $index) {
              <li tedi-dropdown-item [indent]="row.indent">
                <tedi-option-content>
                  <tedi-option-content-label>{{ row.label }}</tedi-option-content-label>
                </tedi-option-content>
              </li>
            }
          </tedi-dropdown-content>
        </div>
      }`,
  },
];

/** Flattens groups into one row per item: Angular projects an `@for` row with several elements outside the list. */
const treeRows = (groups: { label: string; children: string[] }[]) =>
  groups.flatMap(({ label, children }) => [
    { label, indent: 0 },
    ...children.map((child) => ({ label: child, indent: 1 })),
  ]);

const HEALTH_TREE = {
  label: "Terviseandmed",
  children: ["Diagnoosid", "Ravimid", "Uuringud"],
};

/**
 * The item types. The Multiselect group checkboxes reflect their items: checked, or indeterminate
 * when only some are. `variant="tree"` on the content draws connector lines for indented items.
 */
export const Type: Story = {
  parameters: sourceParams(SOURCE.type),
  render: () => {
    const checked = signal<string[]>(["Tartu"]);
    const isChecked = (key: string) => checked().includes(key);

    return {
      props: {
        menu: menuStyle,
        plainItems: [
          "Ligipääs terviseandmetele",
          "Ligipääs isikuandmetele",
          "Ligipääs kogu profiilile",
        ],
        levels: [
          "1. Terviseandmed",
          "2. Raviandmed",
          "3. Ravimid",
          "4. Retseptid",
        ],
        foods: FOODS,
        groupRows: CHECKBOX_GROUPS.flatMap(({ label, children }) => [
          { label, children },
          ...children.map((child) => ({ label: child, children: undefined })),
        ]),
        allChildren: CHECKBOX_GROUPS.flatMap((group) => group.children),
        isChecked,
        allChecked: (keys: string[]) => keys.every(isChecked),
        someChecked: (keys: string[]) =>
          keys.some(isChecked) && !keys.every(isChecked),
        toggle: (key: string) =>
          checked.update((current) =>
            current.includes(key)
              ? current.filter((k) => k !== key)
              : [...current, key],
          ),
        toggleAll: (keys: string[]) => {
          const on = !keys.every(isChecked);
          checked.update((current) =>
            on
              ? [...current, ...keys.filter((k) => !current.includes(k))]
              : current.filter((k) => !keys.includes(k)),
          );
        },
        cities: ["Tallinn", "Tartu", "Elva", "Rakvere"],
        selectedCities: [signal("Tallinn"), signal("Tallinn")],
        links: ["Juurdepääs terviseandmetele", "Tahteavaldus", "Kontaktid"],
        actions: [
          { icon: "download", label: "Laadi alla" },
          { icon: "add", label: "Lisa" },
          { icon: "delete", label: "Kustuta" },
        ],
        accessOptions: [
          {
            value: "health",
            label: "Ligipääs terviseandmetele",
            description: "Arstid näevad sinu terviseandmeid",
          },
          {
            value: "medications",
            label: "Ligipääs ravimi- ja terviseandmetele",
            description: "Arstid näevad sinu ravimi- ja terviseandmeid",
          },
          {
            value: "all",
            label: "Ligipääs kõigile andmetele",
            description:
              "Arstid näevad kõiki sinu andmeid, sh tervisedeklaratsiooni ja muud meditsiiniinfot",
          },
        ],
        locations: [
          { label: "Tallinn", meta: "3 vaba aega" },
          { label: "Tartu", meta: "4 vaba aega" },
          { label: "Elva", meta: "7 vaba aega" },
          { label: "Rakvere", meta: "3 vaba aega" },
        ],
        trees: [
          treeRows([HEALTH_TREE]),
          treeRows([
            HEALTH_TREE,
            {
              label: "Kontaktandmed",
              children: ["Telefon", "E-post", "Aadress"],
            },
          ]),
        ],
      },
      template: storyTable("Type", TYPE_ROWS),
    };
  },
};

/**
 * `[divided]="true"` on `tedi-dropdown-content` draws a line below each item but the last.
 */
export const Divided: Story = {
  parameters: sourceParams(SOURCE.divider),
  render: () => ({
    props: {
      menu: menuStyle,
      cities: ["Tallinn", "Tartu"],
      selectedCities: [signal("Tallinn"), signal("Tallinn")],
    },
    template: storyTable(
      "Divided",
      [false, true].map((divided, i) => ({
        label: divided ? "True" : "False",
        content: `
          <div app-dropdown-item-showcase>
            <tedi-dropdown-content [style]="menu(437)" dropdownRole="listbox" [divided]="${divided}">
              @for (city of cities; track city) {
                <li tedi-dropdown-item [value]="city" [closeOnSelect]="false" (itemSelect)="selectedCities[${i}].set(city)">
                  <tedi-option-content type="radio" [selected]="selectedCities[${i}]() === city">
                    <tedi-option-content-label>{{ city }}</tedi-option-content-label>
                  </tedi-option-content>
                </li>
              }
            </tedi-dropdown-content>
          </div>`,
      })),
    ),
  }),
};

export const States: Story = {
  parameters: {
    ...sourceParams(SOURCE.states),
    pseudo: {
      hover: ["#Hover-item"],
      focusVisible: ["#Focus-item", "#SelectedFocus-item"],
    },
  },
  render: () => ({
    template: storyTable(
      "State",
      STATES.map((state) => ({
        label: state.label,
        content: `
          <div app-dropdown-item-showcase selectedValue="selected">
            <tedi-dropdown-content class="story-table__state" dropdownRole="listbox">
              <li
                tedi-dropdown-item
                id="${state.id}-item"
                value="${state.selected ? "selected" : state.id}"
                [disabled]="${!!state.disabled}"
              >
                <tedi-option-content icon="download">
                  <tedi-option-content-label>Laadi alla</tedi-option-content-label>
                </tedi-option-content>
              </li>
            </tedi-dropdown-content>
          </div>`,
      })),
    ),
  }),
};

type Representative = { name: string; code: string };

const USAGE_BOX =
  "padding: var(--tedi-dimensions-13); border: var(--tedi-borders-01) solid var(--general-border-primary); border-radius: var(--card-radius-rounded);";

/**
 * Items in context: in a `tedi-select`, and in `tedi-dropdown` menus opened from a button, an
 * icon button and a link-style trigger.
 */
export const UsageExample: Story = {
  name: "Usage example",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      box: USAGE_BOX,
      locationOptions: [
        { id: "tallinn", name: "Tallinn", group: "Asukohad" },
        { id: "tartu", name: "Tartu", group: "Asukohad" },
        { id: "allikas", name: "Mari Allikas", group: "Arstid" },
        { id: "liblikas", name: "Tõnu Liblikas", group: "Arstid" },
        { id: "perh", name: "PERH", group: "Haiglad" },
        { id: "itk", name: "ITK", group: "Haiglad" },
        { id: "fertilitas", name: "Fertilitas", group: "Haiglad" },
      ],
      locations: ["tallinn", "tartu"],
      cityOptions: ["Tallinn", "Tartu", "Elva", "Rakvere"],
      city: "Tallinn",
      lang: "EST",
      languages: ["EST", "ENG", "RUS"],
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
          <div style="max-width: 437px">
            <tedi-select
              inputId="usage-locations"
              ariaLabel="Asukohad"
              [options]="locationOptions"
              bindLabel="name"
              bindValue="id"
              groupBy="group"
              [value]="locations"
              [allowMultiple]="true"
              [showSelectAll]="true"
              [selectableGroups]="true"
              [isTagRemovable]="true"
            />
          </div>
        </div>

        <div [style]="box">
          <div style="max-width: 437px">
            <tedi-select
              inputId="usage-city"
              ariaLabel="Linn"
              [options]="cityOptions"
              [value]="city"
              (selectionChange)="city = $event"
            >
              <ng-template tediSelectOption let-item>
                <tedi-option-content type="radio" [selected]="item === city">
                  <tedi-option-content-label>{{ item }}</tedi-option-content-label>
                </tedi-option-content>
              </ng-template>
            </tedi-select>
          </div>
        </div>

        <div [style]="box">
          <tedi-dropdown [(value)]="lang">
            <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="listbox">
              Vali keel
              <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
            </button>
            <tedi-dropdown-content dropdownRole="listbox">
              @for (option of languages; track option) {
                <li tedi-dropdown-item [value]="option">
                  <tedi-option-content>
                    <tedi-option-content-label>{{ option }}</tedi-option-content-label>
                  </tedi-option-content>
                </li>
              }
            </tedi-dropdown-content>
          </tedi-dropdown>
        </div>

        <div [style]="box">
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              <tedi-dropdown>
                <button tedi-button tedi-dropdown-trigger variant="secondary" aria-label="Lisa" ariaHaspopup="menu">
                  <tedi-icon name="add" />
                </button>
                <tedi-dropdown-content dropdownRole="menu">
                  @for (label of ["Lisa pöördumine", "Lisa toetus", "Lisa teenus"]; track label) {
                    <li tedi-dropdown-item>
                      <tedi-option-content>
                        <tedi-option-content-label>{{ label }}</tedi-option-content-label>
                      </tedi-option-content>
                    </li>
                  }
                </tedi-dropdown-content>
              </tedi-dropdown>
            </tedi-tooltip-trigger>
            <tedi-tooltip-content>Lisa</tedi-tooltip-content>
          </tedi-tooltip>
        </div>

        <div [style]="box">
          <tedi-tooltip>
            <tedi-tooltip-trigger>
              <tedi-dropdown>
                <button tedi-button tedi-dropdown-trigger variant="secondary" aria-label="Rohkem toiminguid" ariaHaspopup="menu">
                  <tedi-icon name="more_vert" />
                </button>
                <tedi-dropdown-content dropdownRole="menu">
                  <li tedi-dropdown-item>
                    <tedi-option-content icon="person">
                      <tedi-option-content-label>Seo isikuga</tedi-option-content-label>
                    </tedi-option-content>
                  </li>
                  <li tedi-dropdown-item>
                    <tedi-option-content icon="edit">
                      <tedi-option-content-label>Muuda</tedi-option-content-label>
                    </tedi-option-content>
                  </li>
                  <li tedi-dropdown-separator></li>
                  <li tedi-dropdown-item>
                    <tedi-option-content icon="delete">
                      <tedi-option-content-label>Kustuta</tedi-option-content-label>
                    </tedi-option-content>
                  </li>
                </tedi-dropdown-content>
              </tedi-dropdown>
            </tedi-tooltip-trigger>
            <tedi-tooltip-content>Rohkem toiminguid</tedi-tooltip-content>
          </tedi-tooltip>
        </div>

        <div [style]="box">
          <tedi-dropdown [width]="280">
            <button tedi-button tedi-dropdown-trigger variant="neutral" ariaHaspopup="menu">
              Vali esindatav
              <tedi-icon name="keyboard_arrow_down" [size]="18" color="inherit" />
            </button>
            <tedi-dropdown-content dropdownRole="menu">
              <div tedi-dropdown-header>
                <tedi-search inputId="usage-search" label="Otsi" [(value)]="query" />
              </div>
              @for (rep of filterRepresentatives(representatives, query); track rep.name) {
                <li tedi-dropdown-item>
                  <tedi-option-content>
                    <tedi-option-content-label>
                      <span tedi-text modifiers="bold">{{ rep.name }}</span>
                      <tedi-separator axis="vertical" variant="dot-only" dotSize="small" color="secondary" [spacing]="0.5" />
                      {{ rep.code }}
                    </tedi-option-content-label>
                  </tedi-option-content>
                </li>
              }
            </tedi-dropdown-content>
          </tedi-dropdown>
        </div>
      </div>
    `,
  }),
};
