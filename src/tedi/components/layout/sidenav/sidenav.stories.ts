import { Directive, effect, inject, input, signal } from "@angular/core";
import {
  argsToTemplate,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";
import { SideNavComponent } from "./sidenav.component";
import { SideNavListComponent } from "./sidenav-list/sidenav-list.component";
import { SideNavItemComponent } from "./sidenav-item/sidenav-item.component";
import { SideNavDropdownComponent } from "./sidenav-dropdown/sidenav-dropdown.component";
import { SideNavDropdownItemComponent } from "./sidenav-dropdown-item/sidenav-dropdown-item.component";
import { SideNavDropdownListComponent } from "./sidenav-dropdown-list/sidenav-dropdown-list.component";
import { SideNavGroupTitleComponent } from "./sidenav-group-title/sidenav-group-title.component";
import { SideNavToggleComponent } from "./sidenav-toggle/sidenav-toggle.component";
import { SideNavOverlayComponent } from "./sidenav-overlay/sidenav-overlay.component";
import { SideNavHeaderComponent } from "./sidenav-header/sidenav-header.component";
import { SideNavHeaderLogoDirective } from "./sidenav-header/sidenav-header-logo.directive";
import { SideNavFooterComponent } from "./sidenav-footer/sidenav-footer.component";
import { SideNavFooterCollapsedComponent } from "./sidenav-footer/sidenav-footer-collapsed.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { IconComponent } from "../../base/icon/icon.component";
import { LabelComponent } from "../../content/label/label.component";
import { ToggleComponent } from "../../form/toggle/toggle.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { TextComponent } from "../../base/text/text.component";
import { InfoButtonComponent } from "../../buttons/info-button/info-button.component";
import { InfoTooltipComponent } from "../../overlay/info-tooltip/info-tooltip.component";
import { TooltipComponent } from "../../overlay/tooltip/tooltip.component";
import { TooltipContentComponent } from "../../overlay/tooltip/tooltip-content/tooltip-content.component";
import { TooltipTriggerComponent } from "../../overlay/tooltip/tooltip-trigger/tooltip-trigger.component";
import { SideNavService } from "../../../services/sidenav/sidenav.service";

/**
 * Story-only: gives the navs shown side by side their own `SideNavService`, so collapsing or
 * opening one doesn't change the others. A page normally has one nav, sharing the root service
 * with its `tedi-sidenav-toggle` and `tedi-sidenav-overlay`.
 */
@Directive({
  selector: "[tedi-sidenav-story-scope]",
  standalone: true,
  providers: [SideNavService],
})
class SideNavStoryScopeDirective {}

/**
 * Story-only: a scope that is always in the mobile view, so `tedi-sidenav-toggle` shows at any
 * width; `mobileOpen` shows its open state.
 */
@Directive({
  selector: "[tedi-sidenav-story-mobile]",
  standalone: true,
  providers: [SideNavService],
})
class SideNavStoryMobileDirective {
  mobileOpen = input(false);

  constructor() {
    const service = inject(SideNavService, { self: true });

    service.isMobile = signal(true);
    effect(() => service.isMobileOpen.set(this.mobileOpen()));
  }
}

/** Args for the arg-driven `Default` story: the SideNav inputs plus a single
 * driveable item, dropdown item and footer (mapped into the template by `render`). */
type SideNavStoryArgs = SideNavComponent & {
  itemSelected: boolean;
  itemIcon: string;
  itemHref: string;
  itemRoute: string;
  itemTarget: string;
  itemRel: string;
  itemCollapsedLabel: string;
  itemDefaultOpen: "unset" | "true" | "false";
  dropdownItemSelected: boolean;
  dropdownItemHref: string;
  dropdownItemRoute: string;
  dropdownItemTarget: string;
  dropdownItemRel: string;
  dropdownSize: "default" | "small";
  dropdownDivided: boolean;
  footerSticky: boolean;
  footerCollapsedIcon: string;
  groupTitleIcon: string;
  footerCollapsedCaret: boolean;
  toggleShowLabel: boolean;
  toggleLabel: string;
  showFooter: boolean;
};

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.66.83?node-id=6367-171750&m=dev" target="_BLANK">Figma ↗</a><br/>
 * <a href="https://www.tedi.ee/1ee8444b7/p/136091-side-navigation" target="_BLANK">Zeroheight ↗</a>
 */
export default {
  title: "TEDI-Ready/Layout/SideNav",
  component: SideNavComponent,
  parameters: {
    status: { type: ["breakpointSupport"] },
  },
  decorators: [
    moduleMetadata({
      imports: [
        SideNavStoryScopeDirective,
        SideNavStoryMobileDirective,
        SideNavComponent,
        SideNavListComponent,
        SideNavItemComponent,
        SideNavDropdownComponent,
        SideNavDropdownItemComponent,
        SideNavDropdownListComponent,
        SideNavGroupTitleComponent,
        SideNavToggleComponent,
        SideNavOverlayComponent,
        SideNavHeaderComponent,
        SideNavHeaderLogoDirective,
        SideNavFooterComponent,
        SideNavFooterCollapsedComponent,
        ButtonComponent,
        IconComponent,
        LabelComponent,
        ToggleComponent,
        SeparatorComponent,
        TagComponent,
        TextComponent,
        InfoButtonComponent,
        InfoTooltipComponent,
        TooltipComponent,
        TooltipTriggerComponent,
        TooltipContentComponent,
      ],
    }),
  ],
  argTypes: {
    divided: {
      description: "Draw a divider line between items.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    size: {
      description: "Size of navigation item.",
      control: "radio",
      options: ["small", "medium", "large"],
      table: {
        category: "sidenav",
        type: { summary: "SideNavItemSize", detail: "small \nmedium \nlarge" },
        defaultValue: { summary: "large" },
      },
    },
    collapsible: {
      description: "Allow collapsing the desktop nav to a narrow rail.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    defaultCollapsed: {
      description:
        "Start collapsed on desktop (requires `collapsible`). Read once, so the story renders the nav again when it changes.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    showCollapsedLabels: {
      description: "Show the item labels under the icons while collapsed.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    showMobileHeadingIcon: {
      description:
        "In the mobile menu, show an item's icon before its name in the heading of the view its subitems open in.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    desktopBreakpoint: {
      description:
        "Breakpoint at/above which the desktop nav shows; below it becomes the mobile drawer.",
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl", "xxl"],
      table: {
        category: "sidenav",
        type: { summary: "Breakpoint", detail: "xs \nsm \nmd \nlg \nxl \nxxl" },
        defaultValue: { summary: "lg" },
      },
    },
    ariaLabel: {
      description: "Accessible name for the `<nav>` landmark.",
      control: "text",
      table: {
        category: "sidenav",
        type: { summary: "string" },
      },
    },
    backToMainMenuLabel: {
      description:
        "Text of the mobile 'back to main menu' button; defaults to the translated label.",
      control: "text",
      table: {
        category: "sidenav",
        type: { summary: "string" },
      },
    },
    backToParentMenuLabel: {
      description:
        "Text of the mobile 'back to parent menu' button; defaults to the parent item's text.",
      control: "text",
      table: {
        category: "sidenav",
        type: { summary: "string" },
      },
    },
    itemSelected: {
      name: "selected",
      description: "Mark the item as the current page.",
      control: "boolean",
      table: {
        category: "sidenav-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    itemIcon: {
      name: "icon",
      description: "Icon name shown before the label.",
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    itemHref: {
      name: "href",
      description: "Anchor link (`<a href>`).",
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    itemRoute: {
      name: "route",
      description: "Router link; takes precedence over `href`.",
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    itemTarget: {
      name: "target",
      description: "Where the link opens, e.g. `_blank` for a new tab.",
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    itemRel: {
      name: "rel",
      description:
        'The link\'s `rel`; with `target="_blank"` it defaults to `noopener noreferrer`.',
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    itemDefaultOpen: {
      name: "defaultOpen",
      description:
        "Whether the dropdown starts expanded on the expanded desktop nav; unset, it follows `selected`. Read once, so the story renders the nav again when it changes.",
      control: "radio",
      options: ["unset", "true", "false"],
      table: {
        category: "sidenav-item",
        type: { summary: "boolean" },
      },
    },
    itemCollapsedLabel: {
      name: "collapsedLabel",
      description: "Shorter label shown on the collapsed rail.",
      control: "text",
      table: {
        category: "sidenav-item",
        type: { summary: "string" },
      },
    },
    dropdownItemSelected: {
      name: "selected",
      description: "Mark the dropdown item as the current page.",
      control: "boolean",
      table: {
        category: "sidenav-dropdown-item",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    dropdownItemHref: {
      name: "href",
      description: "Anchor link (`<a href>`).",
      control: "text",
      table: {
        category: "sidenav-dropdown-item",
        type: { summary: "string" },
      },
    },
    dropdownSize: {
      name: "size",
      description:
        "Text size of the items when they show in a secondary sidenav (on the collapsed rail, or a 3rd level).",
      control: "radio",
      options: ["default", "small"],
      table: {
        category: "sidenav-dropdown",
        type: { summary: "SideNavSecondarySize", detail: "default \nsmall" },
        defaultValue: { summary: "default" },
      },
    },
    dropdownDivided: {
      name: "divided",
      description:
        "Draw a line between the items when they show in a secondary sidenav.",
      control: "boolean",
      table: {
        category: "sidenav-dropdown",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    dropdownItemRoute: {
      name: "route",
      description: "Router link; takes precedence over `href`.",
      control: "text",
      table: {
        category: "sidenav-dropdown-item",
        type: { summary: "string" },
      },
    },
    dropdownItemTarget: {
      name: "target",
      description: "Where the link opens, e.g. `_blank` for a new tab.",
      control: "text",
      table: {
        category: "sidenav-dropdown-item",
        type: { summary: "string" },
      },
    },
    dropdownItemRel: {
      name: "rel",
      description:
        'The link\'s `rel`; with `target="_blank"` it defaults to `noopener noreferrer`.',
      control: "text",
      table: {
        category: "sidenav-dropdown-item",
        type: { summary: "string" },
      },
    },
    showFooter: {
      description:
        "Story only: render a `div[tedi-sidenav-footer]`; the `sidenav-footer` and `sidenav-footer-collapsed` controls apply to it.",
      control: "boolean",
      table: {
        category: "story-only",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    footerSticky: {
      name: "sticky",
      description:
        "Keep the footer in view at the bottom while a long menu scrolls.",
      control: "boolean",
      table: {
        category: "sidenav-footer",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    footerCollapsedIcon: {
      name: "icon",
      description: "Icon above the label of the footer's collapsed rail item.",
      control: "text",
      table: {
        category: "sidenav-footer-collapsed",
        type: { summary: "string" },
      },
    },
    groupTitleIcon: {
      name: "icon",
      description: "Icon name shown before the title.",
      control: "text",
      table: {
        category: "sidenav-group-title",
        type: { summary: "string" },
      },
    },
    footerCollapsedCaret: {
      name: "caret",
      description:
        "Shows a › next to the icon; visual only, so a menu trigger still needs its own `aria-haspopup`.",
      control: "boolean",
      table: {
        category: "sidenav-footer-collapsed",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    toggleShowLabel: {
      name: "showLabel",
      description: "Shows the toggle's label below the icon.",
      control: "boolean",
      table: {
        category: "sidenav-toggle",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    toggleLabel: {
      name: "label",
      description: "Label text; defaults to the `sidenav.toggle` translation.",
      control: "text",
      table: {
        category: "sidenav-toggle",
        type: { summary: "string" },
      },
    },
  },
  args: {
    ariaLabel: "Peamenüü",
  },
} as Meta<SideNavStoryArgs>;

// The demo page: at least the viewport height on desktop so the sidebar fills the
// column, growing with a nav taller than the viewport (so the page background
// doesn't end mid-nav), but natural height once the nav collapses to the mobile
// drawer so the page scrolls, and only when the items don't fit.
const storyLayout = (inner: string, fullHeight = true, toggleInputs = "") => `
  <style>
    .tedi-sidenav-demo { ${fullHeight ? "display: flex; min-height: 100dvh;" : ""} }
    .tedi-sidenav-demo:has(.tedi-sidenav--mobile) { display: block; min-height: auto; }
  </style>
  <button tedi-sidenav-toggle ${toggleInputs}></button>
  <tedi-sidenav-overlay></tedi-sidenav-overlay>
  <div class="tedi-sidenav-demo">
    ${inner}
  </div>
`;

const leadingItems = `
  <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
  <li tedi-sidenav-item icon="event" href="#">Vastuvõtud ja saatekirjad</li>
  <li tedi-sidenav-item icon="medication" href="#">Retseptid ja meditsiiniseadmed</li>
`;

const trailingItems = `
  <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
  <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
  <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid ja -\u2060deklaratsioonid</li>
  <li tedi-sidenav-item icon="business_center" href="#">Töövõime</li>
  <li tedi-sidenav-item icon="credit_card" href="#">Raviarved</li>
  <li tedi-sidenav-item icon="settings" href="#">Minu seaded</li>
`;

const healthHistory = `
  <li tedi-sidenav-item icon="account_circle"${"$LINK"}>
    Minu tervise ajalugu
    <ul tedi-sidenav-dropdown>
      <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
      <li tedi-sidenav-dropdown-item href="#">Haiguslugu</li>
    </ul>
  </li>
`;

const healthHistoryGroups = (
  parentLink: boolean,
  size: "default" | "small" = "default",
) => `
  <li tedi-sidenav-item icon="account_circle"${parentLink ? ' href="#"' : ""}>
    Minu tervise ajalugu
    <ul tedi-sidenav-dropdown size="${size}">
      <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
      <li tedi-sidenav-dropdown-item${parentLink ? ' href="#"' : ""}>
        Haiguslugu
        <ul tedi-sidenav-dropdown-list size="${size}">
          <li tedi-sidenav-dropdown-item href="#">2026</li>
          <li tedi-sidenav-dropdown-item href="#">2025</li>
        </ul>
      </li>
    </ul>
  </li>
`;

const collapsedItems = (parentLink: boolean, settings = "") => `
  <li tedi-sidenav-item icon="dashboard" href="#" collapsedLabel="Töölaud">Minu töölaud</li>
  <li tedi-sidenav-item icon="event" href="#">Vastuvõtud ja saatekirjad</li>
  <li tedi-sidenav-item icon="medication" href="#">Retseptid ja meditsiiniseadmed</li>
  ${healthHistoryGroups(parentLink)}
  <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
  <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
  <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid ja -\u2060deklaratsioonid</li>
  <li tedi-sidenav-item icon="business_center" href="#">Töövõime</li>
  <li tedi-sidenav-item icon="credit_card" href="#">Raviarved</li>
  ${settings || '<li tedi-sidenav-item icon="settings" href="#">Minu seaded</li>'}
`;

const headerLogo = `<img tedi-sidenav-header-logo src="header-logo-white.svg" alt="Süsteeminimetus" />`;

const headerSlot = `
  <button tedi-button variant="secondary-inverted" class="w-100">
    Metsavedu OÜ
    <tedi-icon name="expand_more" [size]="18" />
  </button>
`;

const footerUserMenu = `
  <button tedi-button variant="neutral-inverted">
    Mari Maasikas
    <tedi-icon name="expand_more" [size]="18" />
  </button>
`;

// The user menu's short item on the collapsed rail.
const footerUserCollapsed = `
  <button tedi-sidenav-footer-collapsed icon="account_circle" [caret]="true" aria-label="Mari Maasikas">
    Mari
  </button>
`;

// The user menu, and on the collapsed rail its short item.
const footerUserMenuCollapsible = `
  <div>${footerUserMenu}</div>
  ${footerUserCollapsed}
`;

// Figma's property and state tables show the desktop nav. Below "lg", where the nav is the mobile
// one by default, a note replaces them: a desktop nav squeezed onto a small screen would take the
// mobile menu's token values and show a state that exists in neither the product nor Figma.
const desktopOnly = (
  content: string,
  note = "These are the desktop nav’s properties. Open this story on a screen at least 992px wide.",
  fullscreen = false,
) => `
  <style>
    .tedi-sidenav-desktop-only__note {
      display: none;
      margin-bottom: var(--layout-grid-gutters-16);
    }

    .tedi-sidenav-desktop-only__note--padded {
      padding: var(--layout-grid-gutters-16);
    }

    @media (width < 62rem) {
      .tedi-sidenav-desktop-only__note {
        display: block;
      }

      .tedi-sidenav-desktop-only {
        display: none;
      }
    }
  </style>
  <p tedi-text color="secondary" class="tedi-sidenav-desktop-only__note${fullscreen ? " tedi-sidenav-desktop-only__note--padded" : ""}">${note}</p>
  <div class="tedi-sidenav-desktop-only">${content}</div>
`;

const variationStyles = `
  <style>
    .tedi-sidenav-variations {
      --tedi-sidenav-variation-min: calc(var(--navigation-vertical-item-width-default) + 2 * var(--layout-grid-gutters-16));

      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(var(--tedi-sidenav-variation-min), 1fr));
      overflow: hidden;
      isolation: isolate;
      background: var(--general-surface-primary);
      border: var(--tedi-borders-01) solid var(--general-border-primary);
      border-bottom: 0;
      border-radius: var(--card-radius-rounded);
    }

    .tedi-sidenav-variations--three {
      grid-template-columns: repeat(auto-fit, minmax(max(var(--tedi-sidenav-variation-min), 100% / 3), 1fr));
    }

    .tedi-sidenav-variations__cell {
      display: flex;
      flex-direction: column;
    }

    .tedi-sidenav-variations__label,
    .tedi-sidenav-variations__body {
      position: relative;
      padding: var(--layout-grid-gutters-08) var(--layout-grid-gutters-16);
    }

    .tedi-sidenav-variations__label {
      font-size: var(--body-small-regular-size);
      color: var(--general-text-secondary);
      white-space: nowrap;
    }

    .tedi-sidenav-variations__body {
      flex: 1;
      padding-bottom: var(--layout-grid-gutters-16);
    }

    .tedi-sidenav-variations__body > .tedi-sidenav {
      min-height: auto;
    }

    .tedi-sidenav-variations__body > .tedi-sidenav-variation-nav--tall {
      height: 640px;
    }

    /* Row lines run the full width of the table, past the last example of a row. */
    .tedi-sidenav-variations__label::before,
    .tedi-sidenav-variations__body::before {
      position: absolute;
      inset: 0 -100vw;
      z-index: -1;
      content: "";
      border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
    }

    .tedi-sidenav-variations__label::before {
      border-bottom-width: var(--tedi-borders-02);
    }

    .tedi-sidenav-variation-list {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: transparent transparent;
    }

    .tedi-sidenav-variation-list:hover {
      scrollbar-color: var(--navigation-vertical-tree-brand-default) transparent;
    }
  </style>
`;

const standardItems = `
  ${leadingItems}
  <li tedi-sidenav-item icon="account_circle" href="#">Minu tervise ajalugu</li>
  ${trailingItems}
`;

const variationNav = (
  label: string,
  header: string,
  footer: string,
  collapsible = false,
  size: "large" | "medium" | "small" = "large",
  divided = true,
  items = standardItems,
  height = "640px",
) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${label}"
      [collapsible]="${collapsible}"
      [divided]="${divided}"
      size="${size}"
      ${height === "auto" ? "" : 'class="tedi-sidenav-variation-nav--tall"'}
    >
      ${header ? `<div tedi-sidenav-header>${header}</div>` : ""}
      <ul tedi-sidenav-list class="tedi-sidenav-variation-list">
        ${items}
      </ul>
      ${footer ? `<div tedi-sidenav-footer>${footer}</div>` : ""}
    </nav>
    </div>
  </div>
`;

// Natural height, so the taller rail fits without scrolling.
const collapsedNav = (
  label: string,
  collapsed: boolean,
  items = standardItems,
  footer = footerUserMenuCollapsible,
  navInputs = "",
) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${label}"
      [collapsible]="true"
      [defaultCollapsed]="${collapsed}"
      ${navInputs}
    >
      <ul tedi-sidenav-list>
        ${items}
      </ul>
      ${footer ? `<div tedi-sidenav-footer>${footer}</div>` : ""}
    </nav>
    </div>
  </div>
`;

const secondarySizeItems = (size: "default" | "small") =>
  leadingItems + healthHistoryGroups(false, size) + trailingItems;

const logInItems = `
  <li tedi-sidenav-item icon="event" href="#">Vastuvõtu aja broneerimine</li>
  <li tedi-sidenav-item icon="medication" href="#">Kõik teenused</li>
  <li tedi-sidenav-item icon="business_center" href="#">Töövõime</li>
`;

const slotItems = `
  <li tedi-sidenav-group-title>Analüüs</li>
  <li tedi-sidenav-item icon="dashboard" href="#">Raportid</li>
  <li tedi-sidenav-item icon="event" href="#">Kokkuvõte</li>
  <li tedi-sidenav-group-title>Halda</li>
  <li tedi-sidenav-item icon="medication" href="#">Projektid</li>
  <li tedi-sidenav-item icon="account_circle" href="#">Kliendid</li>
  <li tedi-sidenav-item icon="dentistry" href="#">Kasutajad</li>
  <li tedi-sidenav-item icon="vaccines" href="#">Arved</li>
  <li tedi-sidenav-item icon="content_paste" href="#">Integratsioonid</li>
`;

const groupTitleNav = (label: string, items: string, collapsed = false) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${label}"
      [collapsible]="${collapsed}"
      [defaultCollapsed]="${collapsed}"
      [divided]="false"
      size="small"
    >
      <ul tedi-sidenav-list>
        ${items}
      </ul>
    </nav>
    </div>
  </div>
`;

const groupTitleItems = (title: string, titleIndex = 0) => {
  const items = [
    `<li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>`,
    `<li tedi-sidenav-item icon="event" href="#">Vastuvõtud ja saatekirjad</li>`,
  ];
  items.splice(titleIndex, 0, title);
  return items.join("");
};

const groupsNav = (label: string, collapsed: boolean) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${label}"
      [collapsible]="true"
      [defaultCollapsed]="${collapsed}"
      [divided]="${collapsed}"
      size="small"
    >
      <ul tedi-sidenav-list>
        <li tedi-sidenav-group-title>Tervis</li>
        <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
        <li tedi-sidenav-item icon="account_circle" href="#">Minu andmed</li>
        <li tedi-sidenav-item icon="event" href="#">Vastuvõtud ja saatekirjad</li>
        <li tedi-sidenav-item icon="medication" href="#">Retseptid ja meditsiiniseadmed</li>
        <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
        <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
        <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid ja -\u2060deklaratsioonid</li>
        <li tedi-sidenav-item icon="business_center" href="#">Töövõime</li>
        <li tedi-sidenav-group-title>Üldine</li>
        <li tedi-sidenav-item icon="credit_card" href="#">Raviarved</li>
        <li tedi-sidenav-item icon="settings" href="#">Minu seaded</li>
      </ul>
    </nav>
    </div>
  </div>
`;

// Shorter labels for the collapsed rail.
const collapsedLabels: Record<string, string> = {
  "Minu töölaud": "Töölaud",
  "Vastuvõtud ja saatekirjad": "Visiidid",
  "Retseptid ja meditsiiniseadmed": "Retseptid",
  "Minu tervise ajalugu": "Ajalugu",
  "Hammaste tervis": "Hambad",
  Vaktsineerimine: "Vaktsiinid",
  "Tervisetõendid ja -\u2060deklaratsioonid": "Tõendid",
  "Minu seaded": "Seaded",
};

const shortLabelItems = Object.entries(collapsedLabels).reduce(
  (items, [label, collapsedLabel]) =>
    items.replace(
      `>${label}</li>`,
      ` collapsedLabel="${collapsedLabel}">${label}</li>`,
    ),
  standardItems,
);

export const Default: StoryObj<SideNavStoryArgs> = {
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: `
The sidenav displays the left-side navigation. Author it with semantic list markup: a \`nav[tedi-sidenav]\` containing a \`ul[tedi-sidenav-list]\` of \`li[tedi-sidenav-item]\`s. Items may contain a nested \`ul[tedi-sidenav-dropdown]\` of \`li[tedi-sidenav-dropdown-item]\`s, and a dropdown item becomes the parent of a 3rd level with a nested \`ul[tedi-sidenav-dropdown-list]\`. The \`nav\` can also hold a \`div[tedi-sidenav-header]\` and a \`div[tedi-sidenav-footer]\` around the list.

To test the mobile layout, resize the window or use Storybook's viewport tools; toggle the drawer with \`button[tedi-sidenav-toggle]\`. The stories that show the desktop nav's properties and states need a screen at least 992px wide; on a smaller one they show a note instead.

It consists of several sub-components:
- \`SideNavListComponent\` (\`ul[tedi-sidenav-list]\`): the menu container that holds the items.
- \`SideNavHeaderComponent\` (\`div[tedi-sidenav-header]\`): optional header with a logo (\`[tedi-sidenav-header-logo]\`), the collapse toggle and your own content; hidden while collapsed.
- \`SideNavFooterComponent\` (\`div[tedi-sidenav-footer]\`): optional footer below the menu; while collapsed it shows only its \`[tedi-sidenav-footer-collapsed]\` item.
- \`SideNavItemComponent\` (\`li[tedi-sidenav-item]\`): a first-level item, and with a nested \`ul[tedi-sidenav-dropdown]\` the parent of a 2nd level.
- \`SideNavDropdownComponent\` (\`ul[tedi-sidenav-dropdown]\`): the list of an item's subitems.
- \`SideNavDropdownItemComponent\` (\`li[tedi-sidenav-dropdown-item]\`): a subitem, and with a nested \`ul[tedi-sidenav-dropdown-list]\` (\`SideNavDropdownListComponent\`) the parent of a 3rd level; subitems have no icon.
- \`SideNavGroupTitleComponent\` (\`li[tedi-sidenav-group-title]\`): a title that groups items, a separator line on the collapsed rail; as \`div[tedi-sidenav-group-title]\` it titles footer actions.
- \`SideNavToggleComponent\` (\`button[tedi-sidenav-toggle]\`): opens and closes the nav in the mobile layout.
- \`SideNavOverlayComponent\` (\`tedi-sidenav-overlay\`): the dark overlay behind the mobile nav and behind a secondary sidenav on desktop.

How each level opens on desktop, on the collapsed rail and on mobile is shown in the level and collapsed stories below.
`,
      },
    },
  },
  argTypes: {
    groupTitleIcon: { control: false },
  },
  args: {
    divided: true,
    size: "large",
    collapsible: false,
    defaultCollapsed: false,
    showCollapsedLabels: true,
    showMobileHeadingIcon: false,
    desktopBreakpoint: "lg",
    itemSelected: false,
    itemIcon: "account_circle",
    itemHref: "#",
    itemRoute: "",
    itemTarget: "",
    itemRel: "",
    itemCollapsedLabel: "Ajalugu",
    itemDefaultOpen: "unset",
    dropdownItemSelected: false,
    dropdownItemHref: "#",
    dropdownItemRoute: "",
    dropdownItemTarget: "",
    dropdownItemRel: "",
    dropdownSize: "default",
    dropdownDivided: false,
    showFooter: false,
    footerSticky: true,
    footerCollapsedIcon: "account_circle",
    footerCollapsedCaret: true,
    toggleShowLabel: false,
    toggleLabel: "",
  },
  render: (args) => ({
    props: args,
    // The `sidenav-item` / `sidenav-dropdown-item` / footer controls drive the
    // configurable parts below; the surrounding items are static for context.
    // `showFooter` is a story-only switch for the footer its controls apply to.
    // `defaultCollapsed` and `defaultOpen` are read once, so a change renders the nav again with
    // its own service.
    template: `
      @for (initial of [defaultCollapsed + "|" + itemDefaultOpen]; track initial) {
        <div tedi-sidenav-story-scope>
          ${storyLayout(
            `
      <nav tedi-sidenav ${argsToTemplate(args, {
        include: [
          "ariaLabel",
          "divided",
          "size",
          "collapsible",
          "defaultCollapsed",
          "showCollapsedLabels",
          "showMobileHeadingIcon",
          "desktopBreakpoint",
          "backToMainMenuLabel",
          "backToParentMenuLabel",
        ],
      })}>
        <ul tedi-sidenav-list>
          <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
          <li tedi-sidenav-item icon="event" href="#">Vastuvõtud ja saatekirjad</li>
          <li tedi-sidenav-item icon="medication" href="#">Retseptid ja meditsiiniseadmed</li>
          <li
            tedi-sidenav-item
            [icon]="itemIcon"
            [href]="itemHref"
            [route]="itemRoute"
            [target]="itemTarget || undefined"
            [rel]="itemRel || undefined"
            [selected]="itemSelected"
            [collapsedLabel]="itemCollapsedLabel"
            [defaultOpen]="itemDefaultOpen === 'unset' ? undefined : itemDefaultOpen === 'true'"
          >
            Minu tervise ajalugu
            <ul tedi-sidenav-dropdown [size]="dropdownSize" [divided]="dropdownDivided">
              <li
                tedi-sidenav-dropdown-item
                [href]="dropdownItemHref"
                [route]="dropdownItemRoute"
                [target]="dropdownItemTarget || undefined"
                [rel]="dropdownItemRel || undefined"
                [selected]="dropdownItemSelected"
              >
                Eelmised retseptid
              </li>
              <li tedi-sidenav-dropdown-item>
                Haiguslugu
                <ul tedi-sidenav-dropdown-list [size]="dropdownSize" [divided]="dropdownDivided">
                  <li tedi-sidenav-dropdown-item href="#">2026</li>
                  <li tedi-sidenav-dropdown-item href="#">2025</li>
                </ul>
              </li>
            </ul>
          </li>
          ${trailingItems}
        </ul>
        @if (showFooter) {
          <div tedi-sidenav-footer [sticky]="footerSticky">
            <div>
              <button tedi-button variant="neutral-inverted">
                Mari Maasikas
                <tedi-icon name="expand_more" [size]="18" />
              </button>
            </div>
            <button
              tedi-sidenav-footer-collapsed
              [icon]="footerCollapsedIcon"
              [caret]="footerCollapsedCaret"
              aria-label="Mari Maasikas"
            >
              Mari
            </button>
          </div>
        }
      </nav>
    `,
            true,
            '[showLabel]="toggleShowLabel" [label]="toggleLabel || undefined"',
          )}
        </div>
      }
    `,
  }),
};

export const SecondLevelParentIsAGroupTitle: StoryObj<SideNavComponent> = {
  name: "Second level: parent is a group title",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "The 2nd level's parent (\"Minu tervise ajalugu\") is a group title. On desktop the whole row expands its subitems inline; on mobile it drills into its own view, with the parent as the view's heading.",
      },
    },
  },
  args: {
    divided: true,
    size: "large",
    collapsible: false,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${leadingItems}
          ${healthHistory.replace("$LINK", "")}
          ${trailingItems}
        </ul>
      </nav>
    `),
  }),
};

export const SecondLevelParentHasItsOwnPage: StoryObj<SideNavComponent> = {
  name: "Second level: parent has its own page",
  parameters: {
    chromatic: { disableSnapshot: true },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 2nd level\'s parent ("Minu tervise ajalugu") has its own page. On desktop it stays a link and a separate › button expands its subitems inline; on mobile it drills into its own view, with the parent link as the first row.',
      },
    },
  },
  args: {
    divided: true,
    size: "large",
    collapsible: false,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${leadingItems}
          ${healthHistory.replace("$LINK", ' href="#"')}
          ${trailingItems}
        </ul>
      </nav>
    `),
  }),
};

export const ThirdLevelParentIsAGroupTitle: StoryObj<SideNavComponent> = {
  name: "Third level: parent is a group title",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 3rd level\'s parent ("Minu tervise ajalugu" → "Haiguslugu") is a group title; it decides how the 3rd level opens. On desktop the whole row opens it in a secondary sidenav beside the nav; on mobile it drills into its own view.',
      },
    },
  },
  args: {
    divided: true,
    size: "large",
    collapsible: false,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${leadingItems}
          ${healthHistoryGroups(false)}
          ${trailingItems}
        </ul>
      </nav>
    `),
  }),
};

export const ThirdLevelParentHasItsOwnPage: StoryObj<SideNavComponent> = {
  name: "Third level: parent has its own page",
  parameters: {
    chromatic: { disableSnapshot: true },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 3rd level\'s parent ("Minu tervise ajalugu" → "Haiguslugu") has its own page; it decides how the 3rd level opens. On desktop it stays a link and a separate › button opens the 3rd level in a secondary sidenav without a title; on mobile the whole row drills into its own view, with the parent link as the first row.',
      },
    },
  },
  args: {
    divided: true,
    size: "large",
    collapsible: false,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${leadingItems}
          ${healthHistoryGroups(true)}
          ${trailingItems}
        </ul>
      </nav>
    `),
  }),
};

export const ItemHeight: StoryObj<SideNavComponent> = {
  name: "Item height",
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${variationNav("Large", "", "", false, "large")}
        ${variationNav("Medium", "", "", false, "medium")}
        ${variationNav("Small", "", "", false, "small", false)}
      </div>
      `)}
    `,
  }),
};

/**
 * A `collapsible` nav collapses to a rail of icons with labels. A label that doesn't fit is
 * truncated, and the full label shows in the hover tooltip. `collapsedLabel` gives an item a
 * shorter label for the rail. With `[showCollapsedLabels]="false"` the rail shows icons only.
 */
export const Collapsed: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${collapsedNav("False", false)}
        ${collapsedNav("True", true)}
        ${collapsedNav("With collapsedLabel", true, shortLabelItems)}
        ${collapsedNav("Without labels", true, standardItems, footerUserMenuCollapsible, '[showCollapsedLabels]="false"')}
      </div>
      `)}
    `,
  }),
};

/**
 * On the collapsed rail an item with a dropdown opens it in a secondary sidenav beside the
 * rail, where non-link group parents expand their children inline.
 */
export const CollapsedParentIsAGroupTitle: StoryObj<SideNavComponent> = {
  name: "Collapsed: parent is a group title",
  parameters: {
    layout: "fullscreen",
  },
  args: {
    divided: true,
    size: "large",
    collapsible: true,
    defaultCollapsed: true,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${collapsedItems(false)}
        </ul>
      </nav>
    `),
  }),
};

export const CollapsedParentHasItsOwnPage: StoryObj<SideNavComponent> = {
  name: "Collapsed: parent has its own page",
  parameters: {
    layout: "fullscreen",
  },
  args: {
    divided: true,
    size: "large",
    collapsible: true,
    defaultCollapsed: true,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${collapsedItems(true)}
        </ul>
      </nav>
    `),
  }),
};

