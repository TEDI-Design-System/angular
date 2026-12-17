import { DestroyRef, Directive, ElementRef, inject } from "@angular/core";
import {
  argsToTemplate,
  componentWrapperDecorator,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";

import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { TextComponent } from "../../base/text/text.component";
import { StatusBadgeComponent } from "../../tags/status-badge/status-badge.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { ShowAtDirective } from "../../../directives/show-at/show-at.directive";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { HeaderActionsComponent } from "../header/header-actions/header-actions.component";
import { HeaderLanguageComponent } from "../header/header-language/header-language.component";
import { HeaderLogoDarkDirective } from "../header/header-logo/header-logo-dark.directive";
import { HeaderLogoComponent } from "../header/header-logo/header-logo.component";
import { HeaderProfileComponent } from "../header/header-profile/header-profile.component";
import { HeaderRoleComponent } from "../header/header-role/header-role.component";
import { HeaderComponent } from "../header/header.component";
import { SideNavToggleComponent } from "../sidenav/sidenav-toggle/sidenav-toggle.component";
import {
  TopNavComponent,
  TopNavGroupComponent,
  TopNavItemComponent,
  TopNavItemEndDirective,
  TopNavItemStartDirective,
  TopNavSeparatorComponent,
  TopNavSubitemComponent,
} from "./index";

/**
 * Story-only: keeps the navs on one page apart. Each gets its own `SideNavService`, so they don't
 * share one mobile menu, and a press inside one doesn't reach the others, which would take it for a
 * press outside and close their submenu. A page normally has one nav and uses the root service.
 */
@Directive({
  selector: "[storyTopNavScope]",
  standalone: true,
  providers: [SideNavService],
  host: { "(mousedown)": "$event.stopPropagation()" },
})
class TopNavStoryScopeDirective {}

/**
 * Story-only: an example that shows a submenu without its bar. A press elsewhere on the page
 * closes the submenu, and the hidden bar leaves no way to open it again, so this presses the
 * item's own button whenever it finds the submenu closed.
 */
@Directive({
  selector: "[storyTopNavPanel]",
  standalone: true,
})
class TopNavStoryPanelDirective {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = new MutationObserver(() =>
      host
        .querySelector<HTMLElement>(
          '.tedi-top-nav__link[aria-expanded="false"]',
        )
        ?.click(),
    );

    observer.observe(host, { childList: true, subtree: true });
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}

type Group = { title?: string; icon?: string; links: string[] };

const marriage: Group = {
  title: "Abielu",
  links: ["Abiellumine", "Abielu lahutamine", "Kooselu registreerimine"],
};

const familyGroups: Group[] = [
  marriage,
  {
    title: "Dokumendid",
    links: [
      "Perekonnasündmuse tõend ja abieluvõimetõend",
      "Rahvastikuregistri väljavõte",
      "Teatis ja perekonnaseisundi kinnitatud koopia",
    ],
  },
  {
    title: "Lapse saamine",
    links: [
      "Lapsendamine",
      "Raseduse planeerimine",
      "Viljatus ja kunstlik viljastamine",
    ],
  },
  {
    title: "Sünnitus",
    links: [
      "Ennetähtaegse lapse sünd ja toetused",
      "Erivajadusega lapse sünd",
      "Kodusünnitus",
      "Lapsest loobumine",
      "Rasedus, rasedusega arvele võtmine ja sünnitus",
    ],
  },
  {
    title: "Abi",
    links: [
      "Kohaliku omavalitsuse sotsiaalabi",
      "Kohaliku omavalitsuse sünnitoetus",
      "Lasteaiakoht ja selle taotlemine",
    ],
  },
  {
    title: "Vanemas eas toimetulek",
    links: ["Eakate toimetulek ja hoolekanne", "Tervishoid vanemas eas"],
  },
  {
    title: "Elulised muutused",
    links: [
      "Nime muutmine",
      "Soo muutmine",
      "Surma registreerimine ja matused",
      "Lemmikloom",
    ],
  },
];

const documents: Group = {
  title: "Dokumendid",
  links: [
    "Lastega perede nõustamine",
    "Lapsendamine",
    "Terviseprobleemiga laps",
  ],
};

const groups = (list: Group[], selected?: string) =>
  list
    .map(
      ({ title, icon, links }) => `
        <tedi-top-nav-group${title ? ` title="${title}"` : ""}${icon ? ` icon="${icon}"` : ""}>
          ${links
            .map(
              (link) =>
                `<tedi-top-nav-subitem href="#"${link === selected ? " selected" : ""}>${link}</tedi-top-nav-subitem>`,
            )
            .join("\n          ")}
        </tedi-top-nav-group>`,
    )
    .join("");

/** The bar of the examples; `submenu` turns "Perekond" into an open submenu item. */
const familyItems = (submenu?: string) => `
  <tedi-top-nav-item href="#">Avaleht</tedi-top-nav-item>
  ${
    submenu
      ? `<tedi-top-nav-item selected>Perekond${submenu}</tedi-top-nav-item>`
      : `<tedi-top-nav-item href="#" selected>Perekond</tedi-top-nav-item>`
  }
  <tedi-top-nav-item href="#">Hüvitised ja toetused</tedi-top-nav-item>
  <tedi-top-nav-item href="#">Töö ja töösuhted</tedi-top-nav-item>
  <tedi-top-nav-item href="#">Liiklus ja sõidukid</tedi-top-nav-item>
  <tedi-top-nav-item href="#">Minu andmed</tedi-top-nav-item>
`;

/** The navigation with the toggle of its mobile menu. */
const page = (nav: string) => `
  <button tedi-sidenav-toggle></button>
  ${nav}
`;

/** A navigation that stays a bar at any width and is as wide as its items. */
const bar = (ariaLabel: string, items: string, inputs = "") => `
  <div storyTopNavScope class="story-top-nav-bar">
    <tedi-top-nav ariaLabel="${ariaLabel}" mobileBreakpoint="xs" maxWidth="none" ${inputs}>
      ${items}
    </tedi-top-nav>
  </div>
`;

const tableStyles = `
  .story-top-nav-bar {
    display: inline-flex;
  }

  .story-top-nav-items {
    display: flex;
    gap: var(--layout-grid-gutters-16);
    align-items: flex-start;
  }

  .story-top-nav-table {
    display: grid;
    grid-template-columns: minmax(8rem, 200px) minmax(max-content, 1fr);
    overflow-x: auto;
    background: var(--general-surface-primary);
    border: var(--tedi-borders-01) solid var(--general-border-primary);
    border-radius: var(--card-radius-rounded);
  }

  .story-top-nav-table__head,
  .story-top-nav-table__cell {
    display: flex;
    align-items: center;
    padding: var(--layout-grid-gutters-08) var(--layout-grid-gutters-16);
    border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
  }

  .story-top-nav-table__head {
    font-size: var(--body-regular-size);
    color: var(--general-text-secondary);
    border-bottom-width: var(--tedi-borders-02);
  }

  .story-top-nav-table__cell {
    padding-block: var(--layout-grid-gutters-16);
  }

  .story-top-nav-table__cell:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  /* The component column takes the rest of the width, for a navigation that fills it. */
  .story-top-nav-table--fill {
    grid-template-columns: minmax(8rem, 200px) minmax(0, 1fr);
  }

  .story-top-nav-table--fill .story-top-nav-table__cell {
    align-items: flex-start;
  }

  .story-top-nav-fill {
    flex: 1;
    min-width: 0;
  }

  /* A content-width submenu opens over the page, so its row grows to hold it while it is open. */
  .story-top-nav-fill:has(.tedi-top-nav__submenu--inline) {
    min-height: 15rem;
  }

  /* Only the submenu of the navigation, as a panel. */
  .story-top-nav-panel ::ng-deep .tedi-top-nav__bar {
    display: none;
  }

  .story-top-nav-panel ::ng-deep .tedi-top-nav__submenu {
    overflow: hidden;
    border-radius: var(--card-radius-rounded);
  }

  .story-top-nav-panel ::ng-deep .tedi-top-nav__submenu-inner {
    padding: var(--layout-grid-gutters-16);
  }

  /* Narrow screens: the label above its example. */
  @media (width < 576px) {
    .story-top-nav-table,
    .story-top-nav-table--fill {
      grid-template-columns: minmax(0, 1fr);
    }

    .story-top-nav-table__head {
      display: none;
    }

    .story-top-nav-table__cell:nth-child(odd) {
      padding-bottom: 0;
      border-bottom: 0;
    }

    .story-top-nav-table__cell {
      padding-inline: var(--layout-grid-gutters-08);
    }

    .story-top-nav-table__cell:nth-child(even) {
      overflow-x: auto;
    }

    .story-top-nav-panel ::ng-deep .tedi-top-nav__submenu-inner {
      padding: var(--layout-grid-gutters-08);
    }

    .story-top-nav-items {
      flex-wrap: wrap;
    }
  }
`;

const table = (
  head: string,
  rows: { label: string; content: string; state?: string }[],
  fill = false,
) => `
  <div class="story-top-nav-table${fill ? " story-top-nav-table--fill" : ""}">
    <div class="story-top-nav-table__head">${head}</div>
    <div class="story-top-nav-table__head">Component</div>
    ${rows
      .map(
        ({ label, content, state }) => `
          <div class="story-top-nav-table__cell">
            <tedi-tag type="secondary">${label}</tedi-tag>
          </div>
          <div class="story-top-nav-table__cell"${state ? ` data-state="${state}"` : ""}>
            ${content}
          </div>`,
      )
      .join("")}
  </div>
`;

type ShowcaseRow = {
  label: string;
  ariaLabel: string;
  items: string;
  inputs?: string;
};

/** Indents a snippet built from template strings: one tag per line, two spaces a level. */
const formatHtml = (html: string) => {
  let depth = 0;

  return html
    .replace(/>\s*</g, ">\n<")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const closes = (line.match(/<\/[^>]+>/g) ?? []).length;
      const opens = (line.match(/<[a-z][^>]*>/gi) ?? []).filter(
        (tag) => !tag.endsWith("/>"),
      ).length;
      const closesFirst = line.startsWith("</");

      if (closesFirst) {
        depth -= 1;
      }

      const indented = "  ".repeat(Math.max(depth, 0)) + line;

      depth += opens - (closesFirst ? closes - 1 : closes);

      return indented;
    })
    .join("\n");
};

