import { isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import {
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
  viewChild,
} from "@angular/core";
import { Meta, StoryObj, moduleMetadata } from "@storybook/angular";
import {
  VISUAL_TEST_VIEWPORTS,
  visualTest,
  VisualTestStory,
} from "../../../../../.storybook/visual-test-story";

import { IconComponent } from "../../base/icon/icon.component";
import { TextComponent } from "../../base/text/text.component";
import { HideAtDirective } from "../../../directives/hide-at/hide-at.directive";
import { ShowAtDirective } from "../../../directives/show-at/show-at.directive";
import { LinkComponent } from "../link/link.component";
import { TableOfContentsComponent } from "./table-of-contents.component";
import { TableOfContentsCollapsibleComponent } from "./table-of-contents-collapsible/table-of-contents-collapsible.component";
import { TableOfContentsItemComponent } from "./table-of-contents-item/table-of-contents-item.component";
import { TableOfContentsItemSuffixDirective } from "./table-of-contents-item/table-of-contents-item-suffix.directive";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { PopoverComponent } from "../../overlay/popover/popover.component";
import { PopoverTriggerDirective } from "../../overlay/popover/popover-trigger/popover-trigger.directive";
import { PopoverContentComponent } from "../../overlay/popover/popover-content/popover-content.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { ColComponent } from "../../helpers/grid/col/col.component";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor " +
  "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud " +
  "exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const CARD_WRAPPER = "max-width: 390px; padding: 1.5rem;";

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.108.103?m=dev&node-id=8826-63667" target="_blank">Figma ↗</a><br/>
 * <a href="https://www.tedi.ee/1ee8444b7/p/467bb3-table-of-contents" target="_blank">Zeroheight ↗</a>
 *
 * Compose the list from `tedi-table-of-contents-item` elements. Each item's
 * link/label is its default projected content, project optional trailing content
 * with the `[tediTocItemSuffix]` directive to render it right-aligned at the end
 * of the row (see the WithSlot story).
 */

const meta = {
  title: "TEDI-Ready/Components/Navigation/TableOfContents",
  component: TableOfContentsComponent,
  decorators: [
    moduleMetadata({
      imports: [
        TableOfContentsComponent,
        TableOfContentsItemComponent,
        TableOfContentsItemSuffixDirective,
        TableOfContentsCollapsibleComponent,
        LinkComponent,
        IconComponent,
        TextComponent,
        ShowAtDirective,
        HideAtDirective,
        SeparatorComponent,
        TagComponent,
        RowComponent,
        ColComponent,
      ],
    }),
    (story, context) => {
      const rendered = story();
      // `fullscreen` layout avoids Storybook's padded-layout scrollbar at fixed
      // viewports; add the padding back here for the constrained card stories.
      // Full-width stories manage their own layout/padding.
      const wrapper = context.parameters["fullWidth"] ? "" : CARD_WRAPPER;
      return {
        ...rendered,
        template: `<div style="${wrapper}">${rendered.template}</div>`,
      };
    },
  ],
  parameters: {
    layout: "fullscreen",
    chromatic: { disableSnapshot: true },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.108.103?m=dev&node-id=8826-63667",
    },
  },
  argTypes: {
    heading: {
      description:
        "Heading rendered above the list. Defaults to the localised title; pass `null` to render it headless.",
      control: "text",
      table: {
        category: "Table of Contents",
        type: { summary: "string | null" },
        defaultValue: { summary: "table-of-contents.title" },
      },
    },
    headingLevel: {
      description:
        "Semantic level of the heading element. The visual style stays H4; match it to the page's heading outline.",
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
      table: {
        category: "Table of Contents",
        type: { summary: "TableOfContentsHeadingLevel" },
        defaultValue: { summary: "h3" },
      },
    },
    variant: {
      description: "Visual variant of the container.",
      control: "radio",
      options: ["default", "transparent"],
      table: {
        category: "Table of Contents",
        type: {
          summary: "TableOfContentsVariant",
          detail: "default \ntransparent",
        },
        defaultValue: { summary: "default" },
      },
    },
    activeId: {
      description:
        "Id of the currently active item. It gets the accent bar and active colour.",
      control: "text",
      table: {
        category: "Table of Contents",
        type: { summary: "string" },
      },
    },
    scrollActiveIntoView: {
      description:
        "Keep the active item visible inside the TOC's own scroll area: when the list is taller than a bounded/sticky container and `activeId` changes, the TOC scrolls its internal scroll region to reveal it. No-op when the list isn't scrollable.",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    defaultOpen: {
      description:
        "Whether nested items are expanded by default. When `false`, a branch reveals its sub-items only while it is on the active trail.",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    numbered: {
      description:
        "Show auto-generated hierarchical numbers (`1.`, `2.`, `2.1`, …).",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    divided: {
      description:
        "Draw a divider under each item except the last (sub-items included) so the list reads as separated rows.",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    sticky: {
      description:
        "Stick to the viewport while scrolling — on `tedi-table-of-contents` this sticks the card; on `tedi-table-of-contents-collapsible` it pins the bar to the bottom of the viewport. Set `false` to render inline.",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    stickyOffset: {
      description:
        "Distance from the top of the scroll container at which the sticky TOC pins, as a CSS length or expression. Raise it to clear a fixed header, e.g. `calc(var(--layout-header-height) + 1.5rem)`. Drives both `top` and the default `max-height`. Only applies while `sticky` is `true`.",
      control: "text",
      table: {
        category: "Table of Contents",
        type: { summary: "string" },
        defaultValue: { summary: "1.5rem" },
      },
    },
    stickyMaxHeight: {
      description:
        "Overrides the sticky max height. The default keeps the TOC within the viewport (`calc(100dvh - offset - 1.5rem)`); set it when the TOC scrolls inside a fixed-height container rather than the window, e.g. `calc(30rem - 3rem)`. Only applies while `sticky` is `true`.",
      control: "text",
      table: {
        category: "Table of Contents",
        type: { summary: "string" },
      },
    },
    hideOnScroll: {
      description:
        "`tedi-table-of-contents-collapsible` only: hide the bar when the user scrolls down and reveal it when they scroll up. Watches window scroll by default; set `scrollContainer` to watch a scrollable region instead.",
      control: "boolean",
      table: {
        category: "Table of Contents",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    scrollContainer: {
      description:
        "`tedi-table-of-contents-collapsible` only: the element whose scroll drives `hideOnScroll`. Defaults to the window; set it to the scrollable region when the content scrolls inside a container rather than the whole page.",
      control: false,
      table: {
        category: "Table of Contents",
        type: { summary: "HTMLElement" },
      },
    },
    ariaLabel: {
      description:
        "Accessible name for the `nav` landmark. Overrides the default (the heading, or the localised title when headless).",
      control: "text",
      table: {
        category: "Table of Contents",
        type: { summary: "string" },
      },
    },
    itemId: {
      name: "itemId",
      description:
        "Marks the item active (via the parent's `activeId`) and parents nested items.",
      control: false,
      table: {
        category: "Table of Contents Item",
        type: { summary: "string" },
      },
    },
    separator: {
      name: "separator",
      description: "Render a separator below the item.",
      control: "boolean",
      table: {
        category: "Table of Contents Item",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
  },
} as Meta<TableOfContentsComponent>;

export default meta;

type Story = StoryObj<
  TableOfContentsComponent & {
    separator?: boolean;
    hideOnScroll?: boolean;
  }
>;

const items = ({
  icon = false,
  separator = false,
  slot = false,
}: { icon?: boolean; separator?: boolean; slot?: boolean } = {}) => `
  <tedi-table-of-contents-item itemId="intro">
    <a tedi-link href="#intro" [underline]="false">Sissejuhatus</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="methods">
    <a tedi-link href="#methods" [underline]="false">Meetodid</a>
    <tedi-table-of-contents-item itemId="methods-1">
      <a tedi-link href="#methods-1" [underline]="false">Andmete kogumine</a>
    </tedi-table-of-contents-item>
    <tedi-table-of-contents-item itemId="methods-2">
      <a tedi-link href="#methods-2" [underline]="false">Analüüs</a>
    </tedi-table-of-contents-item>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="results">
    <a tedi-link href="#results" [underline]="false">Tulemused</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="discussion" ${separator ? ' [separator]="true"' : ""}>
    <a tedi-link href="#discussion" [underline]="false">Arutelu</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="conclusion">
    <a tedi-link href="#conclusion" [underline]="false">
      ${icon ? '<tedi-icon name="description" [size]="18" /> ' : ""}Kokkuvõte
    </a>
    ${slot ? "<tedi-tag tediTocItemSuffix>43 tulemust</tedi-tag>" : ""}
  </tedi-table-of-contents-item>
`;

const controllableNestedItems = `
  <tedi-table-of-contents-item itemId="intro" [separator]="separator">
    <a tedi-link href="#intro" [underline]="false">Sissejuhatus</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="methods" [separator]="separator">
    <a tedi-link href="#methods" [underline]="false">Meetodid</a>
    <tedi-table-of-contents-item itemId="methods-1" [separator]="separator">
      <a tedi-link href="#methods-1" [underline]="false">Andmete kogumine</a>
    </tedi-table-of-contents-item>
    <tedi-table-of-contents-item itemId="methods-2" [separator]="separator">
      <a tedi-link href="#methods-2" [underline]="false">Analüüs</a>
    </tedi-table-of-contents-item>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="results" [separator]="separator">
    <a tedi-link href="#results" [underline]="false">Tulemused</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="discussion" [separator]="separator">
    <a tedi-link href="#discussion" [underline]="false">Arutelu</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="conclusion" [separator]="separator">
    <a tedi-link href="#conclusion" [underline]="false">Kokkuvõte</a>
  </tedi-table-of-contents-item>
`;

const defaultToc = (args: Story["args"]) => ({
  props: args,
  template: `
      <tedi-table-of-contents
        [heading]="heading"
        [headingLevel]="headingLevel"
        [variant]="variant"
        [activeId]="activeId"
        [defaultOpen]="defaultOpen"
        [numbered]="numbered"
        [sticky]="sticky"
        [divided]="divided"
        [ariaLabel]="ariaLabel"
      >
        ${controllableNestedItems}
      </tedi-table-of-contents>
    `,
});

export const Default: Story = {
  args: {
    heading: "Sisukord",
    headingLevel: "h3",
    variant: "default",
    activeId: "methods",
    defaultOpen: true,
    numbered: false,
    sticky: false,
    separator: false,
    divided: false,
  },
  render: defaultToc,
};

// The story renders a private styleguide matrix, so surface how each state maps
// to the real component as the "Show code" snippet.
const ITEM_STATES_SOURCE = `<!-- Selected: mark the item's id as active. Hover is the link's native state. -->
<tedi-table-of-contents [heading]="null" activeId="selected">
  <tedi-table-of-contents-item itemId="default">
    <a tedi-link href="#default" [underline]="false">Default</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="selected">
    <a tedi-link href="#selected" [underline]="false">Selected</a>
  </tedi-table-of-contents-item>
</tedi-table-of-contents>

<!-- With number: enable numbered. -->
<tedi-table-of-contents [heading]="null" [numbered]="true" activeId="selected">
  <tedi-table-of-contents-item itemId="default">
    <a tedi-link href="#default" [underline]="false">Default</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="selected">
    <a tedi-link href="#selected" [underline]="false">Selected</a>
  </tedi-table-of-contents-item>
</tedi-table-of-contents>

<!-- With icon: compose a leading <tedi-icon> inside the link. -->
<tedi-table-of-contents [heading]="null" activeId="selected">
  <tedi-table-of-contents-item itemId="default">
    <a tedi-link href="#default" [underline]="false">
      <tedi-icon name="mail" [size]="18" />Default
    </a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="selected">
    <a tedi-link href="#selected" [underline]="false">
      <tedi-icon name="mail" [size]="18" />Selected
    </a>
  </tedi-table-of-contents-item>
</tedi-table-of-contents>

<!-- With separator: add an inset divider under an item via its separator input. -->
<tedi-table-of-contents [heading]="null" activeId="selected">
  <tedi-table-of-contents-item itemId="default" [separator]="true">
    <a tedi-link href="#default" [underline]="false">Default</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="selected" [separator]="true">
    <a tedi-link href="#selected" [underline]="false">Selected</a>
  </tedi-table-of-contents-item>
</tedi-table-of-contents>

<!-- Divided: enable divided for a full-width divider under every row. -->
<tedi-table-of-contents [heading]="null" [divided]="true" activeId="selected">
  <tedi-table-of-contents-item itemId="default">
    <a tedi-link href="#default" [underline]="false">Default</a>
  </tedi-table-of-contents-item>
  <tedi-table-of-contents-item itemId="selected">
    <a tedi-link href="#selected" [underline]="false">Selected</a>
  </tedi-table-of-contents-item>
</tedi-table-of-contents>`;

const ITEM_STATES_PROPS = {
  variants: [
    {
      header: "Default",
      numbered: false,
      icon: false,
      separator: false,
      divided: false,
    },
    {
      header: "With number",
      numbered: true,
      icon: false,
      separator: false,
      divided: false,
    },
    {
      header: "With icon",
      numbered: false,
      icon: true,
      separator: false,
      divided: false,
    },
    {
      header: "With separator",
      numbered: false,
      icon: false,
      separator: true,
      divided: false,
    },
    {
      header: "Divided",
      numbered: false,
      icon: false,
      separator: false,
      divided: true,
    },
  ],
  states: [
    { id: "default", label: "Default", hover: false },
    { id: "hover", label: "Hover", hover: true },
    { id: "selected", label: "Selected", hover: false },
  ],
};

const ITEM_STATES_TEMPLATE = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1.5rem; padding: 1rem;">
        @for (variant of variants; track variant.header) {
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <p tedi-text modifiers="bold">{{ variant.header }}</p>
            <tedi-table-of-contents
              [heading]="null"
              [sticky]="false"
              [numbered]="variant.numbered"
              [divided]="variant.divided"
              activeId="selected"
              [ariaLabel]="variant.header"
            >
              @for (state of states; track state.id) {
                <tedi-table-of-contents-item [itemId]="state.id" [separator]="variant.separator">
                  <a tedi-link href="#" [underline]="false" [class.toc-item-states__hover]="state.hover">
                    @if (variant.icon) {
                      <tedi-icon name="mail" [size]="18" />
                    }
                    {{ state.label }}
                  </a>
                </tedi-table-of-contents-item>
              }
              @if (variant.divided) {
                <!--
                  'divided' drops the divider under the last item (the card supplies
                  that edge in real use). This inert trailing row keeps the Selected
                  state above it non-last, so it shows its real divider like the design.
                -->
                <tedi-table-of-contents-item itemId="filler" aria-hidden="true" />
              }
            </tedi-table-of-contents>
          </div>
        }
      </div>
    `;

export const ItemStates: Story = {
  parameters: {
    fullWidth: true,
    pseudo: { hover: ".toc-item-states__hover" },
    docs: { source: { language: "html", code: ITEM_STATES_SOURCE } },
  },
  render: () => ({
    props: ITEM_STATES_PROPS,
    template: ITEM_STATES_TEMPLATE,
  }),
};

export const Transparent: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" variant="transparent" [sticky]="false" activeId="methods" [ariaLabel]="ariaLabel">
          ${items()}
        </tedi-table-of-contents>
    `,
  }),
};

export const WithSlot: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" [sticky]="false" activeId="methods" [ariaLabel]="ariaLabel">
          ${items({ slot: true })}
        </tedi-table-of-contents>
    `,
  }),
};

export const Numbered: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" [sticky]="false" [numbered]="true" activeId="methods" [ariaLabel]="ariaLabel">
          ${items()}
        </tedi-table-of-contents>
    `,
  }),
};

export const WithIcon: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" [sticky]="false" activeId="methods" [ariaLabel]="ariaLabel">
          ${items({ icon: true })}
        </tedi-table-of-contents>
    `,
  }),
};

export const Headless: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents [heading]="null" [sticky]="false" [numbered]="true" activeId="methods" [ariaLabel]="ariaLabel">
          ${items()}
        </tedi-table-of-contents>
    `,
  }),
};