/**
 * `div[tedi-sidenav-header]` sits above the menu: an optional logo
 * (`[tedi-sidenav-header-logo]`), the collapse toggle when the nav is `collapsible`, and a
 * slot below them for your own content (e.g. a role or organisation switch). While collapsed,
 * the header is hidden and the floating collapse button expands the nav again.
 */
export const Header: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${variationNav("Logo", headerLogo, footerUserMenuCollapsible, true)}
        ${variationNav("Logo and slot", headerLogo + headerSlot, footerUserMenuCollapsible, true)}
      </div>
      `)}
    `,
  }),
};

/**
 * `div[tedi-sidenav-footer]` is pinned below the menu. While collapsed, it shows only its
 * `[tedi-sidenav-footer-collapsed]` rail item, or is hidden without one. Collapse an example to
 * see its rail item.
 */
export const Footer: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations tedi-sidenav-variations--three">
        ${variationNav(
          "Log in",
          headerLogo,
          `<div>
            <button tedi-button variant="neutral-inverted">
              <tedi-icon name="login" [size]="18" />
              Logi sisse
            </button>
          </div>
          <button tedi-sidenav-footer-collapsed icon="login">
            Sisene
          </button>`,
          true,
          "large",
          true,
          logInItems,
        )}
        ${variationNav("User menu", headerLogo, footerUserMenuCollapsible, true)}
        ${variationNav(
          "Dark mode switch",
          headerLogo,
          `<div>${footerUserMenu}</div>
          <tedi-separator />
          <div class="flex align-items-center gap-2">
            <label tedi-label for="sidenav-dark-mode">Tume režiim</label>
            <tedi-toggle inputId="sidenav-dark-mode" />
          </div>
          ${footerUserCollapsed}`,
          true,
        )}
        ${variationNav(
          "User and settings",
          headerLogo,
          `<div class="flex justify-content-between align-items-center">
            ${footerUserMenu}
            <tedi-tooltip>
              <tedi-tooltip-trigger>
                <button tedi-button variant="neutral-inverted" aria-label="Seaded">
                  <tedi-icon name="settings" [size]="18" />
                </button>
              </tedi-tooltip-trigger>
              <tedi-tooltip-content>Seaded</tedi-tooltip-content>
            </tedi-tooltip>
          </div>
          ${footerUserCollapsed}`,
          true,
        )}
        ${variationNav(
          "Settings",
          headerLogo,
          `<div class="flex justify-content-between align-items-center">
            <button tedi-button variant="neutral-inverted">
              Seaded
              <tedi-icon name="expand_more" [size]="18" />
            </button>
            <tedi-tooltip>
              <tedi-tooltip-trigger>
                <button tedi-button variant="neutral-inverted" aria-label="Logi välja">
                  <tedi-icon name="logout" [size]="18" />
                </button>
              </tedi-tooltip-trigger>
              <tedi-tooltip-content>Logi välja</tedi-tooltip-content>
            </tedi-tooltip>
          </div>
          <button tedi-sidenav-footer-collapsed icon="settings" [caret]="true">
            Seaded
          </button>`,
          true,
        )}
        ${variationNav(
          "Slot",
          headerLogo,
          `<div class="flex flex-column align-items-start">
            <div tedi-sidenav-group-title>Admin</div>
            <button tedi-button variant="neutral-inverted">
              <tedi-icon name="settings" [size]="18" />
              Seaded
            </button>
            <button tedi-button variant="neutral-inverted">
              <tedi-icon name="account_circle" [size]="18" />
              Minu andmed
            </button>
          </div>
          <button tedi-sidenav-footer-collapsed icon="settings" [caret]="true">
            Admin
          </button>`,
          true,
          "small",
          false,
          slotItems,
        )}
      </div>
      `)}
    `,
  }),
};