/** What a consumer writes for a showcase story: each row's navigation, without the table. */
const showcaseSource = (rows: Omit<ShowcaseRow, "ariaLabel">[]) =>
  rows
    .map(
      ({ label, items, inputs }) =>
        `<!-- ${label} -->\n${formatHtml(
          `<tedi-top-nav ariaLabel="Peamenüü"${inputs ? ` ${inputs}` : ""}>${items}</tedi-top-nav>`,
        )}`,
    )
    .join("\n\n");

const showcaseParameters = (rows: Omit<ShowcaseRow, "ariaLabel">[]) => ({
  layout: "padded",
  controls: { disable: true },
  docs: {
    source: { language: "html", code: showcaseSource(rows) },
  },
});

type TopNavStoryArgs = TopNavComponent & {
  itemSelected: boolean;
  itemIconLeft: string;
  itemIconRight: string;
  itemHref: string;
  itemRoute: string;
  itemTarget: string;
  itemRel: string;
  itemClicked: unknown;
  groupTitle: string;
  groupIcon: string;
  subitemSelected: boolean;
  subitemHref: string;
  subitemRoute: string;
  subitemTarget: string;
  subitemRel: string;
  subitemClicked: unknown;
};

const navInputs: (keyof TopNavComponent)[] = [
  "ariaLabel",
  "mobileBreakpoint",
  "showMobileOverlay",
  "submenuFit",
  "maxWidth",
  "textSize",
  "submenuTextSize",
];

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-Ready-2.115.107?node-id=33421-141352&m=dev" target="_blank">Figma ↗</a><br>
 * <a href="https://www.tedi.ee/1ee8444b7/p/033a20-top-navigation" target="_blank">Zeroheight ↗</a>
 *
 * A `tedi-top-nav` holds `tedi-top-nav-item`s and `tedi-top-nav-separator`s. An item with
 * `tedi-top-nav-group`s of `tedi-top-nav-subitem`s opens them as a submenu; an element marked
 * `tediTopNavItemStart` or `tediTopNavItemEnd` goes before or after its label. Below
 * `mobileBreakpoint` the items move to the mobile menu, which opens from a
 * `button[tedi-sidenav-toggle]`.
 */
