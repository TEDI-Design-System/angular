import { TitleCasePipe } from "@angular/common";
import { computed, signal } from "@angular/core";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  argsToTemplate,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";
import { SearchComponent } from "./search.component";
import {
  SearchFooterTemplateDirective,
  SearchSuggestionTemplateDirective,
} from "./search-templates.directive";
import { SearchFooterActionsComponent } from "./search-footer-actions.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { AlertComponent } from "../../notifications/alert/alert.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { TextComponent } from "../../base/text/text.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { OptionContentComponent } from "../../helpers/option-content/option-content.component";
import { OptionContentLabelComponent } from "../../helpers/option-content/option-content-label.component";
import { OptionContentMetaComponent } from "../../helpers/option-content/option-content-meta.component";

const SIZES = ["small", "default", "large"] as const;
const PSEUDO_STATE = ["Default", "Hover", "Active", "Focus"];

const MIN_QUERY_LENGTH = 3;

interface Person {
  label: string;
  description: string;
}

// Deliberately long, and with many "Mar" entries, so the default query overflows
// the panel's max height and the examples exercise scrolling.
const PEOPLE: Person[] = [
  { label: "Mari Maasikas", description: "Tootejuht" },
  { label: "Marelle Mets", description: "Disainer" },
  { label: "Marjanne Meri", description: "Arendaja" },
  { label: "Mart Mesi", description: "Analüütik" },
  { label: "Martin Saar", description: "Arendaja" },
  { label: "Margit Mänd", description: "Testija" },
  { label: "Marko Mägi", description: "Tootejuht" },
  { label: "Maris Metsis", description: "Disainer" },
  { label: "Marta Mölder", description: "Analüütik" },
  { label: "Marek Muru", description: "Arendaja" },
  { label: "Kalle Kask", description: "Testija" },
  { label: "Kati Kuusk", description: "Tootejuht" },
  { label: "Tõnu Tamm", description: "Disainer" },
  { label: "Liisa Lepp", description: "Arendaja" },
  { label: "Jaan Järv", description: "Analüütik" },
  { label: "Piret Pärn", description: "Testija" },
  { label: "Siim Sepp", description: "Arendaja" },
  { label: "Anu Aasa", description: "Tootejuht" },
  { label: "Rein Rand", description: "Disainer" },
  { label: "Tiiu Tuul", description: "Analüütik" },
];

/** Matches the display label, so the examples search by name. */
function matchPeople(query: string): Person[] {
  const q = query.trim().toLowerCase();

  return q
    ? PEOPLE.filter((person) => person.label.toLowerCase().includes(q))
    : [];
}

interface RegistryPerson {
  name: string;
  code: string;
}

// Several "Lau" entries on purpose: with the footer present, that default query
// overflows the panel so the examples show the footer staying pinned while the
// list scrolls.
const REGISTRY_PEOPLE: RegistryPerson[] = [
  { name: "Laura Kassisaba", code: "49504080254" },
  { name: "Laur Lepik", code: "38207120211" },
  { name: "Laura Kask", code: "48611230123" },
  { name: "Lauri Laan", code: "38905170234" },
  { name: "Lauris Vaher", code: "37905240312" },
  { name: "Laur Kivi", code: "39207310423" },
  { name: "Laura Ojala", code: "48802190534" },
  { name: "Laine Laas", code: "45711120645" },
  { name: "Mari Maasikas", code: "46803150147" },
  { name: "Marten Mets", code: "39408090456" },
  { name: "Kadri Kuusk", code: "47102280345" },
  { name: "Piret Pärn", code: "46512040567" },
  { name: "Siim Sepp", code: "38703260678" },
  { name: "Anu Aasa", code: "45009110789" },
  { name: "Rein Rand", code: "35406180890" },
  { name: "Tiiu Tuul", code: "44711050901" },
];