export const Divided: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${variationNav("True", "", "", false, "large", true, leadingItems + healthHistory.replace("$LINK", ' [defaultOpen]="true"') + trailingItems, "auto")}
        ${variationNav("False", "", "", false, "large", false, leadingItems + healthHistory.replace("$LINK", ' [defaultOpen]="true"') + trailingItems, "auto")}
      </div>
      `)}
    `,
  }),
};

/**
 * A `li[tedi-sidenav-group-title]` heads a section in the main `ul[tedi-sidenav-list]`,
 * optionally with an `icon` before it. On the collapsed rail it becomes a separator line.
 * It takes any content, e.g. an info tooltip.
 */
export const WithGroupTitle: StoryObj<SideNavStoryArgs> = {
  name: "Group title",
  args: {
    groupTitleIcon: "dashboard",
  },
  render: (args) => ({
    props: args,
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${groupTitleNav("Default", groupTitleItems(`<li tedi-sidenav-group-title>Tervis</li>`, 1))}
        ${groupTitleNav("Collapsed", groupTitleItems(`<li tedi-sidenav-group-title>Tervis</li>`, 1), true)}
        ${groupTitleNav(
          "Info button",
          groupTitleItems(`
            <li tedi-sidenav-group-title>
              Tervis
              <tedi-info-tooltip color="inverted">Tervisega seotud teenused</tedi-info-tooltip>
            </li>`),
        )}
        ${groupTitleNav("Icon", groupTitleItems(`<li tedi-sidenav-group-title [icon]="groupTitleIcon">Tervis</li>`))}
      </div>
      `)}
    `,
  }),
};