const meta: Meta<TopNavStoryArgs> = {
  title: "TEDI-Ready/Layout/TopNav",
  component: TopNavComponent,
  parameters: {
    layout: "fullscreen",
    status: { type: ["breakpointSupport", "mobileViewDifference"] },
    // The scope below is for the stories only, so "Show code" leaves it out.
    docs: { source: { excludeDecorators: true } },
  },
  decorators: [
    componentWrapperDecorator(
      (story) => `<div storyTopNavScope>${story}</div>`,
    ),
    moduleMetadata({
      imports: [
        TopNavComponent,
        TopNavItemComponent,
        TopNavItemStartDirective,
        TopNavItemEndDirective,
        TopNavGroupComponent,
        TopNavSubitemComponent,
        TopNavSeparatorComponent,
        TopNavStoryScopeDirective,
        TopNavStoryPanelDirective,
        SideNavToggleComponent,
        HeaderComponent,
        HeaderLogoComponent,
        HeaderLogoDarkDirective,
        HeaderActionsComponent,
        HeaderRoleComponent,
        HeaderLanguageComponent,
        HeaderProfileComponent,
        SeparatorComponent,
        ShowAtDirective,
        StatusBadgeComponent,
        TagComponent,
        TextComponent,
      ],
    }),
  ],
  argTypes: {
    ariaLabel: {
      description: "Accessible name of the nav landmark.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    mobileBreakpoint: {
      description: "Breakpoint below which the bar becomes the mobile menu.",
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "xxl"],
      table: {
        category: "inputs",
        type: { summary: "Breakpoint" },
        defaultValue: { summary: "md" },
      },
    },
    showMobileOverlay: {
      description: "Dims the page behind the open mobile menu.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    submenuFit: {
      description:
        "Width of the submenu: the whole navigation, or its groups under the open item.",
      control: "radio",
      options: ["full", "content"],
      table: {
        category: "inputs",
        type: { summary: "TopNavSubmenuFit" },
        defaultValue: { summary: "full" },
      },
    },
    maxWidth: {
      description:
        "Max width of the items and the full-width submenu inside the bar.",
      control: "text",
      table: {
        category: "inputs",
        type: {
          summary: "TopNavMaxWidth",
          detail:
            "number | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'none' | string",
        },
        defaultValue: { summary: "xxl" },
      },
    },
    textSize: {
      description:
        "Text size of the items in the bar: 16px or 14px. The mobile menu keeps its own size.",
      control: "radio",
      options: ["default", "small"],
      table: {
        category: "inputs",
        type: { summary: "TopNavTextSize", detail: "'default' | 'small'" },
        defaultValue: { summary: "default" },
      },
    },
    submenuTextSize: {
      description:
        "Text size of the links in the submenu: 16px or 14px. The mobile menu keeps its own size.",
      control: "radio",
      options: ["default", "small"],
      table: {
        category: "inputs",
        type: { summary: "TopNavTextSize", detail: "'default' | 'small'" },
        defaultValue: { summary: "default" },
      },
    },
    itemSelected: {
      name: "selected",
      description:
        "Marks the item as the current page. A selected item with groups starts with its submenu open.",
      control: "boolean",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    itemIconLeft: {
      name: "iconLeft",
      description: "Icon name shown before the label.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemIconRight: {
      name: "iconRight",
      description: "Icon name shown after the label.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemHref: {
      name: "href",
      description:
        "Anchor link (`<a href>`). Ignored when the item has groups.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemRoute: {
      name: "route",
      description:
        "Router link; takes precedence over `href`. Ignored when the item has groups.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemTarget: {
      name: "target",
      description: "Link target, e.g. `_blank`.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemRel: {
      name: "rel",
      description: "Link `rel`; `noopener noreferrer` is added for `_blank`.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-item",
        type: { summary: "string" },
      },
    },
    itemClicked: {
      name: "clicked",
      description: "Emits when the item is clicked.",
      control: false,
      table: {
        category: "top-nav-item",
        type: { summary: "OutputEmitterRef<MouseEvent>" },
      },
    },
    groupTitle: {
      name: "title",
      description: "Title above the group's subitems.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-group",
        type: { summary: "string" },
      },
    },
    groupIcon: {
      name: "icon",
      description: "Icon name shown before the title.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-group",
        type: { summary: "string" },
      },
    },
    subitemSelected: {
      name: "selected",
      description: "Marks the subitem as the current page.",
      control: "boolean",
      table: {
        category: "inputs",
        subcategory: "top-nav-subitem",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    subitemHref: {
      name: "href",
      description: "Anchor link (`<a href>`).",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-subitem",
        type: { summary: "string" },
      },
    },
    subitemRoute: {
      name: "route",
      description: "Router link; takes precedence over `href`.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-subitem",
        type: { summary: "string" },
      },
    },
    subitemTarget: {
      name: "target",
      description: "Link target, e.g. `_blank`.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-subitem",
        type: { summary: "string" },
      },
    },
    subitemRel: {
      name: "rel",
      description: "Link `rel`; `noopener noreferrer` is added for `_blank`.",
      control: "text",
      table: {
        category: "inputs",
        subcategory: "top-nav-subitem",
        type: { summary: "string" },
      },
    },
    subitemClicked: {
      name: "clicked",
      description: "Emits when the subitem is clicked.",
      control: false,
      table: {
        category: "top-nav-subitem",
        type: { summary: "OutputEmitterRef<MouseEvent>" },
      },
    },
  },
};