/** Matches either field, so the examples search by name *or* personal code. */
function matchRegistry(query: string): RegistryPerson[] {
  const q = query.trim().toLowerCase();

  return REGISTRY_PEOPLE.filter(
    (person) =>
      person.name.toLowerCase().includes(q) || person.code.includes(q),
  );
}

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.65.83?node-id=4620-82860&m=dev" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/4013b4-search" target="_blank">Zeroheight ↗</a><br />
 *
 * Search wraps `tedi-form-field` + `input[tedi-text-field]` with an optional trailing button.
 * Works with <a href="https://angular.dev/guide/forms/reactive-forms" target="_blank">Reactive forms</a> and <a href="https://angular.dev/guide/forms/template-driven-forms" target="_blank">Template-driven forms</a>.
 */

export default {
  title: "TEDI-Ready/Components/Form/Search",
  component: SearchComponent,
  decorators: [
    moduleMetadata({
      imports: [
        RowComponent,
        ColComponent,
        TextComponent,
        AlertComponent,
        TitleCasePipe,
        ReactiveFormsModule,
        SearchSuggestionTemplateDirective,
        SearchFooterTemplateDirective,
        SearchFooterActionsComponent,
        SeparatorComponent,
        ButtonComponent,
        OptionContentComponent,
        OptionContentLabelComponent,
        OptionContentMetaComponent,
      ],
    }),
  ],
  argTypes: {
    inputId: {
      description:
        "Unique identifier for the input element, used to associate the label.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    label: {
      description:
        "Label of the search field. Always set it; use `hideLabel` when it must not be visible.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    hideLabel: {
      description:
        "Hides the label visually while keeping it as the field's name.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    value: {
      description:
        "Value of the search input. Supports two-way binding and reactive forms.",
      control: { type: "text" },
      table: {
        category: "inputs",
        type: { summary: "string" },
        defaultValue: { summary: "" },
      },
    },
    placeholder: {
      description: "Placeholder text for the search input.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    size: {
      description: "Size of the search field.",
      control: { type: "radio" },
      options: ["default", "small", "large"],
      table: {
        category: "inputs",
        type: { summary: "SearchSize", detail: "default \nsmall \nlarge" },
        defaultValue: { summary: "default" },
      },
    },
    clearable: {
      description:
        "Whether the input shows a clear button once it has a value.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    showClearOnInteraction: {
      description:
        "Show the clear button only on hover or focus when the search field has a value. Requires clearable.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    searchIcon: {
      description: "Icon shown inside the input. Ignored when `button` is set.",
      control: { type: "object" },
      table: {
        category: "inputs",
        type: { summary: "string | FormFieldIcon" },
      },
    },
    disabled: {
      description: "Whether the search field is disabled.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    button: {
      description:
        "When set, renders a trailing search button and hides the inline icon.",
      control: { type: "object" },
      table: { category: "inputs", type: { summary: "SearchButton" } },
    },
    feedbackText: {
      description: "FeedbackText component inputs (hint / validation message).",
      control: { type: "object" },
      table: {
        category: "inputs",
        type: { summary: "ComponentInputs<FeedbackTextComponent>" },
      },
    },
    state: {
      description:
        "Sets the validation state when the message is shown outside the field. Link external message to the input with `aria-describedby`.",
      control: { type: "radio" },
      options: ["default", "valid", "error"],
      table: {
        category: "inputs",
        type: { summary: "InputState" },
        defaultValue: { summary: "default" },
      },
    },
    ariaLabel: {
      description:
        "Accessible name for the search landmark. Unnamed by default; set it when the page has more than one search. It does not name the field.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    suggestions: {
      description:
        "Suggestions to show in the panel, already filtered by the consumer. Bind an empty array to keep combobox behaviour while nothing matches; leave unbound for a plain search field.",
      control: { type: "object" },
      table: { category: "inputs", type: { summary: "T[] | undefined" } },
    },
    bindLabel: {
      description:
        "Property holding the display label when suggestions are objects.",
      control: { type: "text" },
      table: {
        category: "inputs",
        type: { summary: "string" },
        defaultValue: { summary: "label" },
      },
    },
    bindDescription: {
      description:
        "Property holding a secondary line shown under the label. Unset by default, so rows are a single line.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    bindDisabled: {
      description:
        "Property marking a suggestion as unselectable. Disabled rows are greyed out and skipped by keyboard navigation.",
      control: { type: "text" },
      table: {
        category: "inputs",
        type: { summary: "string" },
        defaultValue: { summary: "disabled" },
      },
    },
    noResultsText: {
      description: 'Overrides the translated "no results" row.',
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    loadingText: {
      description: "Overrides the translated loading row.",
      control: { type: "text" },
      table: { category: "inputs", type: { summary: "string" } },
    },
    resultsCountText: {
      description: "Overrides the translated screen-reader result count.",
      control: false,
      table: {
        category: "inputs",
        type: { summary: "(count: number) => string" },
      },
    },
    minQueryLength: {
      description:
        "Characters required before the panel opens. Below it nothing is shown, not even the no-results row.",
      control: { type: "number" },
      table: {
        category: "inputs",
        type: { summary: "number" },
        defaultValue: { summary: "0" },
      },
    },
    loading: {
      description: "Shows a loading row instead of results.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    panelOpen: {
      description: "Whether the suggestion panel is open.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    hideOnScroll: {
      description:
        "Closes the suggestion panel when the page (or a scrollable ancestor) scrolls. Scrolling the option list itself keeps the panel open.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    searchEvent: {
      description:
        "Emitted when the search is executed (Enter key or button click). Suppressed when Enter accepts a highlighted suggestion.",
      control: false,
      action: "searchEvent",
      table: { category: "outputs", type: { summary: "string" } },
    },
    suggestionSelect: {
      description:
        "Emitted when a suggestion is accepted. The field is filled with its label.",
      control: false,
      action: "suggestionSelect",
      table: { category: "outputs", type: { summary: "T" } },
    },
    clear: {
      description: "Emitted when the clear button is clicked.",
      control: false,
      action: "clear",
      table: { category: "outputs", type: { summary: "void" } },
    },
  },
} as Meta<SearchComponent>;

type Story = StoryObj<SearchComponent>;

export const Default: Story = {
  args: {
    inputId: "search-default",
    label: "Otsing",
    placeholder: "Otsi nime või märksõna järgi",
  },
  render: (args) => ({
    props: args,
    template: `<tedi-search ${argsToTemplate(args)} />`,
  }),
};

export const Sizes: Story = {
  render: () => ({
    props: { SIZES },
    template: `
      <style>
        .tedi-search-sizes {
          overflow: hidden;
          border: 1px solid var(--tedi-neutral-350);
          border-radius: var(--tedi-radius-03);
        }
        .tedi-search-sizes__row {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 14px 16px;
        }
        .tedi-search-sizes__row + .tedi-search-sizes__row {
          border-top: 1px solid var(--tedi-neutral-350);
        }
        /* min-width: 0 lets the field column (and the inputs inside it) shrink
           below their intrinsic width so they never overflow on narrow screens. */
        .tedi-search-sizes__fields {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 0;
        }
        @media (min-width: 36rem) {
          .tedi-search-sizes__row {
            flex-direction: row;
            align-items: center;
          }
          .tedi-search-sizes__label {
            flex: 0 0 5rem;
          }
          .tedi-search-sizes__fields {
            flex: 1 1 auto;
          }
        }
      </style>
      <div class="tedi-search-sizes">
        <div class="tedi-search-sizes__row" *ngFor="let size of SIZES">
          <p tedi-text modifiers="bold" class="tedi-search-sizes__label">{{ size | titlecase }}</p>
          <div class="tedi-search-sizes__fields">
            <tedi-search
              [inputId]="'size-' + size + '-plain'"
              [size]="size"
              label="Otsing"
              [ariaLabel]="(size | titlecase) + ', lihtne'"
            />
            <tedi-search
              [inputId]="'size-' + size + '-icon'"
              [size]="size"
              label="Otsing"
              [ariaLabel]="(size | titlecase) + ', ikooniga'"
              [button]="{ ariaLabel: 'Otsi' }"
            />
            <tedi-search
              [inputId]="'size-' + size + '-button'"
              [size]="size"
              label="Otsing"
              [ariaLabel]="(size | titlecase) + ', tekstiga'"
              [button]="{ text: 'Otsi' }"
            />
          </div>
        </div>
      </div>
    `,
  }),
};

export const States: Story = {
  parameters: {
    pseudo: {
      hover: "#search-states-Hover",
      active: "#search-states-Active",
      focusVisible: "#search-states-Focus",
    },
  },
  render: () => ({
    props: { PSEUDO_STATE },
    template: `
      <tedi-row cols="1" gapY="3">
        <tedi-row *ngFor="let state of PSEUDO_STATE" cols="1" [sm]="{ cols: 6 }" alignItems="center">
          <tedi-col width="1"><p tedi-text modifiers="bold">{{ state }}</p></tedi-col>
          <tedi-col width="1" [sm]="{ width: 5 }">
            <tedi-search
              [inputId]="'search-states-' + state"
              label="Otsing"
              [ariaLabel]="state"
            />
          </tedi-col>
        </tedi-row>
        <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
          <tedi-col width="1"><p tedi-text modifiers="bold">Disabled</p></tedi-col>
          <tedi-col width="1" [sm]="{ width: 5 }">
            <tedi-search inputId="search-states-disabled" label="Otsing" ariaLabel="Disabled" [disabled]="true" />
          </tedi-col>
        </tedi-row>
        <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
          <tedi-col width="1"><p tedi-text modifiers="bold">Success</p></tedi-col>
          <tedi-col width="1" [sm]="{ width: 5 }">
            <tedi-search inputId="search-states-success" label="Otsing" ariaLabel="Success" [feedbackText]="{ text: 'Tagasiside tekst', type: 'valid' }" />
          </tedi-col>
        </tedi-row>
        <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center">
          <tedi-col width="1"><p tedi-text modifiers="bold">Error</p></tedi-col>
          <tedi-col width="1" [sm]="{ width: 5 }">
            <tedi-search inputId="search-states-error" label="Otsing" ariaLabel="Error" [feedbackText]="{ text: 'Tagasiside tekst', type: 'error' }" />
          </tedi-col>
        </tedi-row>
      </tedi-row>
    `,
  }),
};

export const Placeholder: Story = {
  render: () => ({
    template: `
      <tedi-search inputId="search-placeholder" label="Otsing" placeholder="Trüki midagi…" />
    `,
  }),
};

/**
 * With `clearable`, a clear (×) button appears once the field has a value and
 * empties it on click.
 */
export const Clearable: Story = {
  render: () => ({
    template: `
      <tedi-search inputId="search-clearable" label="Otsing" [clearable]="true" value="Lorem ipsum" />
    `,
  }),
};

/** The clear button appears while the filled search field is hovered or focused. */
export const ClearButtonOnInteraction: Story = {
  render: () => ({
    template: `
      <tedi-search
        inputId="search-clear-on-interaction"
        label="Otsing"
        value="Lorem ipsum"
        [showClearOnInteraction]="true"
      />
    `,
  }),
};

/**
 * Clearable field paired with a search button — the clear (×) empties the field;
 * the button runs the search.
 */
export const ClearableWithButton: Story = {
  name: "Clearable with button",
  render: () => ({
    template: `
      <tedi-search
        inputId="search-clearable-button"
        label="Otsing"
        [clearable]="true"
        value="Lorem ipsum"
        [button]="{ text: 'Otsi' }"
      />
    `,
  }),
};

export const WithHint: Story = {
  name: "With hint",
  render: () => ({
    template: `
      <tedi-search inputId="search-with-hint" label="Otsing" [feedbackText]="{ text: 'Vihjetekst' }" />
    `,
  }),
};

/**
 * Suggestions filter live against the field value, with the matched substring
 * bolded and a "no results" row when nothing matches. Focus stays in the input;
 * ArrowUp/Down highlight an option, Enter accepts it, Esc closes. Enter with
 * nothing highlighted emits `searchEvent` instead.
 *
 * Search does not filter — pass already-filtered `suggestions` and react to
 * `valueChange`, so sync and async work the same way.
 */
export const Autocomplete: Story = {
  args: { hideOnScroll: false },
  render: (args) => {
    const value = signal("Mar");
    const suggestions = computed(() => matchPeople(value()));

    return {
      props: { ...args, value, suggestions, minQueryLength: MIN_QUERY_LENGTH },
      template: `
        <tedi-search
          inputId="search-suggestions"
          label="Otsi"
          bindDescription="description"
          placeholder="Trüki vähemalt 3 tähemärki…"
          [minQueryLength]="minQueryLength"
          [hideOnScroll]="hideOnScroll"
          [value]="value()"
          [suggestions]="suggestions()"
          (valueChange)="value.set($event)"
        />
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindDescription="description"
  [minQueryLength]="3"
  [value]="value()"
  [suggestions]="suggestions()"
  (valueChange)="value.set($event)"
  (suggestionSelect)="onSelect($event)"
/>`,
      },
    },
  },
};