export const HasGroups: StoryObj<SideNavComponent> = {
  name: "Has groups",
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${groupsNav("Expanded", false)}
        ${groupsNav("Collapsed", true)}
      </div>
      `)}
    `,
  }),
};

/**
 * In the mobile menu an item's subitems open in a view of their own, headed by the item's name.
 * `showMobileHeadingIcon` adds the item's icon to that heading, or to the item's link when it has
 * its own page and leads the view. The mobile menus are laid out in place, side by side: open
 * "Minu andmed" (its own page) and "Minu tervise ajalugu" (a group title) on each to compare.
 */
export const MobileHeadingIcon: StoryObj<SideNavComponent> = {
  name: "Mobile heading icon",
  render: () => {
    const mobileNav = (label: string, showIcon: boolean) => `
      <div tedi-sidenav-story-mobile class="tedi-sidenav-variations__cell tedi-sidenav-mobile-demo">
        <div class="tedi-sidenav-variations__label">${label}</div>
        <div class="tedi-sidenav-variations__body">
          <nav tedi-sidenav ariaLabel="${label}" [showMobileHeadingIcon]="${showIcon}">
            <ul tedi-sidenav-list>
              <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
              <li tedi-sidenav-item icon="person" href="#">
                Minu andmed
                <ul tedi-sidenav-dropdown>
                  <li tedi-sidenav-dropdown-item href="#">Seadistused</li>
                  <li tedi-sidenav-dropdown-item href="#">Esindusõigused</li>
                  <li tedi-sidenav-dropdown-item href="#">Teavitused</li>
                </ul>
              </li>
              ${healthHistory.replace("$LINK", "")}
              <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
            </ul>
          </nav>
        </div>
      </div>`;

    return {
      template: `
        ${variationStyles}
        <style>
          .tedi-sidenav-mobile-demo .tedi-sidenav.tedi-sidenav--mobile {
            position: static;
            display: flex;
            width: 320px;
            max-width: 100%;
            min-height: 16rem;
          }
        </style>
        ${desktopOnly(
          `
        <div class="tedi-sidenav-variations">
          ${mobileNav("False", false)}
          ${mobileNav("True", true)}
        </div>
          `,
          "These examples are shown side by side. Open this story on a screen at least 992px wide.",
        )}
      `,
    };
  },
};