export default meta;

type Story = StoryObj<TopNavStoryArgs>;

export const Default: Story = {
  // Framed on the docs page, so the mobile menu has a page of its own to open in on a narrow screen.
  parameters: { docs: { story: { inline: false, height: "24rem" } } },
  args: {
    ariaLabel: "Peamenüü",
    mobileBreakpoint: "md",
    showMobileOverlay: true,
    submenuFit: "full",
    maxWidth: "xxl",
    textSize: "default",
    submenuTextSize: "default",
    itemSelected: false,
    itemIconLeft: "",
    itemIconRight: "",
    itemHref: "#",
    itemRoute: "",
    itemTarget: "",
    itemRel: "",
    groupTitle: "Abielu",
    groupIcon: "",
    subitemSelected: false,
    subitemHref: "#",
    subitemRoute: "",
    subitemTarget: "",
    subitemRel: "",
  },
  render: (args) => ({
    props: args,
    // The `top-nav-item` controls drive "Avaleht"; the `top-nav-group` and `top-nav-subitem`
    // controls drive the first group of "Perekond" and its first subitem.
    template: page(`
      <tedi-top-nav ${argsToTemplate(args, { include: navInputs })}>
        <tedi-top-nav-item
          [selected]="itemSelected"
          [iconLeft]="itemIconLeft || undefined"
          [iconRight]="itemIconRight || undefined"
          [href]="itemHref || undefined"
          [route]="itemRoute || undefined"
          [target]="itemTarget || undefined"
          [rel]="itemRel || undefined"
        >
          Avaleht
        </tedi-top-nav-item>
        <tedi-top-nav-item>
          Perekond
          <tedi-top-nav-group
            [title]="groupTitle || undefined"
            [icon]="groupIcon || undefined"
          >
            <tedi-top-nav-subitem
              [selected]="subitemSelected"
              [href]="subitemHref || undefined"
              [route]="subitemRoute || undefined"
              [target]="subitemTarget || undefined"
              [rel]="subitemRel || undefined"
            >
              ${marriage.links[0]}
            </tedi-top-nav-subitem>
            ${marriage.links
              .slice(1)
              .map(
                (link) =>
                  `<tedi-top-nav-subitem href="#">${link}</tedi-top-nav-subitem>`,
              )
              .join("")}
          </tedi-top-nav-group>
          ${groups(familyGroups.slice(1))}
        </tedi-top-nav-item>
        <tedi-top-nav-item href="#">Hüvitised ja toetused</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Töö ja töösuhted</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Liiklus ja sõidukid</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Minu andmed</tedi-top-nav-item>
      </tedi-top-nav>
    `),
  }),
};