export const WithSeparator: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" [sticky]="false" activeId="methods" [ariaLabel]="ariaLabel">
          ${items({ icon: true, separator: true })}
        </tedi-table-of-contents>
    `,
  }),
};

/**
 * `divided` draws a divider between items, sub-items included, so the list reads as
 * separated rows.
 */
export const Divided: Story = {
  render: ({ ariaLabel }) => ({
    props: { ariaLabel },
    template: `
        <tedi-table-of-contents heading="Sisukord" [sticky]="false" activeId="methods" [divided]="true" [ariaLabel]="ariaLabel">
          ${items({ icon: true })}
        </tedi-table-of-contents>
    `,
  }),
};

/**
 * The table of contents inside a popover, opened by a button. Use the
 * `transparent` variant so the list doesn't add a second card inside the
 * popover, and set `sticky` to `false` — the popover positions the list. Without
 * the arrow and with `bottom-start` the popover lines up with the button like a
 * dropdown.
 */
export const InPopover: Story = {
  parameters: { visualTest: false },
  render: () => ({
    moduleMetadata: {
      imports: [
        ButtonComponent,
        PopoverComponent,
        PopoverTriggerDirective,
        PopoverContentComponent,
      ],
    },
    template: `
      <tedi-popover
        #popover
        position="bottom-start"
        [withArrow]="false"
        [offset]="4"
      >
        <button tedi-button variant="neutral" tedi-popover-trigger>
          <tedi-icon name="list" />
          {{ popover.isOpen() ? "Sulge sisukord" : "Ava sisukord" }}
        </button>
        <tedi-popover-content [padding]="{ right: 1, bottom: 1, left: 1 }">
          <tedi-table-of-contents
            variant="transparent"
            [sticky]="false"
            activeId="methods"
          >
            ${items()}
          </tedi-table-of-contents>
        </tedi-popover-content>
      </tedi-popover>
    `,
  }),
};

interface DemoSection {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

const CHAPTERS: DemoSection[] = Array.from({ length: 30 }, (_, i) => {
  const chapter: DemoSection = {
    id: `chapter-${i + 1}`,
    label: `Peatükk ${i + 1}`,
  };
  if (i === 2) {
    chapter.children = [
      { id: "chapter-3-1", label: "Peatükk 3.1" },
      { id: "chapter-3-2", label: "Peatükk 3.2" },
    ];
  }
  return chapter;
});

/**
 * Example for the StickyInLayout story: a documentation page with a sticky
 * table-of-contents sidebar. The window scrolls, the sticky TOC stays alongside
 * it and scrolls on its own when taller than the viewport. Below `lg` the
 * sidebar collapses into `tedi-table-of-contents-collapsible`. The component is
 * controlled via `activeId`: an `IntersectionObserver` highlights the section in
 * view (scroll-spy) and clicking an item smooth-scrolls the page to it.
 */
@Component({
  selector: "toc-sticky-demo",
  standalone: true,
  imports: [
    TableOfContentsComponent,
    TableOfContentsItemComponent,
    TableOfContentsCollapsibleComponent,
    LinkComponent,
    TextComponent,
    ShowAtDirective,
    HideAtDirective,
    NgTemplateOutlet,
  ],
  template: `
    <ng-template #articleTpl>
      <h1 tedi-text modifiers="h1">Pealkiri</h1>
      @for (chapter of chapters; track chapter.id) {
        <section [id]="chapter.id" class="scroll-page__section">
          <h2 tedi-text modifiers="h3">{{ chapter.label }}</h2>
          <p tedi-text>{{ lorem }}</p>
          <p tedi-text>{{ lorem }}</p>
        </section>
        @for (child of chapter.children ?? []; track child.id) {
          <section [id]="child.id" class="scroll-page__section">
            <h3 tedi-text modifiers="h4">{{ child.label }}</h3>
            <p tedi-text>{{ lorem }}</p>
          </section>
        }
      }
    </ng-template>

    <!-- Desktop (lg and up): sticky sidebar next to the content. -->
    <div *showAt="'lg'" #page class="scroll-page">
      <div class="scroll-page__grid">
        <article>
          <ng-container [ngTemplateOutlet]="articleTpl" />
        </article>
        <tedi-table-of-contents
          heading="Sisukord"
          [activeId]="activeId()"
          [scrollActiveIntoView]="true"
        >
          @for (chapter of chapters; track chapter.id) {
            <tedi-table-of-contents-item [itemId]="chapter.id">
              <a
                tedi-link
                [href]="'#' + chapter.id"
                [underline]="false"
                (click)="selectSection(chapter.id, $event)"
                >{{ chapter.label }}</a
              >
              @for (child of chapter.children ?? []; track child.id) {
                <tedi-table-of-contents-item [itemId]="child.id">
                  <a
                    tedi-link
                    [href]="'#' + child.id"
                    [underline]="false"
                    (click)="selectSection(child.id, $event)"
                    >{{ child.label }}</a
                  >
                </tedi-table-of-contents-item>
              }
            </tedi-table-of-contents-item>
          }
        </tedi-table-of-contents>
      </div>
    </div>

    <!-- Below lg: the sidebar collapses into a bottom bar + sheet. -->
    <div *hideAt="'lg'" class="mobile-shell">
      <div #page #scroller class="mobile-scroll">
        <article>
          <ng-container [ngTemplateOutlet]="articleTpl" />
        </article>
      </div>
      <tedi-table-of-contents-collapsible
        heading="Sisukord"
        [activeId]="activeId()"
        [sticky]="false"
      >
        @for (chapter of chapters; track chapter.id) {
          <tedi-table-of-contents-item [itemId]="chapter.id">
            <a
              tedi-link
              [href]="'#' + chapter.id"
              [underline]="false"
              (click)="selectSection(chapter.id, $event)"
              >{{ chapter.label }}</a
            >
            @for (child of chapter.children ?? []; track child.id) {
              <tedi-table-of-contents-item [itemId]="child.id">
                <a
                  tedi-link
                  [href]="'#' + child.id"
                  [underline]="false"
                  (click)="selectSection(child.id, $event)"
                  >{{ child.label }}</a
                >
              </tedi-table-of-contents-item>
            }
          </tedi-table-of-contents-item>
        }
      </tedi-table-of-contents-collapsible>
    </div>
  `,
  styles: [
    `
      .scroll-page__grid {
        display: grid;
        grid-template-columns: 1fr 16rem;
        gap: 2rem;
        padding: 2rem;
      }
      .scroll-page article > h1,
      .mobile-scroll article > h1 {
        margin-bottom: 1rem;
      }
      .scroll-page__section {
        margin-bottom: 2rem;
      }
      .scroll-page__section p {
        margin: 0.25rem 0 0;
      }
      /* The content scrolls above the static bar, so the scrollbar ends
         before it. */
      .mobile-shell {
        display: flex;
        flex-direction: column;
        height: 100vh;
      }
      .mobile-scroll {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        padding: 2rem;
      }
    `,
  ],
})
class TocStickyDemoComponent implements OnDestroy {
  readonly chapters = CHAPTERS;
  readonly lorem = LOREM;
  readonly activeId = signal(CHAPTERS[0].id);

  // Resolves to whichever layout is rendered — the desktop grid or the mobile
  // scroll area.
  private readonly page = viewChild<ElementRef<HTMLDivElement>>("page");
  // Mobile scroll area; on desktop the window scrolls, so this is undefined.
  private readonly scroller = viewChild<ElementRef<HTMLDivElement>>("scroller");
  private readonly platformId = inject(PLATFORM_ID);
  private seeking = false;
  private seekTimeout?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;

  constructor() {
    // Re-attach the scroll-spy to the rendered sections whenever the layout
    // swaps between the desktop sidebar and the mobile collapsible.
    effect(() => {
      const page = this.page()?.nativeElement;
      const root = this.scroller()?.nativeElement ?? null;
      this.observer?.disconnect();
      if (page && isPlatformBrowser(this.platformId)) {
        this.observeSections(page, root);
      }
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.seekTimeout);
  }

  // Smooth-scroll the window (desktop) or the scroll area (mobile) to the clicked
  // section; guard the observer during the scroll so the marker doesn't flicker
  // through sections. `scrollTo` rather than `scrollIntoView`, which would also
  // scroll the Storybook docs page around the iframe.
  selectSection(id: string, event: Event): void {
    event.preventDefault();
    const target = this.page()?.nativeElement.querySelector<HTMLElement>(
      `#${id}`,
    );
    if (!target) return;
    this.seeking = true;
    this.activeId.set(id);
    clearTimeout(this.seekTimeout);
    this.seekTimeout = setTimeout(() => (this.seeking = false), 700);
    const root = this.scroller()?.nativeElement;
    const offset = target.getBoundingClientRect().top;
    if (root) {
      root.scrollTo({
        top: root.scrollTop + offset - root.getBoundingClientRect().top,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({ top: window.scrollY + offset, behavior: "smooth" });
    }
  }

  // Scroll-spy: highlight the chapter currently in view within `root` (the
  // viewport when null).
  private observeSections(page: HTMLElement, root: HTMLElement | null): void {
    const ids = this.chapters.flatMap((c) => [
      c.id,
      ...(c.children ?? []).map((child) => child.id),
    ]);
    const visibility = new Map<string, boolean>();

    const pickActive = () => {
      if (this.seeking) return;
      const atBottom = root
        ? root.scrollTop + root.clientHeight >= root.scrollHeight - 2
        : window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      if (atBottom) {
        this.activeId.set(ids[ids.length - 1]);
        return;
      }
      const active = ids.find((id) => visibility.get(id));
      if (active) this.activeId.set(active);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          visibility.set(
            (entry.target as HTMLElement).id,
            entry.isIntersecting,
          ),
        );
        pickActive();
      },
      { root, rootMargin: "0px 0px -55% 0px" },
    );
    this.observer = observer;
    ids.forEach((id) => {
      const el = page.querySelector(`#${id}`);
      if (el) observer.observe(el);
    });
  }
}

