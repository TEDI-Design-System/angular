import { DestroyRef, Directive, ElementRef, inject } from "@angular/core";
import {
  argsToTemplate,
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
 * Story-only: keeps the submenu of an example open, as a press outside the nav would close it. The
 * nav takes every press for one inside it; its item and Escape still close the submenu.
 */
@Directive({
  selector: "[storyTopNavKeepOpen]",
  standalone: true,
})
class TopNavStoryKeepOpenDirective {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const keepOpen = (event: MouseEvent) => {
      const nav = host.querySelector("tedi-top-nav");
      const path = event.composedPath();

      if (nav) {
        event.composedPath = () => [...path, nav];
      }
    };

    document.addEventListener("mousedown", keepOpen, true);
    inject(DestroyRef).onDestroy(() =>
      document.removeEventListener("mousedown", keepOpen, true),
    );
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
  <div storyTopNavScope>
    <button tedi-sidenav-toggle></button>
    ${nav}
  </div>
`;

/** A navigation that stays a bar at any width, is as wide as its items and keeps its submenu open. */
const bar = (ariaLabel: string, items: string, inputs = "") => `
  <div storyTopNavScope storyTopNavKeepOpen class="story-top-nav-bar">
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

type TopNavStoryArgs = TopNavComponent & {
  itemSelected: boolean;
  itemIcon: string;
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
  },
  decorators: [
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
        TopNavStoryKeepOpenDirective,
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
    itemIcon: {
      name: "icon",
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
  args: {
    ariaLabel: "Peamenüü",
    mobileBreakpoint: "md",
    showMobileOverlay: true,
    submenuFit: "full",
    maxWidth: "xxl",
    itemSelected: false,
    itemIcon: "",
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
          [icon]="itemIcon || undefined"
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

export const Properties: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => ({
    styles: [tableStyles],
    template: table("Property", [
      {
        label: "Show icon left",
        content: bar(
          "Töölaud",
          `<tedi-top-nav-item href="#" icon="home">Töölaud</tedi-top-nav-item>`,
        ),
      },
      {
        label: "Show icon right",
        content: bar(
          "Haridus",
          `<tedi-top-nav-item href="#" iconRight="arrow_outward">Haridus</tedi-top-nav-item>`,
        ),
      },
      {
        label: "Has subitems",
        content: bar(
          "Perekond",
          `<tedi-top-nav-item>Perekond${groups([marriage])}</tedi-top-nav-item>`,
          `submenuFit="content"`,
        ),
      },
      {
        label: "Show slot start",
        content: bar(
          "Isikuandmed",
          `<tedi-top-nav-item href="#">
            <tedi-status-badge tediTopNavItemStart color="success" icon="check" />
            Isikuandmed
          </tedi-top-nav-item>`,
        ),
      },
      {
        label: "Show slot end",
        content: bar(
          "Töölaud 2",
          `<tedi-top-nav-item href="#">
            Töölaud
            <tedi-tag tediTopNavItemEnd>Uus</tedi-tag>
          </tedi-top-nav-item>`,
        ),
      },
    ]),
  }),
};

export const Separator: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: page(`
      <tedi-top-nav ariaLabel="Peamenüü">
        <tedi-top-nav-item href="#">Töölaud</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Minu taotlused</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Minu dokumendid</tedi-top-nav-item>
        <tedi-top-nav-item href="#">Koolitused</tedi-top-nav-item>
        <tedi-top-nav-separator />
        <tedi-top-nav-item href="#" icon="settings">Seaded</tedi-top-nav-item>
      </tedi-top-nav>
    `),
  }),
};

const submenuRow = (
  label: string,
  ariaLabel: string,
  fit: string,
  submenu: string,
) => ({
  label,
  content: `
    <div storyTopNavScope storyTopNavKeepOpen class="story-top-nav-fill">
      <tedi-top-nav ariaLabel="${ariaLabel}" mobileBreakpoint="xs" maxWidth="none" submenuFit="${fit}">
        ${familyItems(submenu)}
      </tedi-top-nav>
    </div>
  `,
});

const desktopOnlyStyles = `
  .story-top-nav-desktop-note,
  .story-top-nav-mobile-only {
    display: none;
  }

  .story-top-nav-mobile-only,
  .story-top-nav-mobile-example {
    flex-direction: column;
    gap: var(--layout-grid-gutters-08);
    align-items: flex-start;
  }

  .story-top-nav-mobile-only {
    gap: var(--layout-grid-gutters-24);
  }

  .story-top-nav-mobile-example {
    display: flex;
    align-self: stretch;
  }

  .story-top-nav-mobile-nav {
    align-self: stretch;
  }

  /* The mobile menu in place, not over the page. */
  .story-top-nav-mobile-nav ::ng-deep .tedi-sidenav.tedi-sidenav--mobile {
    position: static;
    display: flex;
    width: 100%;
    min-height: auto;
  }

  @media (width < 48rem) {
    .story-top-nav-desktop-note {
      display: block;
    }

    .story-top-nav-mobile-only {
      display: flex;
    }

    .story-top-nav-desktop-only {
      display: none;
    }
  }
`;

/**
 * Below "md" the items are in the mobile menu, so the desktop examples give way to
 * `mobileContent`, or to a note when a story has none.
 */
const desktopOnly = (
  content: string,
  subject = "submenu",
  mobileContent = "",
) => `
  ${
    mobileContent
      ? `<div class="story-top-nav-mobile-only">${mobileContent}</div>`
      : `<p tedi-text color="secondary" class="story-top-nav-desktop-note">
          This story shows the desktop ${subject}. Open it on a screen at least 48rem wide (768px at a 16px base font size).
        </p>`
  }
  <div class="story-top-nav-desktop-only">${content}</div>
`;

export const Submenu: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => ({
    styles: [tableStyles, desktopOnlyStyles],
    template: desktopOnly(
      table(
        "Submenu",
        [
          submenuRow(
            "Full width – 7 groups",
            "Peamenüü 1",
            "full",
            groups(familyGroups, "Kooselu registreerimine"),
          ),
          submenuRow(
            "Full width – 5 groups",
            "Peamenüü 2",
            "full",
            groups(familyGroups.slice(0, 5), "Abielu lahutamine"),
          ),
          submenuRow(
            "Content width – 2 groups",
            "Peamenüü 3",
            "content",
            groups([marriage, documents]),
          ),
          submenuRow(
            "Content width – 1 group, no title",
            "Peamenüü 4",
            "content",
            groups([{ links: marriage.links }]),
          ),
        ],
        true,
      ),
    ),
  }),
};