const propertyRows: ShowcaseRow[] = [
  {
    label: "Show icon left",
    ariaLabel: "Töölaud",
    items: `<tedi-top-nav-item href="#" iconLeft="home">Töölaud</tedi-top-nav-item>`,
  },
  {
    label: "Show icon right",
    ariaLabel: "Haridus",
    items: `<tedi-top-nav-item href="https://www.tedi.ee" target="_blank" iconRight="arrow_outward">Haridus</tedi-top-nav-item>`,
  },
  {
    label: "Has subitems",
    ariaLabel: "Perekond",
    items: `<tedi-top-nav-item>Perekond${groups([marriage])}</tedi-top-nav-item>`,
    inputs: `submenuFit="content"`,
  },
  {
    label: "Show slot start",
    ariaLabel: "Isikuandmed",
    items: `<tedi-top-nav-item href="#">
      <tedi-status-badge tediTopNavItemStart color="success" icon="check" />
      Isikuandmed
    </tedi-top-nav-item>`,
  },
  {
    label: "Show slot end",
    ariaLabel: "Töölaud 2",
    items: `<tedi-top-nav-item href="#">
      Töölaud
      <tedi-tag tediTopNavItemEnd>Uus</tedi-tag>
    </tedi-top-nav-item>`,
  },
];

export const Properties: Story = {
  parameters: showcaseParameters(propertyRows),
  render: () => ({
    styles: [tableStyles],
    template: table(
      "Property",
      propertyRows.map(({ label, ariaLabel, items, inputs }) => ({
        label,
        content: bar(ariaLabel, items, inputs),
      })),
    ),
  }),
};

const TEXT_SIZES = ["Default", "Small"];

const itemTextSizeRows: ShowcaseRow[] = TEXT_SIZES.map((size, index) => ({
  label: size,
  ariaLabel: `Perekond ${index + 1}`,
  // A link with the arrow as its right icon: an item with groups draws the same arrow, but it
  // would open its submenu here.
  items: `<tedi-top-nav-item href="#" iconRight="keyboard_arrow_down">Perekond</tedi-top-nav-item>`,
  inputs: `textSize="${size.toLowerCase()}"`,
}));

export const ItemTextSize: Story = {
  name: "Item text size",
  parameters: showcaseParameters(itemTextSizeRows),
  render: () => ({
    styles: [tableStyles],
    template: table(
      "Text size",
      itemTextSizeRows.map(({ label, ariaLabel, items, inputs }) => ({
        label,
        content: bar(ariaLabel, items, inputs),
      })),
    ),
  }),
};

export const Separator: Story = {
  parameters: {
    controls: { disable: true },
    docs: { story: { inline: false, height: "24rem" } },
  },
  render: () => ({
    template: page(`
      <tedi-top-nav ariaLabel="Peamenüü">
        <tedi-top-nav-item href="#">Töölaud</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Minu taotlused</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Minu dokumendid</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Koolitused</tedi-top-nav-item>
        <tedi-top-nav-separator />
        <tedi-top-nav-item href="#" iconLeft="settings">Seaded</tedi-top-nav-item>
      </tedi-top-nav>
    `),
  }),
};

const submenuRows: ShowcaseRow[] = [
  {
    label: "Full width – 7 groups",
    ariaLabel: "Peamenüü 1",
    items: familyItems(groups(familyGroups, "Kooselu registreerimine")),
    inputs: `submenuFit="full"`,
  },
  {
    label: "Full width – 5 groups",
    ariaLabel: "Peamenüü 2",
    items: familyItems(groups(familyGroups.slice(0, 5), "Abielu lahutamine")),
    inputs: `submenuFit="full"`,
  },
  {
    label: "Content width – 2 groups",
    ariaLabel: "Peamenüü 3",
    items: familyItems(groups([marriage, documents])),
    inputs: `submenuFit="content"`,
  },
  {
    label: "Content width – 1 group, no title",
    ariaLabel: "Peamenüü 4",
    items: familyItems(groups([{ links: marriage.links }])),
    inputs: `submenuFit="content"`,
  },
];

const desktopOnlyStyles = `
  .story-top-nav-desktop-note {
    display: none;
  }

  @media (width < 48rem) {
    .story-top-nav-desktop-note {
      display: block;
    }

    .story-top-nav-desktop-only {
      display: none;
    }
  }
`;

/** Below "md" the items are in the mobile menu, so the desktop examples give way to a note. */
const desktopOnly = (content: string, subject = "submenu") => `
  <p tedi-text color="secondary" class="story-top-nav-desktop-note">
    This story shows the desktop ${subject}. Open it on a screen at least 48rem wide (768px at a 16px base font size).
  </p>
  <div class="story-top-nav-desktop-only">${content}</div>
`;

export const Submenu: Story = {
  parameters: showcaseParameters(submenuRows),
  render: () => ({
    styles: [tableStyles, desktopOnlyStyles],
    template: desktopOnly(
      table(
        "Submenu",
        submenuRows.map(({ label, ariaLabel, items, inputs }) => ({
          label,
          content: `
            <div storyTopNavScope class="story-top-nav-fill">
              <tedi-top-nav ariaLabel="${ariaLabel}" mobileBreakpoint="xs" maxWidth="none" ${inputs}>
                ${items}
              </tedi-top-nav>
            </div>
          `,
        })),
        true,
      ),
    ),
  }),
};

/** Only the submenu of a navigation, as a panel. */
const panel = (nav: string) =>
  `<div storyTopNavPanel class="story-top-nav-panel">${nav}</div>`;

const groupItem = (group: Group) =>
  `<tedi-top-nav-item selected>Perekond${groups([group])}</tedi-top-nav-item>`;