// The story renders a private demo component, so surface a representative,
// copy-pasteable page as the "Show code" snippet instead of `<toc-sticky-demo />`.
const STICKY_LAYOUT_SOURCE = `@Component({
  selector: "app-doc-page",
  imports: [
    TableOfContentsComponent,
    TableOfContentsItemComponent,
    LinkComponent,
    TextComponent,
  ],
  template: \`
    <!-- The page scrolls, the TOC sticks and (when the list is taller than the
         viewport) scrolls on its own. -->
    <div #page class="doc-page">
      <article>
        @for (chapter of chapters; track chapter.id) {
          <section [id]="chapter.id">
            <h2 tedi-text modifiers="h3">{{ chapter.label }}</h2>
            <p tedi-text>…</p>
          </section>
        }
      </article>
      <tedi-table-of-contents heading="Sisukord" [activeId]="activeId()">
        @for (chapter of chapters; track chapter.id) {
          <tedi-table-of-contents-item [itemId]="chapter.id">
            <a tedi-link [href]="'#' + chapter.id" [underline]="false"
               (click)="selectSection(chapter.id, $event)">{{ chapter.label }}</a>
          </tedi-table-of-contents-item>
        }
      </tedi-table-of-contents>
    </div>
  \`,
  styles: \`
    .doc-page {
      display: grid;
      grid-template-columns: 1fr 16rem;
      gap: 2rem;
    }
  \`,
})
export class DocPageComponent implements OnDestroy {
  readonly chapters = [
    { id: "intro", label: "Sissejuhatus" },
    { id: "methods", label: "Meetodid" },
    // …
  ];
  readonly activeId = signal(this.chapters[0].id);

  private readonly page = viewChild.required<ElementRef<HTMLDivElement>>("page");
  private observer?: IntersectionObserver;
  private seeking = false;
  private seekTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => this.trackActiveSection());
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.seekTimeout);
  }

  // Smooth-scroll the page to the clicked section; guard the observer during the
  // scroll so the active marker doesn't flicker through the sections it passes.
  selectSection(id: string, event: Event): void {
    event.preventDefault();
    const target = this.page().nativeElement.querySelector<HTMLElement>("#" + id);
    if (!target) return;
    this.seeking = true;
    this.activeId.set(id);
    clearTimeout(this.seekTimeout);
    this.seekTimeout = setTimeout(() => (this.seeking = false), 700);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Scroll-spy: highlight the section currently in view.
  private trackActiveSection(): void {
    const page = this.page().nativeElement;
    const observer = new IntersectionObserver(
      (entries) => {
        if (this.seeking) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) this.activeId.set((visible.target as HTMLElement).id);
      },
      { rootMargin: "0px 0px -55% 0px" },
    );
    this.observer = observer;
    this.chapters.forEach((chapter) => {
      const el = page.querySelector("#" + chapter.id);
      if (el) observer.observe(el);
    });
  }
}`;