/** Only the submenu of a navigation, as a panel. */
const panel = (nav: string) => `<div class="story-top-nav-panel">${nav}</div>`;

const openGroup = (ariaLabel: string, group: Group) =>
  panel(
    bar(
      ariaLabel,
      `<tedi-top-nav-item selected>Perekond${groups([group])}</tedi-top-nav-item>`,
    ),
  );

export const ShowIcon: Story = {
  name: "Show icon",
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => ({
    styles: [tableStyles],
    template: openGroup("Abielu", { ...marriage, icon: "favorite" }),
  }),
};

export const HasTitle: Story = {
  name: "Has title",
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => ({
    styles: [tableStyles],
    template: table("Has title", [
      { label: "True", content: openGroup("Abielu 1", marriage) },
      {
        label: "False",
        content: openGroup("Abielu 2", { links: marriage.links }),
      },
    ]),
  }),
};

const representatives = `[
  { id: '1', icon: 'person', name: 'Mari Maasikas', description: '49504080934' },
  { id: '2', icon: 'supervised_user_circle', name: 'Juulia Sarapuu', description: '62004122984' }
]`;

const pageHeader = (profileLabel = "Minu profiil") => `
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
      <tedi-header-profile label="${profileLabel}">
        <p tedi-text>Mari Maasikas</p>
      </tedi-header-profile>
    </tedi-header-actions>
  </header>
`;

/** A page header with the mobile menu toggle, above the navigation. */
const usageExample = (
  ariaLabel: string,
  items: string,
  keepOpen = false,
  profileLabel?: string,
) => `
  <div storyTopNavScope${keepOpen ? " storyTopNavKeepOpen" : ""}>
    ${pageHeader(profileLabel)}
    <tedi-top-nav ariaLabel="${ariaLabel}">
      ${items}
    </tedi-top-nav>
  </div>
`;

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

  /* Below the mobile breakpoint: only the mobile page, across the whole screen. */
  @media (width < 48rem) {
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
              content: `<div class="story-top-nav-fill">${usageExample("Peamenüü", familyItems())}</div>`,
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
    template: usageExample("Peamenüü", familyItems(), false, "Profiil"),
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
`;

const statesTitle = (title: string) =>
  `<h3 tedi-text modifiers="h4" class="story-top-nav-title">${title}</h3>`;

export const States: Story = {
  parameters: {
    layout: "padded",
    controls: { disable: true },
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
      ${table(
        "State",
        STATES.map((state, index) => {
          const selected = state === "Selected" ? " selected" : "";
          const nth = index + 1;

          return {
            label: state,
            state,
            content: `
              <div class="story-top-nav-items">
                ${bar(`Avaleht ${nth}`, `<tedi-top-nav-item href="#"${selected}>Avaleht</tedi-top-nav-item>`)}
                ${bar(`Töölaud ${nth}`, `<tedi-top-nav-item href="#" icon="home"${selected}>Töölaud</tedi-top-nav-item>`)}
                ${bar(`Perekond ${nth}`, `<tedi-top-nav-item icon="home"${selected}>Perekond${groups([marriage])}</tedi-top-nav-item>`)}
              </div>
            `,
          };
        }),
      )}
      ${statesTitle("Top navigation subitem")}
      ${table(
        "State",
        STATES.map((state, index) => ({
          label: state,
          state,
          content: panel(
            bar(
              `Abielu ${index + 1}`,
              `<tedi-top-nav-item selected>
                Perekond
                <tedi-top-nav-group>
                  <tedi-top-nav-subitem href="#"${state === "Selected" ? " selected" : ""}>Abiellumine</tedi-top-nav-subitem>
                </tedi-top-nav-group>
              </tedi-top-nav-item>`,
            ),
          ),
        })),
      )}
      ${statesTitle("Top navigation subgroup")}
      ${table("State", [
        {
          label: "Default",
          content: openGroup("Abielu", {
            ...marriage,
            links: marriage.links.slice(0, 2),
          }),
        },
      ])}
    `,
  }),
};