/**
 * Text size of the items in a secondary sidenav comes from the `size` of their
 * `ul[tedi-sidenav-dropdown]` (and `ul[tedi-sidenav-dropdown-list]` for a 3rd level):
 * `default` (16px) or `small` (14px). Open "Minu tervise ajalugu" on each rail to compare.
 * The mobile nav has no secondary sidenav, so the story needs a screen at least 992px wide.
 */
export const SecondaryItemSize: StoryObj<SideNavComponent> = {
  name: "Secondary item size",
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(
        `
      <div class="tedi-sidenav-variations">
        ${collapsedNav("Default", true, secondarySizeItems("default"), "")}
        ${collapsedNav("Small", true, secondarySizeItems("small"), "")}
      </div>
        `,
        "The mobile nav has no secondary sidenav. Open this story on a screen at least 992px wide.",
      )}
    `,
  }),
};

/**
 * The states of the nav's parts, as in Figma's state tables: a first-level item, a subitem, an
 * item on the collapsed rail, a secondary sidenav item and the mobile toggle. Hover, active and focus are forced here; try them on the Default story.
 */
export const ItemStates: StoryObj<SideNavComponent> = {
  name: "States",
  parameters: {
    pseudo: {
      hover: [
        '[data-state="Hover"] .tedi-sidenav-item__trigger',
        '[data-state="Hover"] .tedi-sidenav-dropdown-item',
        '.tedi-sidenav-dropdown-item[data-state="Hover"]',
        '[data-toggle="Hover"] .tedi-sidenav-toggle',
      ],
      active: '[data-toggle="Active"] .tedi-sidenav-toggle',
      focusVisible: [
        '[data-state="Focus"] .tedi-sidenav-item__title',
        '[data-state="Focus"] a.tedi-sidenav-dropdown-item__trigger',
        '[data-state="Focus"] .tedi-sidenav-dropdown-parent__row[role="button"]',
        '[data-toggle="Focus"] .tedi-sidenav-toggle',
      ],
    },
  },
  render: () => {
    const states = ["Default", "Hover", "Selected", "Focus"];
    const selected = (state: string) =>
      state === "Selected" ? ' [selected]="true"' : "";
    const nav = (
      label: string,
      state: string,
      item: string,
      collapsed = false,
    ) => `
      <div tedi-sidenav-story-scope${state ? ` data-state="${state}"` : ""}>
        <nav
          tedi-sidenav
          ariaLabel="${label}"
          [divided]="false"
          ${collapsed ? '[collapsible]="true" [defaultCollapsed]="true"' : ""}
          class="tedi-sidenav-states__nav${collapsed ? "" : " tedi-sidenav-states__nav--expanded"}"
        >
          <ul tedi-sidenav-list>${item}</ul>
        </nav>
      </div>`;
    const subitems = `
      <ul tedi-sidenav-dropdown>
        <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
      </ul>`;
    const item = (state: string) => [
      `<li tedi-sidenav-item icon="event" href="#"${selected(state)}>Vastuvõtud ja saatekirjad</li>`,
      `<li tedi-sidenav-item icon="event"${selected(state)} [defaultOpen]="false">Minu tervise ajalugu${subitems}</li>`,
      `<li tedi-sidenav-item icon="event" href="#"${selected(state)} [defaultOpen]="false">Minu tervise ajalugu${subitems}</li>`,
    ];
    const subitemState = (state: string, isTarget: boolean) =>
      isTarget ? ` data-state="${state}"${selected(state)}` : "";
    const subitem = (state: string, target: number) => `
      <li tedi-sidenav-item icon="account_circle" [defaultOpen]="true">
        Minu tervise ajalugu
        <ul tedi-sidenav-dropdown>
          <li tedi-sidenav-dropdown-item href="#"${subitemState(state, target === 0)}>Eelmised retseptid</li>
          <li tedi-sidenav-dropdown-item${subitemState(state, target === 1)}>
            Haiguslugu
            <ul tedi-sidenav-dropdown-list>
              <li tedi-sidenav-dropdown-item href="#">2026</li>
            </ul>
          </li>
        </ul>
      </li>`;
    const secondary = (state: string) => `
      <div class="tedi-sidenav tedi-sidenav--collapsed tedi-sidenav-states__secondary" data-state="${state}">
        <div class="tedi-sidenav-dropdown-wrapper tedi-sidenav-dropdown-wrapper--secondary tedi-sidenav-dropdown-wrapper--open">
          <ul class="tedi-sidenav-dropdown tedi-sidenav-dropdown--open">
            <li tedi-sidenav-dropdown-item href="#"${selected(state)}>Eelmised retseptid</li>
          </ul>
        </div>
      </div>`;
    const toggle = (state: string) => `
      <div tedi-sidenav-story-mobile [mobileOpen]="${state === "Selected"}" data-toggle="${state}">
        <button tedi-sidenav-toggle></button>
      </div>`;
    const table = (
      title: string,
      examples: (state: string) => string,
      tableStates = states,
    ) => `
      <h3 tedi-text modifiers="h5" class="tedi-sidenav-states__title">${title}</h3>
      <div class="tedi-sidenav-states">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Component</div>
        ${tableStates
          .map(
            (state) => `
              <div class="tedi-sidenav-states__state"><tedi-tag type="secondary">${state}</tedi-tag></div>
              <div class="tedi-sidenav-states__examples">${examples(state)}</div>`,
          )
          .join("")}
      </div>`;

    return {
      template: `
        <style>
          .tedi-sidenav-states {
            display: grid;
            grid-template-columns: minmax(6rem, 12.5rem) 1fr;
            margin-bottom: var(--layout-grid-gutters-24);
            overflow: hidden;
            background: var(--general-surface-primary);
            border: var(--tedi-borders-01) solid var(--general-border-primary);
            border-bottom: 0;
            border-radius: var(--card-radius-rounded);
          }

          .tedi-sidenav-states > * {
            padding: var(--layout-grid-gutters-12) var(--layout-grid-gutters-16);
            border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
          }

          .tedi-sidenav-states > .tedi-sidenav-states__head {
            font-size: var(--body-small-regular-size);
            color: var(--general-text-secondary);
            border-bottom-width: var(--tedi-borders-02);
          }

          .tedi-sidenav-states__state {
            display: flex;
            align-items: center;
          }

          .tedi-sidenav-states__examples {
            display: flex;
            flex-direction: column;
            gap: var(--layout-grid-gutters-16);
          }

          .tedi-sidenav-states__title {
            margin-bottom: var(--layout-grid-gutters-08);
          }

          .tedi-sidenav-states__nav {
            min-height: auto;
          }

          .tedi-sidenav-states__nav--expanded {
            width: 240px;
          }

          /* The rail's states only: its collapse button is not part of the table. */
          .tedi-sidenav-states__nav ::ng-deep .tedi-sidenav__collapse {
            display: none;
          }

          /* The secondary sidenav's panel, laid out in place for its item's states. */
          .tedi-sidenav.tedi-sidenav--collapsed.tedi-sidenav-states__secondary {
            width: 240px;
            min-height: auto;
            background: transparent;
          }

          .tedi-sidenav-states__secondary .tedi-sidenav-dropdown-wrapper--secondary.tedi-sidenav-dropdown-wrapper--open {
            position: static;
            width: 100%;
            border-top: 0;
            box-shadow: none;
          }

          /* Narrow screens: the state above its examples. */
          @media (width < 576px) {
            .tedi-sidenav-states {
              grid-template-columns: minmax(0, 1fr);
            }

            .tedi-sidenav-states__head {
              display: none;
            }

            .tedi-sidenav-states > .tedi-sidenav-states__state {
              padding-bottom: 0;
              border-bottom: 0;
            }

            .tedi-sidenav-states__nav,
            .tedi-sidenav.tedi-sidenav--collapsed.tedi-sidenav-states__secondary {
              max-width: 100%;
            }
          }
        </style>
        ${desktopOnly(
          `
        ${table("Side navigation item", (state) =>
          item(state)
            .map((example, index) =>
              nav(`${state} ${index + 1}`, state, example),
            )
            .join(""),
        )}
        ${table("Subitem", (state) =>
          (state === "Default" ? [0] : [0, 1])
            .map((target) =>
              nav(`Subitem ${state} ${target + 1}`, "", subitem(state, target)),
            )
            .join(""),
        )}
        ${table("Collapsed item", (state) =>
          nav(`Collapsed ${state}`, state, item(state)[0], true),
        )}
        ${table("Side navigation item secondary", (state) => secondary(state))}
          `,
          "The item states are shown on the desktop nav. Open this story on a screen at least 992px wide to see them.",
        )}
        ${table("Side navigation toggle", (state) => toggle(state), ["Default", "Hover", "Active", "Focus", "Selected"])}
      `,
    };
  },
};

/**
 * The last item, "Minu seaded", has subitems. Opening it on the collapsed rail keeps the
 * page where it is instead of scrolling it to the top: the secondary sidenav fills the
 * viewport from the nav's top, and moves with the page when you scroll.
 */
export const SecondarySidenavOnScrolledPage: StoryObj<SideNavComponent> = {
  name: "Secondary sidenav on a scrolled page",
  parameters: {
    layout: "fullscreen",
  },
  args: {
    divided: true,
    size: "large",
    collapsible: true,
    defaultCollapsed: true,
  },
  render: (args) => ({
    props: args,
    template: desktopOnly(
      `
      <style>
        .tedi-sidenav-scrolled-page__top,
        .tedi-sidenav-scrolled-page__main {
          padding: var(--layout-grid-gutters-24) var(--layout-grid-gutters-16);
        }

        .tedi-sidenav-scrolled-page__main {
          flex: 1;
          min-height: 150dvh;
        }
      </style>
      <div class="tedi-sidenav-scrolled-page__top">
        <p tedi-text>Page content above the nav. Scroll down and open "Minu seaded".</p>
      </div>
      ` +
        storyLayout(`
      <nav tedi-sidenav ${argsToTemplate(args)}>
        <ul tedi-sidenav-list>
          ${collapsedItems(
            false,
            `<li tedi-sidenav-item icon="settings">
              Minu seaded
              <ul tedi-sidenav-dropdown>
                <li tedi-sidenav-dropdown-item href="#">Profiil</li>
                <li tedi-sidenav-dropdown-item href="#">Teavitused</li>
                <li tedi-sidenav-dropdown-item href="#">Volitused</li>
              </ul>
            </li>`,
          )}
        </ul>
      </nav>
      <main class="tedi-sidenav-scrolled-page__main">
        <p tedi-text>Page content</p>
      </main>
    `),
      "The mobile nav has no secondary sidenav. Open this story on a screen at least 992px wide.",
      true,
    ),
  }),
};