/**
 * A documentation page with a sticky table-of-contents sidebar. The page scrolls,
 * and the sticky TOC stays alongside it, scrolling on its own when it is taller
 * than the viewport. The component is controlled via `activeId`, so the consumer
 * owns scroll behavior: this demo wires an `IntersectionObserver` to highlight the
 * section in view (scroll-spy) and smooth-scrolls the page to a section when its
 * item is clicked.
 *
 * Tune the gap the sticky sidebar leaves above the viewport bottom with the
 * `--tedi-table-of-contents-sticky-bottom` CSS custom property (default `1.5rem`).
 * When the TOC scrolls inside a fixed-height container rather than the window,
 * set `stickyMaxHeight` to that container's height minus the top offset and
 * bottom gap, e.g. `calc(30rem - 3rem)` for a 30rem container.
 */
export const StickyInLayout: Story = {
  parameters: {
    layout: "fullscreen",
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
    fullWidth: true,
    docs: {
      // Own iframe, so the window scrolls and the default 100dvh max height applies.
      story: { inline: false, height: "30rem" },
      source: { language: "typescript", code: STICKY_LAYOUT_SOURCE },
    },
    a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } },
  },
  render: () => ({
    moduleMetadata: { imports: [TocStickyDemoComponent] },
    template: `<toc-sticky-demo />`,
  }),
};