const usageExampleStyles = `
  .story-top-nav-examples {
    display: flex;
    flex-direction: column;
    gap: var(--layout-grid-gutters-16);
  }

  /* A frame around each example, to set it apart from the page in the dark theme too. */
  .story-top-nav-example {
    padding: var(--layout-grid-gutters-16);
    border: var(--tedi-borders-01) solid var(--general-border-primary);
    border-radius: var(--card-radius-rounded);
  }
`;

const usageExamples: {
  label: string;
  ariaLabel: string;
  items: string;
  keepOpen?: boolean;
}[] = [
  {
    label: "Default",
    ariaLabel: "Peamenüü 1",
    items: familyItems(),
  },
  {
    label: "With submenu",
    ariaLabel: "Peamenüü 2",
    items: familyItems(groups(familyGroups, "Kooselu registreerimine")),
    keepOpen: true,
  },
  {
    label: "Icons left",
    ariaLabel: "Peamenüü 3",
    items: `
      <tedi-top-nav-item href="#" icon="home">Töölaud</tedi-top-nav-item>
      <tedi-top-nav-item href="#" icon="list_alt">Minu taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#" icon="insert_chart">Ülevaade</tedi-top-nav-item>
    `,
  },
  {
    label: "Icon right",
    ariaLabel: "Peamenüü 4",
    items: `
      <tedi-top-nav-item href="#">Töölaud</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Dokumendid</tedi-top-nav-item>
      <tedi-top-nav-item href="#" iconRight="arrow_outward">Haridus</tedi-top-nav-item>
    `,
  },
  {
    label: "Slot end with tag",
    ariaLabel: "Peamenüü 5",
    items: `
      <tedi-top-nav-item href="#">
        Töölaud
        <tedi-tag tediTopNavItemEnd>Uus</tedi-tag>
      </tedi-top-nav-item>
      <tedi-top-nav-item href="#">Taotlused</tedi-top-nav-item>
      <tedi-top-nav-item href="#">Dokumendid</tedi-top-nav-item>
      <tedi-top-nav-item href="#" iconRight="arrow_outward">Haridus</tedi-top-nav-item>
    `,
  },
  {
    label: "Slot end with tags and counter",
    ariaLabel: "Peamenüü 6",
    items: `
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
    `,
  },
];

/** The mobile menu of an example, open in place under its name. */
const mobileExample = (label: string, ariaLabel: string, items: string) => `
  <div class="story-top-nav-mobile-example">
    <tedi-tag type="secondary">${label}</tedi-tag>
    <div storyTopNavScope class="story-top-nav-mobile-nav">
      <tedi-top-nav ariaLabel="${ariaLabel}" [showMobileOverlay]="false">
        ${items}
      </tedi-top-nav>
    </div>
  </div>
`;

export const UsageExample: Story = {
  name: "Usage example",
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => ({
    styles: [usageExampleStyles, desktopOnlyStyles],
    template: desktopOnly(
      `
        <div class="story-top-nav-examples">
          ${usageExamples
            .map(
              // A section, so that its header is not one more banner landmark of the page.
              ({ ariaLabel, items, keepOpen }) =>
                `<section class="story-top-nav-example">${usageExample(ariaLabel, items, keepOpen)}</section>`,
            )
            .join("")}
        </div>
      `,
      "navigation",
      usageExamples
        .map(({ label, ariaLabel, items }) =>
          mobileExample(label, ariaLabel, items),
        )
        .join(""),
    ),
  }),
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
      <div storyTopNavScope>
        <div class="story-top-nav-sticky">
          ${pageHeader("Profiil")}
          <tedi-top-nav ariaLabel="Peamenüü">
            ${familyItems()}
          </tedi-top-nav>
        </div>
        <div class="story-top-nav-content">
          @for (row of rows; track row) {
            <p tedi-text>Sisu rida {{ row }}</p>
          }
        </div>
      </div>
    `,
  }),
};