/**
 * Objects instead of strings — `bindLabel` names the display property and
 * `tediSearchSuggestion` renders a richer row. `suggestionSelect` emits the whole
 * object, while the field is filled with the resolved label.
 */
export const AutocompleteCustomRow: Story = {
  name: "Autocomplete: custom row",
  render: () => {
    const value = signal("Lau");
    const suggestions = computed(() => matchRegistry(value()));

    return {
      props: { value, suggestions, minQueryLength: MIN_QUERY_LENGTH },
      template: `
        <tedi-search
          inputId="search-custom"
          label="Otsi"
          bindLabel="name"
          placeholder="Trüki vähemalt 3 tähemärki…"
          [minQueryLength]="minQueryLength"
          [value]="value()"
          [suggestions]="suggestions()"
          (valueChange)="value.set($event)"
        >
          <ng-template tediSearchSuggestion let-item>
            <tedi-option-content>
              <tedi-option-content-label>{{ item.name }}</tedi-option-content-label>
              <tedi-option-content-meta>{{ item.code }}</tedi-option-content-meta>
            </tedi-option-content>
          </ng-template>
        </tedi-search>
      `,
    };
  },
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-search inputId="search" label="Otsi" bindLabel="name" [minQueryLength]="3"
  [value]="value()" [suggestions]="suggestions()" (valueChange)="value.set($event)">
  <ng-template tediSearchSuggestion let-item>
    <tedi-option-content>
      <tedi-option-content-label>{{ item.name }}</tedi-option-content-label>
      <tedi-option-content-meta>{{ item.code }}</tedi-option-content-meta>
    </tedi-option-content>
  </ng-template>
</tedi-search>`,
      },
    },
  },
};

/**
 * Asynchronous suggestions — typing debounces a request that shows a spinner via
 * `loading`, then the results. Identical markup to the sync example; only the
 * source of `suggestions` differs.
 *
 * `minQueryLength` is set to 3 here, which is the usual pairing for a remote
 * lookup: the panel stays shut and no request goes out until the query is worth
 * searching for.
 */
export const AutocompleteAsync: Story = {
  name: "Autocomplete: async",
  render: () => {
    const value = signal("");
    const loading = signal(false);
    const results = signal<Person[]>([]);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onValueChange = (next: string) => {
      value.set(next);
      clearTimeout(timer);

      if (next.trim().length < MIN_QUERY_LENGTH) {
        loading.set(false);
        results.set([]);
        return;
      }

      loading.set(true);
      timer = setTimeout(() => {
        results.set(matchPeople(next));
        loading.set(false);
      }, 600);
    };

    return {
      props: {
        value,
        loading,
        results,
        onValueChange,
        minQueryLength: MIN_QUERY_LENGTH,
      },
      template: `
        <tedi-search
          inputId="search-async"
          label="Otsi"
          bindDescription="description"
          placeholder="Trüki vähemalt 3 tähemärki…"
          [minQueryLength]="minQueryLength"
          [value]="value()"
          [suggestions]="results()"
          [loading]="loading()"
          (valueChange)="onValueChange($event)"
        />
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindDescription="description"
  [minQueryLength]="3"
  [value]="value()"
  [suggestions]="results()"
  [loading]="loading()"
  (valueChange)="onValueChange($event)"
/>

// Gate the request on the same threshold so nothing is fetched for short queries.
onValueChange(next: string): void {
  this.value.set(next);
  clearTimeout(this.timer);

  if (next.trim().length < 3) {
    this.loading.set(false);
    this.results.set([]);
    return;
  }

  this.loading.set(true);
  this.timer = setTimeout(() => { /* fetch and set results */ }, 600);
}`,
      },
    },
  },
};

/**
 * `bindDisabled` names the property that marks a suggestion unselectable. Those
 * rows stay visible but are greyed out, skipped by ArrowUp/ArrowDown, and ignore
 * clicks. `bindDescription` adds the secondary line under each label.
 */
export const AutocompleteDisabledSuggestions: Story = {
  name: "Autocomplete: disabled suggestions",
  render: () => {
    const value = signal("Lau");
    const suggestions = computed(() =>
      matchRegistry(value()).map((person, index) => ({
        ...person,
        disabled: index % 3 === 0,
      })),
    );

    return {
      props: { value, suggestions, minQueryLength: MIN_QUERY_LENGTH },
      template: `
        <tedi-search
          inputId="search-disabled-suggestions"
          label="Otsi"
          bindLabel="name"
          bindDescription="code"
          placeholder="Trüki vähemalt 3 tähemärki…"
          [minQueryLength]="minQueryLength"
          [value]="value()"
          [suggestions]="suggestions()"
          [feedbackText]="{ text: 'Iga kolmas vaste on keelatud.' }"
          (valueChange)="value.set($event)"
        />
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindLabel="name"
  bindDescription="code"
  bindDisabled="disabled"
  [minQueryLength]="3"
  [value]="value()"
  [suggestions]="suggestions()"
  (valueChange)="value.set($event)"
/>`,
      },
    },
  },
};

/**
 * Enter with no suggestion highlighted emits `searchEvent` with the raw field
 * value instead of selecting, so the combobox doubles as a plain search box.
 * ArrowDown first, then Enter, selects the highlighted suggestion instead.
 */
export const AutocompleteFreeText: Story = {
  name: "Autocomplete: free-text search",
  render: () => {
    const value = signal("");
    const submitted = signal<string | undefined>(undefined);
    const suggestions = computed(() => matchPeople(value()));

    return {
      props: { value, suggestions, submitted },
      template: `
        <tedi-row [cols]="1" [gap]="2">
          <tedi-col>
            <tedi-search
              inputId="search-free-text"
              label="Otsi"
              bindDescription="description"
              placeholder="Otsi ja vajuta Enter…"
              [value]="value()"
              [suggestions]="suggestions()"
              (valueChange)="value.set($event)"
              (searchEvent)="submitted.set($event)"
            />
          </tedi-col>
          @if (submitted() !== undefined) {
            <tedi-col>
              <span tedi-text color="tertiary" modifiers="small">Otsisid: „{{ submitted() }}”</span>
            </tedi-col>
          }
        </tedi-row>
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindDescription="description"
  [value]="value()"
  [suggestions]="suggestions()"
  (valueChange)="value.set($event)"
  (searchEvent)="onSearch($event)"
  (suggestionSelect)="onSelect($event)"
/>`,
      },
    },
  },
};

/**
 * `tediSearchFooter` pins content below the suggestions. It also shows when
 * nothing matched, which is where fallback actions matter most. Tab from the
 * field moves into the footer's buttons, Shift+Tab returns, and Tab past the last
 * one closes the panel and carries on in document order.
 */
export const AutocompleteWithFooter: Story = {
  name: "Autocomplete: with footer actions",
  render: () => {
    const value = signal("4950");
    const suggestions = computed(() => matchRegistry(value()));

    return {
      props: { value, suggestions, minQueryLength: MIN_QUERY_LENGTH },
      template: `
        <tedi-search
          inputId="search-result"
          label="Otsi"
          bindLabel="name"
          [clearable]="true"
          [minQueryLength]="minQueryLength"
          [value]="value()"
          [suggestions]="suggestions()"
          (valueChange)="value.set($event)"
        >
          <ng-template tediSearchSuggestion let-item>
            <span tedi-text modifiers="bold">{{ item.name }}</span>
            <tedi-separator axis="vertical" variant="dot-only" dotSize="extra-small" color="secondary" />
            <span tedi-text color="tertiary">{{ item.code }}</span>
          </ng-template>

          <ng-template tediSearchFooter>
            <tedi-search-footer-actions>
              <button tedi-button variant="secondary">Isik teadmata</button>
              <button tedi-button variant="secondary">Puudub Eesti isikukood</button>
            </tedi-search-footer-actions>
            <p tedi-text color="tertiary" [modifiers]="['small', 'center']">
              Rahvastikuregistri andmete päringuks sisesta isikukood täismahus
            </p>
          </ng-template>
        </tedi-search>
      `,
    };
  },
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindLabel="name"
  [minQueryLength]="3"
  [value]="value()"
  [suggestions]="suggestions()"
  (valueChange)="value.set($event)"
  (suggestionSelect)="onSelect($event)"
>
  <ng-template tediSearchSuggestion let-item>
    <span tedi-text modifiers="bold">{{ item.name }}</span>
    <tedi-separator axis="vertical" variant="dot-only" dotSize="extra-small" color="secondary" />
    <span tedi-text color="tertiary">{{ item.code }}</span>
  </ng-template>

  <ng-template tediSearchFooter>
    <tedi-search-footer-actions>
      <button tedi-button variant="secondary">Isik teadmata</button>
      <button tedi-button variant="secondary">Puudub Eesti isikukood</button>
    </tedi-search-footer-actions>
    <p tedi-text color="tertiary" [modifiers]="['small', 'center']">
      Rahvastikuregistri andmete päringuks sisesta isikukood täismahus
    </p>
  </ng-template>
</tedi-search>

// There is no searchFn input — Search never filters, so matching is your own
// computed. Widen the predicate to search as many fields as you need.
readonly value = signal("");

readonly suggestions = computed(() => {
  const query = this.value().trim().toLowerCase();

  return this.people.filter(
    (person) =>
      person.name.toLowerCase().includes(query) ||
      person.code.includes(query),
  );
});`,
      },
    },
  },
};