const subitemTextSizeRows: ShowcaseRow[] = TEXT_SIZES.map((size, index) => ({
  label: size,
  ariaLabel: `Abielu ${index + 1}`,
  items: groupItem({ ...marriage, icon: "favorite" }),
  inputs: `submenuTextSize="${size.toLowerCase()}"`,
}));

export const SubitemTextSize: Story = {
  name: "Subitem text size",
  parameters: showcaseParameters(subitemTextSizeRows),
  render: () => ({
    styles: [tableStyles],
    template: table(
      "Text size",
      subitemTextSizeRows.map(({ label, ariaLabel, items, inputs }) => ({
        label,
        content: panel(bar(ariaLabel, items, inputs)),
      })),
    ),
  }),
};

const subgroupRows: ShowcaseRow[] = [
  {
    label: "Has title: false",
    ariaLabel: "Abielu 1",
    items: groupItem({ links: marriage.links }),
  },
  {
    label: "Has title: true",
    ariaLabel: "Abielu 2",
    items: groupItem(marriage),
  },
  {
    label: "Show icon: true",
    ariaLabel: "Abielu 3",
    items: groupItem({ ...marriage, icon: "favorite" }),
  },
];

export const Subgroup: Story = {
  parameters: showcaseParameters(subgroupRows),
  render: () => ({
    styles: [tableStyles],
    template: table(
      "Has title",
      subgroupRows.map(({ label, ariaLabel, items }) => ({
        label,
        content: panel(bar(ariaLabel, items)),
      })),
    ),
  }),
};

const representatives = `[
  { id: '1', icon: 'person', name: 'Mari Maasikas', description: '49504080934' },
  { id: '2', icon: 'supervised_user_circle', name: 'Juulia Sarapuu', description: '62004122984' }
]`;

const pageHeader = () => `
  <header tedi-header>
    <button tedi-sidenav-toggle [showLabel]="true"></button>
    <tedi-header-logo href="#">
      <img src="header-logo.svg" alt="Logo" />
      <img tedi-header-logo-dark src="header-logo-white.svg" alt="Logo" />
    </tedi-header-logo>
    <tedi-header-actions>
      <ng-container *showAt="'lg'">
        <tedi-header-role
          label="Isikukood:"
          description="49504080934"
          [representatives]="${representatives}"
          [currentRepresentative]="${representatives}[0]"
        />
        <tedi-separator axis="vertical" />
      </ng-container>
      <tedi-header-language [languages]="{ et: 'EST', en: 'ENG', ru: 'RUS' }" />
      <tedi-separator axis="vertical" />
      <tedi-header-profile label="Profiil">
        <p tedi-text>Mari Maasikas</p>
      </tedi-header-profile>
    </tedi-header-actions>
  </header>
`;

/** A page header with the mobile menu toggle, above the navigation. */
const usageExample = (ariaLabel: string, items: string, inputs = "") => `
  ${pageHeader()}
  <tedi-top-nav ariaLabel="${ariaLabel}"${inputs ? ` ${inputs}` : ""}>
    ${items}
  </tedi-top-nav>
`;

// The six items of the example need more room than "md" gives them, so its navigation becomes the
// mobile menu below "lg".
const responsivenessExample = () =>
  usageExample("Peamenüü", familyItems(), `mobileBreakpoint="lg"`);

const responsivenessStyles = `
  .story-top-nav-frame-area {
    padding: var(--layout-grid-gutters-16);
  }

  .story-top-nav-frame {
    display: block;
    width: 375px;
    height: 25rem;
    border: var(--tedi-borders-01) solid var(--general-border-primary);
  }

  /* The desktop page needs the width of the row: the label goes above its example sooner than in the other tables. */
  @media (width < 75rem) {
    .story-top-nav-frame-area .story-top-nav-table {
      grid-template-columns: minmax(0, 1fr);
    }

    .story-top-nav-frame-area .story-top-nav-table__head {
      display: none;
    }

    .story-top-nav-frame-area .story-top-nav-table__cell:nth-child(odd) {
      padding-bottom: 0;
      border-bottom: 0;
    }
  }

  /* Below the example's mobile breakpoint: only the mobile page, across the whole screen. */
  @media (width < 62rem) {
    .story-top-nav-frame-area {
      padding: 0;
    }

    .story-top-nav-frame-area .story-top-nav-table {
      display: block;
      border: 0;
      border-radius: 0;
    }

    .story-top-nav-frame-area .story-top-nav-table > :not(:last-child) {
      display: none;
    }

    .story-top-nav-frame-area .story-top-nav-table > :last-child {
      padding: 0;
      overflow: visible;
    }

    .story-top-nav-frame {
      width: 100%;
      height: 100vh;
      border: 0;
    }
  }
`;

/**
 * Below `mobileBreakpoint` the items move to the mobile menu, the same one the side navigation
 * uses. The mobile row shows the page in a 375px wide frame; on a small screen the story shows
 * only that page.
 */