/**
 * Responsive page usage. On desktop (`lg` and up) the table of contents is a
 * sticky sidebar card next to the content; below `lg` it collapses into
 * `tedi-table-of-contents-collapsible` — a bottom bar that opens the list in a
 * bottom-sheet overlay. Resize the canvas to switch between the two.
 *
 * `tedi-table-of-contents-collapsible` shares the list-level inputs with the root
 * component — `heading`, `activeId`, `defaultOpen`, `numbered`, `divided`,
 * `sticky` and `ariaLabel` — so the controls above apply here too. It leaves out
 * the desktop-card-only inputs (`variant`, `headingLevel`, `stickyOffset`,
 * `stickyMaxHeight`) and adds `hideOnScroll` + `scrollContainer` (see the
 * "Collapsible: hide on scroll" story).
 */
export const Collapsible: Story = {
  parameters: {
    layout: "fullscreen",
    fullWidth: true,
    controls: { exclude: ["variant", "itemId", "headingLevel"] },
  },
  args: {
    heading: "Sisukord",
    activeId: "methods",
    numbered: false,
    divided: false,
    sticky: false,
    hideOnScroll: false,
    separator: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div *showAt="'lg'" style="background: var(--general-surface-primary); padding: 2rem;">
        <h2 tedi-text modifiers="h1">Tervisedeklaratsioon</h2>
        <p tedi-text color="secondary" style="margin: 0.5rem 0 0;">
          Tervisedeklaratsioon koosneb 22 kohustuslikust küsimusest. Alusta või
          jätka selle koostamisega allpool.
        </p>
        <div style="display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 1.5rem; align-items: start; margin-top: 1.5rem;">
          <div style="min-height: 35rem; background: var(--general-surface-primary); border: 1px solid var(--general-border-primary); border-radius: var(--card-radius-rounded);"></div>
          <tedi-table-of-contents
            [heading]="heading"
            [sticky]="false"
            [activeId]="activeId"
            [numbered]="numbered"
            [divided]="divided"
            [ariaLabel]="ariaLabel"
          >
            ${controllableNestedItems}
          </tedi-table-of-contents>
        </div>
      </div>

      <div *hideAt="'lg'" style="display: flex; flex-direction: column; min-height: 100vh; background: var(--general-surface-tertiary); gap: 3px;">
        <div style="display: flex; flex-direction: column; flex: 1 1 auto; padding: var(--layout-page-spacing-top) var(--layout-page-spacing-x) 0 var(--layout-page-spacing-x);">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a tedi-link href="#" [underline]="false">
              <tedi-icon name="arrow_back" [size]="18" />Tervisetõendid ja -\u2060deklaratsioonid
            </a>

            <div>
              <h2 tedi-text modifiers="h1">Tervisedeklaratsioon</h2>
              <p tedi-text color="secondary">
                Tervisedeklaratsioon koosneb 22 kohustuslikust küsimusest. Alusta või
                jätka selle koostamisega allpool.
              </p>
            </div>
          </div>
          <div
            style="flex: 1 1 auto; margin-top: 1rem; background: var(--general-surface-primary); border: 1px solid var(--general-border-primary); border-radius: var(--card-radius-rounded);"
          ></div>
        </div>
        <tedi-table-of-contents-collapsible
          [heading]="heading"
          [activeId]="activeId"
          [numbered]="numbered"
          [divided]="divided"
          [sticky]="sticky"
          [hideOnScroll]="hideOnScroll"
          [ariaLabel]="ariaLabel"
        >
          ${controllableNestedItems}
        </tedi-table-of-contents-collapsible>
      </div>
    `,
  }),
};

/**
 * `hideOnScroll` on `tedi-table-of-contents-collapsible`: the bar floats over the
 * bottom of the content and slides away as the reader scrolls down, returning on
 * scroll up. The collapsible is intended for narrow layouts, so this demo only
 * renders it below `lg`. Resize the canvas below `lg` to try it.
 */
export const CollapsibleHideOnScroll: Story = {
  name: "Collapsible: hide on scroll",
  parameters: {
    layout: "fullscreen",
    chromatic: { disableSnapshot: false, viewports: [375] },
    fullWidth: true,
    controls: { exclude: ["variant", "itemId", "headingLevel"] },
  },
  render: () => ({
    props: { separator: false },
    template: `
      <div *showAt="'lg'" style="background: var(--general-surface-primary); padding: 2rem;">
        <h2 tedi-text modifiers="h1">Tervisedeklaratsioon</h2>
        <p tedi-text color="secondary" style="margin: 0.5rem 0 0;">
          Tervisedeklaratsioon koosneb 22 kohustuslikust küsimusest. Alusta või
          jätka selle koostamisega allpool.
        </p>
        <div style="display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 1.5rem; align-items: start; margin-top: 1.5rem;">
          <div style="min-height: 35rem; background: var(--general-surface-primary); border: 1px solid var(--general-border-primary); border-radius: var(--card-radius-rounded);"></div>
          <tedi-table-of-contents heading="Sisukord" [sticky]="false" activeId="methods">
            ${controllableNestedItems}
          </tedi-table-of-contents>
        </div>
      </div>

      <div *hideAt="'lg'" style="position: relative; height: 100dvh; overflow: hidden; transform: translateZ(0); background: var(--general-surface-tertiary);">
        <div #scroll style="height: 100%; overflow-y: auto; padding: var(--layout-page-spacing-top) var(--layout-page-spacing-x) 5rem;">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a tedi-link href="#" [underline]="false">
              <tedi-icon name="arrow_back" [size]="18" />Tervisetõendid ja -\u2060deklaratsioonid
            </a>
            <div>
              <h2 tedi-text modifiers="h1">Tervisedeklaratsioon</h2>
              <p tedi-text color="secondary">
                Tervisedeklaratsioon koosneb 22 kohustuslikust küsimusest. Alusta või
                jätka selle koostamisega allpool.
              </p>
            </div>
          </div>
          <div style="min-height: 70rem; margin-top: 1rem; background: var(--general-surface-primary); border: 1px solid var(--general-border-primary); border-radius: var(--card-radius-rounded);"></div>
        </div>
        <tedi-table-of-contents-collapsible
          heading="Sisukord"
          activeId="methods"
          [hideOnScroll]="true"
          [scrollContainer]="scroll"
        >
          ${controllableNestedItems}
        </tedi-table-of-contents-collapsible>
      </div>
    `,
  }),
};

/** The meta decorator's card width, which `visualTest` doesn't apply. */
const card = (story: Story): VisualTestStory => ({
  args: story.args,
  render: (args: never, context: never) => {
    const { props, template } = story.render!(args, context);
    return {
      props,
      template: `<div style="${CARD_WRAPPER}">${template}</div>`,
    };
  },
});

/** Chromatic snapshot for TableOfContents: add every new visual variant here too. */
export const VisualTest: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    fullWidth: true,
    chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS },
    pseudo: { hover: ".toc-item-states__hover" },
  },
  render: () =>
    visualTest([
      {
        label: "Default",
        story: card(Default),
        args: { ariaLabel: "Sisukord (vaikimisi)" },
      },
      { label: "Item states", story: ItemStates },
      {
        label: "Transparent",
        story: card(Transparent),
        args: { ariaLabel: "Sisukord (läbipaistev)" },
      },
      {
        label: "With slot",
        story: card(WithSlot),
        args: { ariaLabel: "Sisukord (lisasisuga)" },
      },
      {
        label: "Numbered",
        story: card(Numbered),
        args: { ariaLabel: "Sisukord (nummerdatud)" },
      },
      {
        label: "With icon",
        story: card(WithIcon),
        args: { ariaLabel: "Sisukord (ikooniga)" },
      },
      {
        label: "Headless",
        story: card(Headless),
        args: { ariaLabel: "Sisukord (pealkirjata)" },
      },
      {
        label: "With separator",
        story: card(WithSeparator),
        args: { ariaLabel: "Sisukord (eraldajaga)" },
      },
      {
        label: "Divided",
        story: card(Divided),
        args: { ariaLabel: "Sisukord (ridadeks jaotatud)" },
      },
      {
        label: "Collapsible",
        story: Collapsible,
        args: { ariaLabel: "Sisukord (ahendatav)" },
      },
    ]),
};