/**
 * With `hideOnScroll`, scrolling the page or any scrollable ancestor closes the
 * panel; scrolling the suggestion list itself keeps it open. Open the list here on
 * the docs page, then scroll it.
 */
export const AutocompleteHideOnScroll: Story = {
  name: "Autocomplete: hide on scroll",
  render: () => {
    const value = signal("");
    const suggestions = computed(() => matchPeople(value()));

    return {
      props: { value, suggestions },
      template: `
        <tedi-search
          inputId="search-hide-on-scroll"
          label="Otsi"
          bindDescription="description"
          placeholder="Hakka nime trükkima…"
          [hideOnScroll]="true"
          [value]="value()"
          [suggestions]="suggestions()"
          (valueChange)="value.set($event)"
        />
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<tedi-search
  inputId="search"
  label="Otsi"
  bindDescription="description"
  [hideOnScroll]="true"
  [value]="value()"
  [suggestions]="suggestions()"
  (valueChange)="value.set($event)"
/>`,
      },
    },
  },
};

export const WithReactiveForms: Story = {
  render: () => {
    const control = new FormControl("", {
      nonNullable: true,
      validators: [Validators.required],
    });

    return {
      props: { control },
      template: `
        <tedi-row [cols]="1" [gap]="3">
          <tedi-col>
            <tedi-search inputId="search-reactive" label="Otsing" [formControl]="control" />
          </tedi-col>
          <tedi-col>
            <tedi-alert type="info" [showClose]="false">
              <pre tedi-text modifiers="small">{{ { value: control.value, touched: control.touched, dirty: control.dirty } | json }}</pre>
            </tedi-alert>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          "Search implements `ControlValueAccessor`, so it slots into reactive forms like any control. The block below echoes the live control state.",
      },
    },
  },
};

/**
 * Always prefer a native `<label>` element for form controls.
 * If the label must not be visible in the UI, hide it with `hideLabel` rather than
 * removing it. This preserves correct semantics and provides the most reliable
 * experience for screen reader users.
 * `ariaLabel` names the search landmark, not the field. Set it only when the page has more than one search.
 */
export const AccessibilityNoVisibleLabel: Story = {
  name: "Accessibility: no visible label",
  render: () => ({
    template: `
      <tedi-search
        inputId="search-accessible"
        label="Otsi tooteid või teenuseid"
        [hideLabel]="true"
        placeholder="Otsi tooteid või teenuseid..."
      />
    `,
  }),
};