export const Responsiveness: Story = {
  parameters: {
    controls: { disable: true },
    // axe cannot reach into the frame; the page in it is the "Responsiveness frame" story, which
    // is checked as a story of its own.
    a11y: { config: { rules: [{ id: "frame-tested", enabled: false }] } },
    docs: {
      source: {
        language: "html",
        code: formatHtml(responsivenessExample()),
      },
    },
  },
  render: (_args, { globals }) => ({
    styles: [tableStyles, responsivenessStyles],
    template: `
      <div class="story-top-nav-frame-area">
        ${table(
          "Mode",
          [
            {
              label: "Desktop",
              content: `<div class="story-top-nav-fill">${responsivenessExample()}</div>`,
            },
            {
              label: "Mobile",
              content: `
                <iframe
                  class="story-top-nav-frame"
                  title="Mobile"
                  src="iframe.html?id=tedi-ready-layout-topnav--responsiveness-frame&viewMode=story&globals=theme:${globals["theme"] ?? "default"}"
                ></iframe>
              `,
            },
          ],
          true,
        )}
      </div>
    `,
  }),
};

/** The page `Responsiveness` frames. */
export const ResponsivenessFrame: Story = {
  name: "Responsiveness frame",
  tags: ["!dev", "!autodocs"],
  parameters: { controls: { disable: true } },
  render: () => ({
    template: responsivenessExample(),
  }),
};

const STATES = ["Default", "Hover", "Active", "Selected", "Focus"];

const statesStyles = `
  .story-top-nav-title {
    margin-bottom: var(--layout-grid-gutters-08);
  }

  .story-top-nav-table + .story-top-nav-title {
    margin-top: var(--layout-grid-gutters-24);
  }

  .story-top-nav-table--sizes {
    grid-template-columns: minmax(8rem, 200px) repeat(2, minmax(max-content, 1fr));
  }

  /* Narrow screens: the three columns stay, and the table scrolls sideways. */
  @media (width < 576px) {
    .story-top-nav-table--sizes {
      grid-template-columns: repeat(3, max-content);
    }

    .story-top-nav-table--sizes .story-top-nav-table__head {
      display: flex;
    }

    .story-top-nav-table--sizes .story-top-nav-table__cell:nth-child(odd) {
      padding-bottom: var(--layout-grid-gutters-16);
      border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
    }
  }

  .story-top-nav-table--sizes .story-top-nav-table__cell:nth-last-child(-n + 3) {
    border-bottom: 0;
  }
`;

/** A states table with a column for each text size; `cell` renders a row at one size. */
const sizesTable = (
  rows: { label: string; state?: string; cell: (small: boolean) => string }[],
) => `
  <div class="story-top-nav-table story-top-nav-table--sizes">
    <div class="story-top-nav-table__head">State</div>
    <div class="story-top-nav-table__head">Default text size</div>
    <div class="story-top-nav-table__head">Small text size</div>
    ${rows
      .map(
        ({ label, state, cell }) => `
          <div class="story-top-nav-table__cell">
            <tedi-tag type="secondary">${label}</tedi-tag>
          </div>
          ${[false, true]
            .map(
              (small) => `
                <div class="story-top-nav-table__cell"${state ? ` data-state="${state}"` : ""}>
                  ${cell(small)}
                </div>`,
            )
            .join("")}`,
      )
      .join("")}
  </div>
`;

const statesTitle = (title: string) =>
  `<h3 tedi-text modifiers="h4" class="story-top-nav-title">${title}</h3>`;

export const States: Story = {
  parameters: {
    layout: "padded",
    controls: { disable: true },
    // Hover, active and focus come from the browser; only `selected` is set by the consumer.
    docs: {
      source: {
        language: "html",
        code: showcaseSource([
          {
            label: "Selected item",
            items: `
              <tedi-top-nav-item href="#" selected>Avaleht</tedi-top-nav-item>
              <tedi-top-nav-item href="#" iconLeft="home">Töölaud</tedi-top-nav-item>
              <tedi-top-nav-item iconLeft="home">Perekond${groups([marriage])}</tedi-top-nav-item>
            `,
          },
          {
            label: "Selected subitem",
            items: `<tedi-top-nav-item selected>Perekond${groups([marriage], "Abiellumine")}</tedi-top-nav-item>`,
          },
        ]),
      },
    },
    pseudo: {
      hover: [
        '[data-state="Hover"] .tedi-top-nav__link',
        '[data-state="Hover"] .tedi-top-nav__subitem-link',
      ],
      active: [
        '[data-state="Active"] .tedi-top-nav__link',
        '[data-state="Active"] .tedi-top-nav__subitem-link',
      ],
      focusVisible: [
        '[data-state="Focus"] .tedi-top-nav__link',
        '[data-state="Focus"] .tedi-top-nav__subitem-link',
      ],
    },
  },
  render: () => ({
    styles: [tableStyles, statesStyles],
    template: `
      ${statesTitle("Top navigation item")}
      ${sizesTable(
        STATES.map((state, index) => ({
          label: state,
          state,
          cell: (small) => {
            const selected = state === "Selected" ? " selected" : "";
            // The arrow of an item with a submenu, drawn as the right icon of a link: a real
            // submenu would open in the selected row and close on a press elsewhere.
            const arrow =
              state === "Selected"
                ? "keyboard_arrow_up"
                : "keyboard_arrow_down";
            const name = (item: string) =>
              `${item} ${index * 2 + (small ? 2 : 1)}`;
            const size = small ? `textSize="small"` : "";

            return `
              <div class="story-top-nav-items">
                ${bar(name("Avaleht"), `<tedi-top-nav-item href="#"${selected}>Avaleht</tedi-top-nav-item>`, size)}
                ${bar(name("Töölaud"), `<tedi-top-nav-item href="#" iconLeft="home"${selected}>Töölaud</tedi-top-nav-item>`, size)}
                ${bar(name("Perekond"), `<tedi-top-nav-item href="#" iconLeft="home" iconRight="${arrow}"${selected}>Perekond</tedi-top-nav-item>`, size)}
              </div>
            `;
          },
        })),
      )}
      ${statesTitle("Top navigation subitem")}
      ${sizesTable(
        STATES.map((state, index) => ({
          label: state,
          state,
          cell: (small) =>
            panel(
              bar(
                `Abielu ${index * 2 + (small ? 2 : 1)}`,
                `<tedi-top-nav-item selected>
                  Perekond
                  <tedi-top-nav-group>
                    <tedi-top-nav-subitem href="#"${state === "Selected" ? " selected" : ""}>Abiellumine</tedi-top-nav-subitem>
                  </tedi-top-nav-group>
                </tedi-top-nav-item>`,
                small ? `submenuTextSize="small"` : "",
              ),
            ),
        })),
      )}
      ${statesTitle("Top navigation subgroup")}
      ${sizesTable([
        {
          label: "Default",
          cell: (small) =>
            panel(
              bar(
                `Abielu ${small ? 12 : 11}`,
                groupItem(marriage),
                small ? `submenuTextSize="small"` : "",
              ),
            ),
        },
      ])}
    `,
  }),
};

/**
 * A page with a header above the navigation. Below "md" the header's toggle opens the items as
 * the mobile menu.
 */
const usageStory = (items: string, height = "24rem"): Story => ({
  parameters: {
    controls: { disable: true },
    docs: { story: { inline: false, height } },
  },
  render: () => ({ template: usageExample("Peamenüü", items) }),
});

export const UsageExampleDefault: Story = {
  ...usageStory(familyItems()),
  name: "Usage example: default",
};

export const UsageExampleWithSubmenu: Story = {
  ...usageStory(
    familyItems(groups(familyGroups, "Kooselu registreerimine")),
    "44rem",
  ),
  name: "Usage example: with submenu",
};

export const UsageExampleIconsLeft: Story = {
  ...usageStory(`
      <tedi-top-nav-item href="#" iconLeft="home">Töölaud</tedi-top-nav-item>
      <tedi-top-nav-item href="#" iconLeft="list_alt">Minu taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#" iconLeft="insert_chart">Ülevaade</tedi-top-nav-item>
    `),
  name: "Usage example: icons left",
};

export const UsageExampleIconRight: Story = {
  ...usageStory(`
      <tedi-top-nav-item href="#">Töölaud</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Dokumendid</tedi-top-nav-item>
      <tedi-top-nav-item href="https://www.tedi.ee" target="_blank" iconRight="arrow_outward">Haridus</tedi-top-nav-item>
    `),
  name: "Usage example: icon right",
};

export const UsageExampleSlotEndWithTag: Story = {
  ...usageStory(`
      <tedi-top-nav-item href="#">
        Töölaud
        <tedi-tag tediTopNavItemEnd>Uus</tedi-tag>
      </tedi-top-nav-item>
      <tedi-top-nav-item href="#">Taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Dokumendid</tedi-top-nav-item>
      <tedi-top-nav-item href="https://www.tedi.ee" target="_blank" iconRight="arrow_outward">Haridus</tedi-top-nav-item>
    `),
  name: "Usage example: slot end with tag",
};

export const UsageExampleSlotEndWithTagsAndCounter: Story = {
  ...usageStory(`
      <tedi-top-nav-item href="#">Töölaud</tedi-top-nav-item>
      <tedi-top-nav-item href="#">
        Isikuandmed
        <tedi-status-badge tediTopNavItemEnd color="success" icon="check" text="Kinnitatud" />
      </tedi-top-nav-item>
      <tedi-top-nav-item href="#">Dokumendid</tedi-top-nav-item>
      <tedi-top-nav-item href="#">
        Sõnumid
        <tedi-tag tediTopNavItemEnd>3</tedi-tag>
      </tedi-top-nav-item>
    `),
  name: "Usage example: slot end with tags and counter",
};

const stickyStyles = `
  .story-top-nav-content {
    padding: var(--layout-grid-gutters-16);
  }

  .story-top-nav-sticky {
    position: sticky;
    top: 0;
    z-index: var(--z-index-sticky);
  }
`;

/**
 * Sticking is left to the page, so the navigation can stick together with the header: put them in
 * a `position: sticky` container.
 */
export const Sticky: Story = {
  parameters: {
    controls: { disable: true },
    docs: { story: { inline: false, height: "24rem" } },
  },
  render: () => ({
    props: { rows: Array.from({ length: 80 }, (_, index) => index + 1) },
    styles: [stickyStyles],
    template: `
      <div class="story-top-nav-sticky">
        ${pageHeader()}
        <tedi-top-nav ariaLabel="Peamenüü">
          ${familyItems()}
        </tedi-top-nav>
      </div>
      <div class="story-top-nav-content">
        @for (row of rows; track row) {
          <p tedi-text>Sisu rida {{ row }}</p>
        }
      </div>
    `,
  }),
};
