import {
  afterNextRender,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  signal,
} from "@angular/core";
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
 * Story-only: a scope whose nav counts as collapsed, so a dropdown item laid out in a stand-in
 * for the rail's secondary sidenav behaves as it does there.
 */
@Directive({
  selector: "[tedi-sidenav-story-collapsed]",
  standalone: true,
  providers: [SideNavService],
})
class SideNavStoryCollapsedDirective {
  constructor() {
    inject(SideNavService, { self: true }).isCollapsed.set(true);
  }
}

/**
 * Story-only: opens a secondary sidenav laid out in place, and keeps it open, as a click outside
 * would close it. On a dropdown item, opens its subitems once.
 */
@Directive({
  selector: "[tedi-sidenav-story-open]",
  standalone: true,
})
class SideNavStoryOpenDirective {
  constructor() {
    const dropdown = inject(SideNavDropdownComponent, {
      optional: true,
      self: true,
    });
    const item = inject(SideNavDropdownItemComponent, {
      optional: true,
      self: true,
    });

    if (dropdown) {
      effect(() => {
        if (!dropdown.open()) {
          dropdown.open.set(true);
        }
      });
    }

    afterNextRender(() => item?.open.set(true));
  }
}

/**
 * Story-only: gives an element the small-screen values of the design tokens. The tokens take them
 * from the width of the viewport (`@media (width < …)` on `:root`), so a mobile nav shown on a wide
 * screen would otherwise keep the desktop values.
 */
const applyMobileTokens = (element: HTMLElement, width = 320) => {
  const found: [number, CSSStyleDeclaration][] = [];

  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRule[];

    try {
      rules = Array.from(sheet.cssRules);
    } catch {
      continue;
    }

    for (const rule of rules) {
      const limit =
        rule instanceof CSSMediaRule &&
        /width\s*<\s*([\d.]+)rem/.exec(rule.conditionText);

      if (!limit || width >= Number(limit[1]) * 16) {
        continue;
      }

      for (const inner of Array.from((rule as CSSMediaRule).cssRules)) {
        if (
          inner instanceof CSSStyleRule &&
          inner.selectorText.includes(":root")
        ) {
          found.push([Number(limit[1]), inner.style]);
        }
      }
    }
  }

  // The widest breakpoint first, so a narrower one overrides it, as in the cascade.
  found
    .sort((a, b) => b[0] - a[0])
    .forEach(([, style]) =>
      Array.from(style)
        .filter((name) => name.startsWith("--"))
        .forEach((name) =>
          element.style.setProperty(name, style.getPropertyValue(name)),
        ),
    );
};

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
    applyMobileTokens(
      inject<ElementRef<HTMLElement>>(ElementRef).nativeElement,
    );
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
  dropdownTextSize: "default" | "small";
  dropdownDivided: boolean;
  dropdownShowTitle: boolean;
  headerSeparator: boolean;
  footerSticky: boolean;
  footerCollapsedIcon: string;
  groupTitleIcon: string;
  footerCollapsedCaret: boolean;
  toggleShowLabel: boolean;
  toggleLabel: string;
  showHeader: boolean;
  showFooter: boolean;
};

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-Ready-2.115.107?node-id=6380-61718&m=dev" target="_BLANK">Figma ↗</a><br/>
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
        SideNavStoryCollapsedDirective,
        SideNavStoryMobileDirective,
        SideNavStoryOpenDirective,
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
    density: {
      description:
        "Density of the navigation items on desktop: `default` (72px), `medium` (56px) or `compact` (40px). The mobile menu has a density of its own.",
      control: "radio",
      options: ["default", "medium", "compact"],
      table: {
        category: "sidenav",
        type: {
          summary: "SideNavDensity",
          detail: "default \nmedium \ncompact",
        },
        defaultValue: { summary: "default" },
      },
    },
    textSize: {
      description:
        "Text size of the navigation items on desktop: `default` (16px) or `small` (14px). `small` applies to the `medium` and `compact` density only.",
      control: "radio",
      options: ["default", "small"],
      table: {
        category: "sidenav",
        type: { summary: "SideNavTextSize", detail: "default \nsmall" },
        defaultValue: { summary: "default" },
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
    collapsedIconsOnly: {
      description: "Show icons only while collapsed, without the item labels.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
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
    tooltipDelay: {
      description:
        "Time in ms the pointer has to stay on an item of the collapsed rail before its tooltip opens. Keyboard focus opens it right away.",
      control: "radio",
      options: [0, 100, 200, 300],
      table: {
        category: "sidenav",
        type: { summary: "0 | 100 | 200 | 300" },
        defaultValue: { summary: "300" },
      },
    },
    showSecondaryOverlay: {
      description:
        "Dims the page behind an open secondary sidenav; without it, a click on the page closes the secondary sidenav only if it moves focus there.",
      control: "boolean",
      table: {
        category: "sidenav",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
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
        defaultValue: { summary: "undefined", detail: "follows `selected`" },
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
    dropdownTextSize: {
      name: "textSize",
      description:
        "Text size of the items when they show in a secondary sidenav (on the collapsed rail, or a 3rd level).",
      control: "radio",
      options: ["default", "small"],
      table: {
        category: "sidenav-dropdown",
        type: {
          summary: "SideNavSecondaryTextSize",
          detail: "default \nsmall",
        },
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
    dropdownShowTitle: {
      name: "showTitle",
      description:
        "Show the parent's name as the title of the secondary sidenav, whether or not the parent has its own page.",
      control: "boolean",
      table: {
        category: "sidenav-dropdown",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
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
    showHeader: {
      description:
        "Story only: render a `div[tedi-sidenav-header]` with a logo; the `sidenav-header` control applies to it.",
      control: "boolean",
      table: {
        category: "story-only",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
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
    headerSeparator: {
      name: "separator",
      description: "Draws a line below the header.",
      control: "boolean",
      table: {
        category: "sidenav-header",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    footerSticky: {
      name: "sticky",
      description:
        "Keep the footer in view at the bottom while a long menu scrolls. Takes a value per breakpoint too, e.g. `{ xs: false, lg: true }` for sticky on desktop only.",
      control: "boolean",
      table: {
        category: "sidenav-footer",
        type: {
          summary: "BreakpointInput<boolean>",
          detail:
            "boolean | { xs: boolean; sm?: boolean; md?: boolean; lg?: boolean; xl?: boolean; xxl?: boolean }",
        },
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

// The inputs of `nav[tedi-sidenav]`. Stories that bind only these show only these controls.
const navInputs: (keyof SideNavComponent)[] = [
  "ariaLabel",
  "divided",
  "density",
  "textSize",
  "collapsible",
  "defaultCollapsed",
  "collapsedIconsOnly",
  "showMobileHeadingIcon",
  "tooltipDelay",
  "showSecondaryOverlay",
  "desktopBreakpoint",
  "backToMainMenuLabel",
  "backToParentMenuLabel",
];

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
  <li tedi-sidenav-item icon="event" href="#">Saatekirjad</li>
  <li tedi-sidenav-item icon="medication" href="#">Retseptid</li>
`;

const trailingItems = `
  <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
  <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
  <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid</li>
  <li tedi-sidenav-item icon="business_center" href="#">Töövõime</li>
  <li tedi-sidenav-item icon="credit_card" href="#">Raviarved</li>
  <li tedi-sidenav-item icon="settings" href="#">Minu seaded</li>
`;

const healthHistory = `
  <li tedi-sidenav-item icon="account_circle"${"$LINK"}>
    Tervise ajalugu
    <ul tedi-sidenav-dropdown>
      <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
      <li tedi-sidenav-dropdown-item href="#">Haiguslugu</li>
    </ul>
  </li>
`;

const healthHistoryGroups = (
  parentLink: boolean,
  textSize: "default" | "small" = "default",
) => `
  <li tedi-sidenav-item icon="account_circle"${parentLink ? ' href="#"' : ""}>
    Tervise ajalugu
    <ul tedi-sidenav-dropdown textSize="${textSize}">
      <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
      <li tedi-sidenav-dropdown-item${parentLink ? ' href="#"' : ""}>
        Haiguslugu
        <ul tedi-sidenav-dropdown-list textSize="${textSize}">
          <li tedi-sidenav-dropdown-item href="#">2026</li>
          <li tedi-sidenav-dropdown-item href="#">2025</li>
        </ul>
      </li>
    </ul>
  </li>
`;

const collapsedItems = (parentLink: boolean, settings = "") => `
  <li tedi-sidenav-item icon="dashboard" href="#" collapsedLabel="Töölaud">Minu töölaud</li>
  <li tedi-sidenav-item icon="event" href="#">Saatekirjad</li>
  <li tedi-sidenav-item icon="medication" href="#">Retseptid</li>
  ${healthHistoryGroups(parentLink)}
  <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
  <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
  <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid</li>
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

// The property and state tables show the desktop nav. Below "lg", where the nav is the mobile
// one by default, a note replaces them: a desktop nav squeezed onto a small screen would take the
// mobile menu's token values and show a state that does not exist in the product.
const desktopOnly = (
  content: string,
  note = "This story shows the desktop side navigation. Open it on a screen at least 62rem wide (992px at a 16px base font size).",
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

    .tedi-sidenav-variations--next {
      margin-top: var(--layout-grid-gutters-16);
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
      font-size: var(--body-regular-size);
      color: var(--general-text-secondary);
      white-space: nowrap;
    }

    .tedi-sidenav-variations__body {
      flex: 1;
      padding-bottom: var(--layout-grid-gutters-16);
    }

    .tedi-sidenav-variations__body > .tedi-sidenav {
      min-height: 100%;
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

    .tedi-sidenav-table {
      display: grid;
      grid-template-columns: minmax(8rem, 200px) repeat(2, minmax(max-content, 1fr));
      overflow-x: auto;
      background: var(--general-surface-primary);
      border: var(--tedi-borders-01) solid var(--general-border-primary);
      border-radius: var(--card-radius-rounded);
    }

    .tedi-sidenav-table__head,
    .tedi-sidenav-table__cell {
      display: flex;
      align-items: center;
      padding: var(--layout-grid-gutters-08) var(--layout-grid-gutters-16);
      border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
    }

    .tedi-sidenav-table__head {
      font-size: var(--body-regular-size);
      color: var(--general-text-secondary);
      border-bottom-width: var(--tedi-borders-02);
    }

    .tedi-sidenav-table__cell {
      align-items: flex-start;
      padding-block: var(--layout-grid-gutters-16);
    }

    .tedi-sidenav-table__cell--center {
      align-items: center;
    }

    .tedi-sidenav-table__cell:nth-last-child(-n + 3) {
      border-bottom: 0;
    }

    .tedi-sidenav-table .tedi-sidenav {
      min-height: 640px;
    }

    /* One column of examples: each row shows its navs side by side at their own height. */
    .tedi-sidenav-table--group-title {
      grid-template-columns: minmax(8rem, 200px) minmax(max-content, 1fr);
    }

    .tedi-sidenav-table--group-title .tedi-sidenav-table__cell {
      gap: var(--layout-grid-gutters-32);
    }

    .tedi-sidenav-table--group-title .tedi-sidenav-table__cell:nth-last-child(3) {
      border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
    }

    .tedi-sidenav-table--group-title .tedi-sidenav {
      min-height: auto;
    }

    .tedi-sidenav-table .tedi-sidenav.tedi-sidenav--mobile {
      position: static;
      display: flex;
      width: 320px;
      max-width: 100%;
      min-height: auto;
    }

    /* The example names are longer than the density ones. */
    .tedi-sidenav-table--footer {
      grid-template-columns: minmax(8rem, 280px) repeat(2, minmax(max-content, 1fr));
    }

    /* The desktop and the mobile nav of a row share its height. */
    .tedi-sidenav-table--footer .tedi-sidenav-table__cell:not(.tedi-sidenav-table__cell--center) {
      align-items: stretch;
    }

    .tedi-sidenav-table--footer .tedi-sidenav.tedi-sidenav--mobile {
      min-height: 640px;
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
  <li tedi-sidenav-item icon="account_circle" href="#">Tervise ajalugu</li>
  ${trailingItems}
`;

const variationNav = (
  label: string,
  header: string,
  footer: string,
  collapsible = false,
  density: "default" | "medium" | "compact" = "default",
  divided = true,
  items = standardItems,
  height = "640px",
  textSize: "default" | "small" = "default",
  headerInputs = "",
) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${label}"
      [collapsible]="${collapsible}"
      [divided]="${divided}"
      density="${density}"
      textSize="${textSize}"
      ${height === "auto" ? "" : 'class="tedi-sidenav-variation-nav--tall"'}
    >
      ${header ? `<div tedi-sidenav-header ${headerInputs}>${header}</div>` : ""}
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

type DensityRow = "default" | "medium" | "compact" | "mobile";

const densityNav = (density: DensityRow, textSize: "default" | "small") => `
  <div ${density === "mobile" ? "tedi-sidenav-story-mobile" : "tedi-sidenav-story-scope"} class="tedi-sidenav-table__cell">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${density} density, ${textSize} text"
      ${density === "mobile" ? "" : `density="${density}" textSize="${textSize}"`}
    >
      <ul tedi-sidenav-list>
        ${standardItems}
      </ul>
    </nav>
  </div>
`;

const densityRow = (density: DensityRow, label: string) => `
  <div class="tedi-sidenav-table__cell tedi-sidenav-table__cell--center">
    <tedi-tag type="secondary">${label}</tedi-tag>
  </div>
  ${densityNav(density, "default")}
  ${
    density === "medium" || density === "compact"
      ? densityNav(density, "small")
      : '<div class="tedi-sidenav-table__cell tedi-sidenav-table__cell--center">–</div>'
  }
`;

const secondaryTextSizeItems = (textSize: "default" | "small") =>
  leadingItems + healthHistoryGroups(false, textSize) + trailingItems;

const logInItems = `
  <li tedi-sidenav-item icon="event" href="#">Broneeringud</li>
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

const groupTitleRow = (label: string, title: string, collapsed = false) => {
  const items = `
    <li tedi-sidenav-item icon="event" href="#">Saatekirjad</li>
    <li tedi-sidenav-item icon="medication" href="#">Retseptid</li>`;
  const nav = (position: string, leading: string) => `
    <div tedi-sidenav-story-scope>
      <nav
        tedi-sidenav
        ariaLabel="${label}, ${position}"
        [collapsible]="${collapsed}"
        [defaultCollapsed]="${collapsed}"
        [divided]="false"
        density="compact"
      >
        <ul tedi-sidenav-list>
          ${leading}${title}${items}
        </ul>
      </nav>
    </div>`;

  return `
    <div class="tedi-sidenav-table__cell tedi-sidenav-table__cell--center">
      <tedi-tag type="secondary">${label}</tedi-tag>
    </div>
    <div class="tedi-sidenav-table__cell">
      ${nav("first", "")}
      ${nav("after an item", `<li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>`)}
    </div>`;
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
      density="compact"
      textSize="small"
    >
      <ul tedi-sidenav-list>
        <li tedi-sidenav-group-title>Tervis</li>
        <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
        <li tedi-sidenav-item icon="account_circle" href="#">Minu andmed</li>
        <li tedi-sidenav-item icon="event" href="#">Saatekirjad</li>
        <li tedi-sidenav-item icon="medication" href="#">Retseptid</li>
        <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
        <li tedi-sidenav-item icon="vaccines" href="#">Vaktsineerimine</li>
        <li tedi-sidenav-item icon="content_paste" href="#">Tervisetõendid</li>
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
  "Tervise ajalugu": "Ajalugu",
  "Hammaste tervis": "Hambad",
  Vaktsineerimine: "Vaktsiinid",
  Tervisetõendid: "Tõendid",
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

To test the mobile layout, resize the window or use Storybook's viewport tools; toggle the drawer with \`button[tedi-sidenav-toggle]\`. The stories that show the desktop nav's properties and states need a screen at least 62rem wide (992px at a 16px base font size); on a smaller one they show a note instead.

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
    density: "default",
    textSize: "default",
    collapsible: false,
    defaultCollapsed: false,
    collapsedIconsOnly: false,
    showMobileHeadingIcon: false,
    tooltipDelay: 300,
    showSecondaryOverlay: true,
    desktopBreakpoint: "lg",
    itemSelected: false,
    itemIcon: "account_circle",
    itemHref: "",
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
    dropdownTextSize: "default",
    dropdownDivided: false,
    dropdownShowTitle: true,
    showHeader: false,
    headerSeparator: true,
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
    // `showHeader` and `showFooter` are story-only switches for the header and the footer their
    // controls apply to.
    // `defaultCollapsed` and `defaultOpen` are read once, so a change renders the nav again with
    // its own service.
    template: `
      @for (initial of [defaultCollapsed + "|" + itemDefaultOpen]; track initial) {
        <div tedi-sidenav-story-scope>
          ${storyLayout(
            `
      <nav tedi-sidenav ${argsToTemplate(args, { include: navInputs })}>
        @if (showHeader) {
          <div tedi-sidenav-header [separator]="headerSeparator">${headerLogo}</div>
        }
        <ul tedi-sidenav-list>
          <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
          <li tedi-sidenav-item icon="event" href="#">Saatekirjad</li>
          <li tedi-sidenav-item icon="medication" href="#">Retseptid</li>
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
            Tervise ajalugu
            <ul tedi-sidenav-dropdown [textSize]="dropdownTextSize" [divided]="dropdownDivided" [showTitle]="dropdownShowTitle">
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
                <ul tedi-sidenav-dropdown-list [textSize]="dropdownTextSize" [divided]="dropdownDivided" [showTitle]="dropdownShowTitle">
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
    controls: { include: navInputs },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "The 2nd level's parent (\"Tervise ajalugu\") is a group title. On desktop the whole row expands its subitems inline; on mobile it drills into its own view, with the parent as the view's heading.",
      },
    },
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
    controls: { include: navInputs },
    chromatic: { disableSnapshot: true },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 2nd level\'s parent ("Tervise ajalugu") has its own page. On desktop it stays a link and a separate arrow button expands its subitems inline; on mobile it drills into its own view, with the parent link as the first row.',
      },
    },
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
    controls: { include: navInputs },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 3rd level\'s parent ("Tervise ajalugu" → "Haiguslugu") is a group title; it decides how the 3rd level opens. On desktop the whole row opens it in a secondary sidenav beside the nav; on mobile it drills into its own view.',
      },
    },
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
    controls: { include: navInputs },
    chromatic: { disableSnapshot: true },
    layout: "fullscreen",
    docs: {
      description: {
        story:
          'The 3rd level\'s parent ("Tervise ajalugu" → "Haiguslugu") has its own page; it decides how the 3rd level opens. On desktop it stays a link and a separate › button opens the 3rd level in a secondary sidenav; on mobile the whole row drills into its own view, with the parent link as the first row.',
      },
    },
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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

/**
 * `density` sets the height of the items and `textSize` the size of their text. Small text is
 * for the `medium` and `compact` density. The mobile menu has a density of its own.
 */
export const Density: StoryObj<SideNavComponent> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-table">
        <div class="tedi-sidenav-table__head">Density</div>
        <div class="tedi-sidenav-table__head">Text size – Default</div>
        <div class="tedi-sidenav-table__head">Text size – Small</div>
        ${densityRow("default", "Default")}
        ${densityRow("medium", "Medium")}
        ${densityRow("compact", "Compact")}
        ${densityRow("mobile", "Mobile")}
      </div>
      `)}
    `,
  }),
};

/**
 * A `collapsible` nav collapses to a rail of icons with labels. A label that doesn't fit is
 * truncated, and the full label shows in the hover tooltip. `collapsedLabel` gives an item a
 * shorter label for the rail. With `[collapsedIconsOnly]="true"` the rail shows icons only.
 */
export const Collapsed: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${collapsedNav("False", false, standardItems, "", 'density="medium" [divided]="false"')}
        ${collapsedNav("True", true, standardItems, "")}
        ${collapsedNav("True, collapsedIconsOnly", true, standardItems, "", '[collapsedIconsOnly]="true"')}
        ${collapsedNav("With collapsedLabel", true, shortLabelItems, "")}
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
    controls: { include: navInputs },
    layout: "fullscreen",
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
    controls: { include: navInputs },
    layout: "fullscreen",
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
 * slot below them for your own content (e.g. a role or organisation switch). `separator` draws
 * the line below the header. While collapsed, the header is hidden and the floating collapse
 * button expands the nav again.
 *
 * Use the sidenav header only when the page has no
 * <a href="./?path=/docs/tedi-ready-layout-header--docs" target="_top">Header</a> component.
 * With a Header on the page, the logo belongs there.
 */
export const Header: StoryObj<SideNavStoryArgs> = {
  args: {
    headerSeparator: true,
  },
  render: (args) => {
    // Short labels, so the items read well when a reader collapses an example.
    const headerNav = (label: string, header: string, headerInputs = "") =>
      variationNav(
        label,
        header,
        footerUserMenuCollapsible,
        true,
        "medium",
        false,
        shortLabelItems,
        "640px",
        "default",
        headerInputs,
      );

    return {
      props: args,
      template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${headerNav("Logo", headerLogo, '[separator]="headerSeparator"')}
        ${headerNav("Logo and slot", headerLogo + headerSlot)}
      </div>
      <div class="tedi-sidenav-variations tedi-sidenav-variations--next">
        ${headerNav("Separator = True", headerLogo)}
        ${headerNav("Separator = False", headerLogo, '[separator]="false"')}
      </div>
      `)}
    `,
    };
  },
};

type FooterExample = {
  label: string;
  footer: string;
  collapsed?: string;
  items?: string;
  compact?: boolean;
};

const footerIconButton = (icon: string, label: string) => `
  <tedi-tooltip>
    <tedi-tooltip-trigger>
      <button tedi-button variant="neutral-inverted" aria-label="${label}">
        <tedi-icon name="${icon}" [size]="18" />
      </button>
    </tedi-tooltip-trigger>
    <tedi-tooltip-content>${label}</tedi-tooltip-content>
  </tedi-tooltip>
`;

const footerButton = (label: string, icon: string) => `
  <button tedi-button variant="neutral-inverted">
    <tedi-icon name="${icon}" [size]="18" />
    ${label}
  </button>
`;

const footerExamples: FooterExample[] = [
  {
    label: "Log in",
    footer: `<div>${footerButton("Logi sisse", "login")}</div>`,
    collapsed: `<button tedi-sidenav-footer-collapsed icon="login">Sisene</button>`,
    items: logInItems,
  },
  {
    label: "Profile",
    footer: `<div>${footerUserMenu}</div>`,
    collapsed: footerUserCollapsed,
  },
  {
    label: "User and settings",
    footer: `
      <div class="flex justify-content-between align-items-center">
        ${footerUserMenu}
        ${footerIconButton("settings", "Seaded")}
      </div>`,
    collapsed: footerUserCollapsed,
  },
  {
    label: "Language",
    footer: `
      <div>
        <button tedi-button variant="neutral-inverted" aria-label="EN, keel: English">
          EN
          <tedi-icon name="expand_more" [size]="18" />
        </button>
      </div>`,
    collapsed: `<button tedi-sidenav-footer-collapsed icon="language" [caret]="true" aria-label="EN, keel: English">EN</button>`,
  },
  {
    label: "Admin",
    footer: `
      <div class="flex flex-column align-items-start">
        <div tedi-sidenav-group-title>Halda</div>
        ${footerButton("Seaded", "settings")}
        ${footerButton("Minu andmed", "account_circle")}
      </div>`,
    collapsed: `<button tedi-sidenav-footer-collapsed icon="settings" [caret]="true">Admin</button>`,
    items: slotItems,
    compact: true,
  },
  {
    label: "User and log out",
    footer: `
      <div class="flex justify-content-between align-items-center">
        ${footerButton("Mari Maasikas", "account_circle")}
        ${footerIconButton("logout", "Logi välja")}
      </div>`,
    collapsed: `<button tedi-sidenav-footer-collapsed icon="account_circle" aria-label="Mari Maasikas">Mari</button>`,
  },
  {
    label: "Help and log out",
    footer: `
      <div class="flex flex-column align-items-start">
        ${footerButton("Abi", "help")}
        ${footerButton("Logi välja", "logout")}
      </div>`,
    collapsed: `<button tedi-sidenav-footer-collapsed icon="logout">Välju</button>`,
    items: slotItems,
    compact: true,
  },
];

const footerNav = (example: FooterExample, mobile: boolean) => {
  const desktopInputs = `[collapsible]="true" [divided]="false" density="${example.compact ? "compact" : "medium"}"`;

  return `
  <div ${mobile ? "tedi-sidenav-story-mobile" : "tedi-sidenav-story-scope"} class="tedi-sidenav-table__cell">
    <nav
      tedi-sidenav
      ariaLabel="Main navigation, ${example.label}, ${mobile ? "mobile" : "desktop"}"
      ${mobile ? (example.compact ? '[divided]="false"' : "") : desktopInputs}
    >
      <div tedi-sidenav-header>${headerLogo}</div>
      <ul tedi-sidenav-list>
        ${example.items ?? standardItems}
      </ul>
      <div tedi-sidenav-footer>
        ${example.footer}
        ${mobile ? "" : (example.collapsed ?? "")}
      </div>
    </nav>
  </div>
`;
};

/**
 * `div[tedi-sidenav-footer]` is pinned below the menu, on the desktop and the mobile nav. While
 * collapsed, it shows only its `[tedi-sidenav-footer-collapsed]` rail item, or is hidden without
 * one. Collapse a desktop example to see its rail item.
 *
 * Use the sidenav footer only when the page has no
 * <a href="./?path=/docs/tedi-ready-layout-header--docs" target="_top">Header</a> component.
 * With a Header on the page, the user actions belong there.
 */
export const Footer: StoryObj<SideNavComponent> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(
        `
      <div class="tedi-sidenav-table tedi-sidenav-table--footer">
        <div class="tedi-sidenav-table__head">Example</div>
        <div class="tedi-sidenav-table__head">Desktop</div>
        <div class="tedi-sidenav-table__head">Mobile</div>
        ${footerExamples
          .map(
            (example) => `
        <div class="tedi-sidenav-table__cell tedi-sidenav-table__cell--center">
          <tedi-tag type="secondary">${example.label}</tedi-tag>
        </div>
        ${footerNav(example, false)}
        ${footerNav(example, true)}`,
          )
          .join("")}
      </div>
      `,
        "These examples are shown side by side. Open this story on a screen at least 62rem wide (992px at a 16px base font size).",
      )}
    `,
  }),
};

/**
 * `divided` draws a line between the first-level items. Subitems have no lines either way.
 */
export const Divided: StoryObj<SideNavComponent> = {
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-variations">
        ${variationNav("True", "", "", false, "default", true, leadingItems + healthHistory.replace("$LINK", ' [defaultOpen]="true"') + trailingItems, "auto")}
        ${variationNav("False", "", "", false, "default", false, leadingItems + healthHistory.replace("$LINK", ' [defaultOpen]="true"') + trailingItems, "auto")}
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
    groupTitleIcon: "stethoscope",
  },
  render: (args) => {
    const groupTitle = `<li tedi-sidenav-group-title>Tervis</li>`;

    return {
      props: args,
      template: `
      ${variationStyles}
      ${desktopOnly(`
      <div class="tedi-sidenav-table tedi-sidenav-table--group-title">
        <div class="tedi-sidenav-table__head">Sidenav type</div>
        <div class="tedi-sidenav-table__head">Component</div>
        ${groupTitleRow("Default", groupTitle)}
        ${groupTitleRow("Has icon", `<li tedi-sidenav-group-title [icon]="groupTitleIcon">Tervis</li>`)}
        ${groupTitleRow(
          "Has info button",
          `<li tedi-sidenav-group-title>
            Tervis
            <tedi-info-tooltip color="inverted">Tervisega seotud teenused</tedi-info-tooltip>
          </li>`,
        )}
        ${groupTitleRow("Collapsed", groupTitle, true)}
      </div>
      `)}
    `,
    };
  },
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
 * its own page and leads the view. The mobile menus are laid out in place: without the icon on
 * the left and with it on the right. Open "Tervise ajalugu" on each to compare. It is a group
 * title in the first table and has its own page in the second.
 */
export const MobileHeadingIcon: StoryObj<SideNavComponent> = {
  name: "Mobile heading icon",
  render: () => {
    const mobileNav = (
      parent: string,
      showIcon: boolean,
      parentLink: boolean,
    ) => `
      <div tedi-sidenav-story-mobile class="tedi-sidenav-variations__cell tedi-sidenav-mobile-demo">
        <div class="tedi-sidenav-variations__label">${showIcon ? "With icon" : "Without icon"}</div>
        <div class="tedi-sidenav-variations__body">
          <nav tedi-sidenav ariaLabel="${parent}, ${showIcon ? "with icon" : "without icon"}" [showMobileHeadingIcon]="${showIcon}">
            <ul tedi-sidenav-list>
              <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
              ${healthHistory.replace("$LINK", parentLink ? ' href="#"' : "")}
              <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
            </ul>
          </nav>
        </div>
      </div>`;

    // One table per parent type: `showMobileHeadingIcon` off on the left, on on the right.
    const mobileTable = (parent: string, parentLink: boolean) => `
        <h4 tedi-text modifiers="h4" class="tedi-sidenav-mobile-demo__title">${parent}</h4>
        <div class="tedi-sidenav-variations">
          ${mobileNav(parent, false, parentLink)}
          ${mobileNav(parent, true, parentLink)}
        </div>`;

    return {
      template: `
        ${variationStyles}
        <style>
          .tedi-sidenav-mobile-demo__title {
            margin-bottom: var(--layout-grid-gutters-08);
          }

          .tedi-sidenav-variations + .tedi-sidenav-mobile-demo__title {
            margin-top: var(--layout-grid-gutters-24);
          }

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
        ${mobileTable("Parent is a group title", false)}
        ${mobileTable("Parent has its own page", true)}
          `,
          "These examples are shown side by side. Open this story on a screen at least 62rem wide (992px at a 16px base font size).",
        )}
      `,
    };
  },
};

/**
 * Text size of the items in a secondary sidenav comes from the `textSize` of their
 * `ul[tedi-sidenav-dropdown]` (and `ul[tedi-sidenav-dropdown-list]` for a 3rd level):
 * `default` (16px) or `small` (14px). Open "Tervise ajalugu" on one rail, then on the
 * other, to compare: only one secondary sidenav is open at a time.
 * The mobile nav has no secondary sidenav, so the story needs a screen at least 62rem wide
 * (992px at a 16px base font size).
 */
export const SecondaryItemTextSize: StoryObj<SideNavComponent> = {
  name: "Secondary item text size",
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      ${variationStyles}
      ${desktopOnly(
        `
      <div class="tedi-sidenav-variations">
        ${collapsedNav("Default", true, secondaryTextSizeItems("default"), "")}
        ${collapsedNav("Small", true, secondaryTextSizeItems("small"), "")}
      </div>
        `,
        "The mobile nav has no secondary sidenav. Open this story on a screen at least 62rem wide (992px at a 16px base font size).",
      )}
    `,
  }),
};

// A collapsed nav's item with its secondary sidenav open, laid out in place. The rail itself is
// hidden.
const secondaryPanel = (
  label: string,
  rows: string,
  { parentLink = false, showTitle = true } = {},
) => `
  <div tedi-sidenav-story-scope class="tedi-sidenav-variations__cell">
    <div class="tedi-sidenav-variations__label">${label}</div>
    <div class="tedi-sidenav-variations__body">
      <nav
        tedi-sidenav
        ariaLabel="Secondary sidenav, ${label}"
        [collapsible]="true"
        [defaultCollapsed]="true"
        [showSecondaryOverlay]="false"
        class="tedi-sidenav-secondary-example"
      >
        <ul tedi-sidenav-list>
          <li tedi-sidenav-item icon="account_circle"${parentLink ? ' href="#"' : ""}>
            Tervise ajalugu
            <ul tedi-sidenav-dropdown tedi-sidenav-story-open [showTitle]="${showTitle}">
              ${rows}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  </div>
`;

const secondaryRows = `
  <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
  <li tedi-sidenav-dropdown-item href="#">Haiguslugu</li>
`;

// With `parentLink`, "Haiguslugu" has its own page too.
const secondaryRowsNested = (parentLink = false) => `
  <li tedi-sidenav-dropdown-item href="#">Eelmised retseptid</li>
  <li tedi-sidenav-dropdown-item${parentLink ? ' href="#"' : ""} tedi-sidenav-story-open>
    Haiguslugu
    <ul tedi-sidenav-dropdown-list>
      <li tedi-sidenav-dropdown-item href="#">2026</li>
      <li tedi-sidenav-dropdown-item href="#">2025</li>
    </ul>
  </li>
`;

/**
 * On the collapsed rail a parent with its own page leads its panel with its link, and
 * `[showTitle]="false"` leaves out the title either way. The panels are laid out in place; open the
 * real ones on the Collapsed and Third level stories.
 */
export const SecondarySidenav: StoryObj<SideNavComponent> = {
  name: "Secondary sidenav",
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      ${variationStyles}
      <style>
        .tedi-sidenav.tedi-sidenav-secondary-example {
          width: var(--navigation-vertical-item-width-default);
          min-height: auto;
          background: transparent;
        }

        /* The rail: its collapse button and the item's own button. */
        .tedi-sidenav-secondary-example ::ng-deep .tedi-sidenav__collapse,
        .tedi-sidenav-secondary-example ::ng-deep .tedi-sidenav-item > :not(.tedi-sidenav-dropdown-wrapper) {
          display: none;
        }

        .tedi-sidenav-secondary-example ::ng-deep .tedi-sidenav-dropdown-wrapper--secondary.tedi-sidenav-dropdown-wrapper--open {
          position: static;
          width: 100%;
          min-height: 22.5rem;
        }
      </style>
      ${desktopOnly(`
      <h3 tedi-text modifiers="h4">Subitems</h3>
      <div class="tedi-sidenav-variations">
        ${secondaryPanel("Without subitems", secondaryRows)}
        ${secondaryPanel("With subitems", secondaryRowsNested())}
        ${secondaryPanel("Parent is clickable", secondaryRowsNested(true), { parentLink: true })}
      </div>
      <h3 tedi-text modifiers="h4" class="tedi-sidenav-variations--next">Show title</h3>
      <div class="tedi-sidenav-variations">
        ${secondaryPanel("True", secondaryRows)}
        ${secondaryPanel("False", secondaryRows, { showTitle: false })}
      </div>
      `)}
    `,
  }),
};

/**
 * The states of the nav's parts: a first-level item by type (a parent
 * with its own page has separate states for its link and its arrow button), a subitem, an
 * item on the collapsed rail, a secondary sidenav item and the mobile toggle. Hover, active and focus are forced here; try them on the Default story.
 */
export const ItemStates: StoryObj<SideNavComponent> = {
  name: "States",
  parameters: {
    controls: { disable: true },
    pseudo: {
      hover: [
        '[data-state="Hover"] .tedi-sidenav-item__trigger',
        '[data-state="Hover"] .tedi-sidenav-dropdown-item',
        '.tedi-sidenav-dropdown-item[data-state="Hover"]',
        '[data-toggle="Hover"] .tedi-sidenav-toggle',
        '[data-link="hover"] a.tedi-sidenav-item__title',
        '[data-button="hover"] .tedi-sidenav-item__caret-button',
        '[data-sublink="hover"] > .tedi-sidenav-dropdown-parent__row > a.tedi-sidenav-dropdown-item__trigger',
        '[data-subbutton="hover"] > .tedi-sidenav-dropdown-parent__row > .tedi-sidenav-dropdown-parent__toggle',
        '[data-arrow="hover"] > .tedi-sidenav-dropdown-parent__toggle',
      ],
      active: [
        '[data-toggle="Active"] .tedi-sidenav-toggle',
        '[data-button="active"] .tedi-sidenav-item__caret-button',
        '[data-subbutton="active"] > .tedi-sidenav-dropdown-parent__row > .tedi-sidenav-dropdown-parent__toggle',
        '[data-arrow="active"] > .tedi-sidenav-dropdown-parent__toggle',
      ],
      focusVisible: [
        '[data-link="focus"] a.tedi-sidenav-item__title',
        '[data-button="focus"] .tedi-sidenav-item__caret-button',
        '[data-sublink="focus"] > .tedi-sidenav-dropdown-parent__row > a.tedi-sidenav-dropdown-item__trigger',
        '[data-subbutton="focus"] > .tedi-sidenav-dropdown-parent__row > .tedi-sidenav-dropdown-parent__toggle',
        '[data-arrow="focus"] > .tedi-sidenav-dropdown-parent__toggle',
        '[data-state="Focus"] .tedi-sidenav-item__title',
        '[data-state="Focus"] a.tedi-sidenav-dropdown-item__trigger',
        '[data-state="Focus"] .tedi-sidenav-dropdown-parent__row--trigger',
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
      navInputs = "",
    ) => `
      <div tedi-sidenav-story-scope ${state.includes("=") ? state : state ? `data-state="${state}"` : ""}>
        <nav
          tedi-sidenav
          ariaLabel="${label}"
          [divided]="false"
          ${navInputs}
          ${collapsed ? '[collapsible]="true" [defaultCollapsed]="true"' : ""}
          class="tedi-sidenav-states__nav${collapsed ? "" : " tedi-sidenav-states__nav--expanded"}"
        >
          <ul tedi-sidenav-list>${item}</ul>
        </nav>
      </div>`;
    const subitems = `
      <ul tedi-sidenav-dropdown>
        <li tedi-sidenav-dropdown-item href="#">Minu tervis</li>
      </ul>`;
    const item = (state: string) => [
      `<li tedi-sidenav-item icon="event" href="#"${selected(state)}>Minu tervis</li>`,
      `<li tedi-sidenav-item icon="event"${selected(state)} [defaultOpen]="false">Minu tervis${subitems}</li>`,
      `<li tedi-sidenav-item icon="event" href="#"${selected(state)} [defaultOpen]="false">Minu tervis${subitems}</li>`,
    ];
    const densities = [
      ['density="default"'],
      ['density="medium"', 'density="medium" textSize="small"'],
      ['density="compact"', 'density="compact" textSize="small"'],
    ];
    type StateRow = { label: string; attrs?: string; selected?: boolean };
    const itemRows: StateRow[] = [
      { label: "Default" },
      { label: "Hover", attrs: "Hover" },
      { label: "Selected", selected: true },
      { label: "Focus", attrs: "Focus" },
    ];
    // A parent with its own page: the link and the arrow button have their own states.
    const splitRows: StateRow[] = [
      { label: "Default" },
      { label: "Hover", attrs: 'data-link="hover"' },
      { label: "Focus", attrs: 'data-link="focus"' },
      { label: "Selected", selected: true },
      { label: "Selected – Hover", attrs: 'data-link="hover"', selected: true },
      { label: "Selected – Focus", attrs: 'data-link="focus"', selected: true },
      { label: "Button hover", attrs: 'data-button="hover"' },
      { label: "Button active", attrs: 'data-button="active"' },
      { label: "Button focus", attrs: 'data-button="focus"' },
      {
        label: "Selected – Button hover",
        attrs: 'data-button="hover"',
        selected: true,
      },
      {
        label: "Selected – Button focus",
        attrs: 'data-button="focus"',
        selected: true,
      },
    ];
    const stateItem = (isSelected: boolean, type: number) =>
      item(isSelected ? "Selected" : "")[type];
    const densityTable = (title: string, rows: StateRow[], type: number) => `
      <h4 tedi-text modifiers="h4" class="tedi-sidenav-states__title">${title}</h4>
      <div class="tedi-sidenav-states tedi-sidenav-states--density">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Default (16 px)</div>
        <div class="tedi-sidenav-states__head">Medium (16 / 14 px)</div>
        <div class="tedi-sidenav-states__head">Compact (16 / 14 px)</div>
        ${rows
          .map(
            (row) => `
              <div class="tedi-sidenav-states__state">
                <div class="tedi-sidenav-states__tags">
                  ${row.label
                    .split(" – ")
                    .map(
                      (part) => `<tedi-tag type="secondary">${part}</tedi-tag>`,
                    )
                    .join("")}
                </div>
              </div>
              ${densities
                .map(
                  (inputs) => `
              <div class="tedi-sidenav-states__examples">
                ${inputs
                  .map((input) =>
                    nav(
                      `${title}, ${row.label}, ${input.replace(/"/g, "")}`,
                      row.attrs ?? "",
                      stateItem(row.selected === true, type),
                      false,
                      input,
                    ),
                  )
                  .join("")}
              </div>`,
                )
                .join("")}`,
          )
          .join("")}
      </div>`;
    const subitemState = (state: string, isTarget: boolean) =>
      isTarget ? ` data-state="${state}"${selected(state)}` : "";
    const subitem = (state: string, target: number) => `
      <li tedi-sidenav-item icon="account_circle" [defaultOpen]="true">
        Minu tervis
        <ul tedi-sidenav-dropdown>
          <li tedi-sidenav-dropdown-item href="#"${subitemState(state, target === 0)}>Minu tervis</li>
          <li tedi-sidenav-dropdown-item${subitemState(state, target === 1)}>
            Minu tervis
            <ul tedi-sidenav-dropdown-list>
              <li tedi-sidenav-dropdown-item href="#">2026</li>
            </ul>
          </li>
        </ul>
      </li>`;
    // A subitem parent with its own page: the link and the arrow button have their own states.
    const subitemSplitStates: Record<string, string> = {
      "Hover link": 'data-sublink="hover"',
      "Hover button": 'data-subbutton="hover"',
      "Focus link": 'data-sublink="focus"',
      "Focus button": 'data-subbutton="focus"',
      "Selected – Hover button": 'data-subbutton="hover" [selected]="true"',
      "Selected – Focus link": 'data-sublink="focus" [selected]="true"',
      "Selected – Focus button": 'data-subbutton="focus" [selected]="true"',
    };
    const splitSubitem = (attrs: string) => `
      <li tedi-sidenav-item icon="account_circle" [defaultOpen]="true">
        Minu tervis
        <ul tedi-sidenav-dropdown>
          <li tedi-sidenav-dropdown-item href="#" ${attrs}>
            Minu tervis
            <ul tedi-sidenav-dropdown-list>
              <li tedi-sidenav-dropdown-item href="#">2026</li>
            </ul>
          </li>
        </ul>
      </li>`;
    // The secondary sidenav's items by type: a link, a parent, and a parent with its own page.
    const secondaryNested = `
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#">2026</li>
      </ul>`;
    const secondaryItems = (attrs: string) => [
      `<li tedi-sidenav-dropdown-item href="#" ${attrs}>Minu tervis</li>`,
      `<li tedi-sidenav-dropdown-item ${attrs}>Minu tervis${secondaryNested}</li>`,
      `<li tedi-sidenav-dropdown-item href="#" ${attrs}>Minu tervis${secondaryNested}</li>`,
    ];
    // The panel is laid out in place; `row.attrs` is a state of the whole row or, with "=", of
    // the item's link or arrow button.
    const secondary = (row: StateRow, type: number, small: boolean) => {
      const attrs = row.attrs ?? "";
      const itemAttrs = `${attrs.includes("=") ? attrs : ""}${row.selected ? ' [selected]="true"' : ""}`;

      return `
      <div
        tedi-sidenav-story-collapsed
        class="tedi-sidenav tedi-sidenav--collapsed tedi-sidenav-states__secondary"
        ${attrs && !attrs.includes("=") ? `data-state="${attrs}"` : ""}
      >
        <div class="tedi-sidenav-dropdown-wrapper tedi-sidenav-dropdown-wrapper--secondary tedi-sidenav-dropdown-wrapper--open">
          <ul class="tedi-sidenav-dropdown tedi-sidenav-dropdown--open${small ? " tedi-sidenav-dropdown--small" : ""}">
            ${secondaryItems(itemAttrs)[type]}
          </ul>
        </div>
      </div>`;
    };
    const secondarySplitRows = splitRows.map((row) => ({
      ...row,
      attrs: row.attrs
        ?.replace("data-link", "data-sublink")
        .replace("data-button", "data-subbutton"),
    }));
    const tags = (label: string) => `
      <div class="tedi-sidenav-states__state">
        <div class="tedi-sidenav-states__tags">
          ${label
            .split(" – ")
            .map((part) => `<tedi-tag type="secondary">${part}</tedi-tag>`)
            .join("")}
        </div>
      </div>`;
    const secondaryTable = (title: string, rows: StateRow[], type: number) => `
      <h4 tedi-text modifiers="h4" class="tedi-sidenav-states__title">${title}</h4>
      <div class="tedi-sidenav-states tedi-sidenav-states--sizes">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Default (16 px)</div>
        <div class="tedi-sidenav-states__head">Small (14 px)</div>
        ${rows
          .map(
            (row) => `
              ${tags(row.label)}
              <div class="tedi-sidenav-states__examples">${secondary(row, type, false)}</div>
              <div class="tedi-sidenav-states__examples">${secondary(row, type, true)}</div>`,
          )
          .join("")}
      </div>`;
    // The arrow button on its own: on the nav (primary) and in the secondary sidenav.
    const arrow = (state: string, isSecondary: boolean) => {
      const attr =
        state === "Default"
          ? ""
          : `data-${isSecondary ? "arrow" : "button"}="${state.split(" ")[0].toLowerCase()}"${
              isSecondary && state.endsWith("selected")
                ? " data-arrow-selected"
                : ""
            }`;

      return isSecondary
        ? `
      <div tedi-sidenav-story-collapsed class="tedi-sidenav tedi-sidenav--collapsed tedi-sidenav-states__secondary tedi-sidenav-states__arrow">
        <div class="tedi-sidenav-dropdown-wrapper tedi-sidenav-dropdown-wrapper--secondary tedi-sidenav-dropdown-wrapper--open" ${attr}>
          <button type="button" class="tedi-sidenav-dropdown-parent__toggle" aria-label="${state}">
            <tedi-icon name="expand_more" class="tedi-sidenav-item__caret" color="inherit" />
          </button>
        </div>
      </div>`
        : `
      <div class="tedi-sidenav tedi-sidenav--medium tedi-sidenav-states__arrow" ${attr}>
        <div class="tedi-sidenav-item${state.endsWith("selected") ? " tedi-sidenav-item--selected" : ""}">
          <div class="tedi-sidenav-item__trigger">
            <button type="button" class="tedi-sidenav-item__caret-button" aria-label="${state}">
              <tedi-icon name="expand_more" class="tedi-sidenav-item__caret" color="white" />
            </button>
          </div>
        </div>
      </div>`;
    };
    const arrowTable = `
      <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">Side navigation collapse</h3>
      <div class="tedi-sidenav-states tedi-sidenav-states--sizes">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Primary</div>
        <div class="tedi-sidenav-states__head">Secondary</div>
        ${["Default", "Hover", "Active", "Focus", "Hover selected"]
          .map(
            (state) => `
              ${tags(state)}
              <div class="tedi-sidenav-states__examples">${arrow(state, false)}</div>
              <div class="tedi-sidenav-states__examples">${arrow(state, true)}</div>`,
          )
          .join("")}
      </div>`;
    const toggle = (state: string, showLabel: boolean) => `
      <div tedi-sidenav-story-mobile [mobileOpen]="${state === "Selected"}" data-toggle="${state}">
        <button tedi-sidenav-toggle [showLabel]="${showLabel}"></button>
      </div>`;
    const toggleTable = `
      <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">Side navigation toggle</h3>
      <div class="tedi-sidenav-states tedi-sidenav-states--sizes">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Show text = False</div>
        <div class="tedi-sidenav-states__head">Show text = True</div>
        ${["Default", "Hover", "Active", "Focus", "Selected"]
          .map(
            (state) => `
              ${tags(state)}
              <div class="tedi-sidenav-states__examples">${toggle(state, false)}</div>
              <div class="tedi-sidenav-states__examples">${toggle(state, true)}</div>`,
          )
          .join("")}
      </div>`;
    const table = (
      title: string,
      examples: (state: string) => string,
      tableStates = states,
    ) => `
      <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">${title}</h3>
      <div class="tedi-sidenav-states">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">Component</div>
        ${tableStates
          .map(
            (state) => `
              <div class="tedi-sidenav-states__state">
                <div class="tedi-sidenav-states__tags">
                  ${state
                    .split(" – ")
                    .map(
                      (part) => `<tedi-tag type="secondary">${part}</tedi-tag>`,
                    )
                    .join("")}
                </div>
              </div>
              <div class="tedi-sidenav-states__examples">${examples(state)}</div>`,
          )
          .join("")}
      </div>`;
    // The collapsed item with its label, and with the icon alone.
    const collapsedTable = `
      <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">Collapsed item</h3>
      <div class="tedi-sidenav-states tedi-sidenav-states--collapsed">
        <div class="tedi-sidenav-states__head">State</div>
        <div class="tedi-sidenav-states__head">With text</div>
        <div class="tedi-sidenav-states__head">Icon only</div>
        ${states
          .map(
            (state) => `
              <div class="tedi-sidenav-states__state">
                <div class="tedi-sidenav-states__tags">
                  <tedi-tag type="secondary">${state}</tedi-tag>
                </div>
              </div>
              ${["", '[collapsedIconsOnly]="true"']
                .map(
                  (input) => `
              <div class="tedi-sidenav-states__examples">
                ${nav(
                  `Collapsed ${state}${input ? ", icon only" : ""}`,
                  state,
                  item(state)[0],
                  true,
                  input,
                )}
              </div>`,
                )
                .join("")}`,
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

          .tedi-sidenav-states--density {
            grid-template-columns: minmax(6rem, 9.5rem) repeat(3, minmax(max-content, 1fr));
            overflow-x: auto;
          }

          .tedi-sidenav-states--density .tedi-sidenav-states__examples {
            justify-content: center;
            gap: var(--layout-grid-gutters-08);
          }

          .tedi-sidenav-states--sizes,
          .tedi-sidenav-states--collapsed {
            grid-template-columns: minmax(6rem, 9.5rem) repeat(2, minmax(max-content, 1fr));
            overflow-x: auto;
          }

          /* A secondary item is as wide as an item of the nav. */
          .tedi-sidenav-states--sizes
            .tedi-sidenav.tedi-sidenav--collapsed.tedi-sidenav-states__secondary:not(.tedi-sidenav-states__arrow) {
            width: 15rem;
          }

          /* The arrow button alone, in a piece of the nav or of the secondary sidenav. */
          .tedi-sidenav.tedi-sidenav-states__arrow,
          .tedi-sidenav.tedi-sidenav--collapsed.tedi-sidenav-states__secondary.tedi-sidenav-states__arrow {
            width: fit-content;
            min-height: auto;
          }

          .tedi-sidenav-states__arrow .tedi-sidenav-item__trigger,
          .tedi-sidenav-states__arrow .tedi-sidenav-dropdown-wrapper--secondary {
            padding: var(--layout-grid-gutters-16);
          }

          .tedi-sidenav-states__arrow .tedi-sidenav-item__caret-button {
            width: 1.5rem;
            height: 1.5rem;
          }

          /* In a nav item the icon sits at the end of its row; here it is centred in the button. */
          .tedi-sidenav-states__arrow .tedi-sidenav-item__caret {
            margin-left: 0;
          }

          .tedi-sidenav-states__arrow .tedi-sidenav-dropdown-parent__toggle {
            width: 1.5rem;
            height: 1.5rem;
            margin: 0;
          }

          /* The button alone has no selected item around it, so it takes that item's colours here. */
          .tedi-sidenav-states__arrow [data-arrow-selected] > .tedi-sidenav-dropdown-parent__toggle {
            color: var(--dropdown-item-active-text);
            background: var(--_sidenav-secondary-background-selected-hover);
          }

          .tedi-sidenav-states > * {
            padding: var(--layout-grid-gutters-12) var(--layout-grid-gutters-16);
            border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
          }

          .tedi-sidenav-states > .tedi-sidenav-states__head {
            font-size: var(--body-regular-size);
            color: var(--general-text-secondary);
            border-bottom-width: var(--tedi-borders-02);
          }

          .tedi-sidenav-states__state {
            display: flex;
            align-items: center;
          }

          /* A combined state shows as one tag per part. */
          .tedi-sidenav-states__tags {
            display: flex;
            flex-direction: column;
            gap: var(--layout-grid-gutters-04);
            align-items: flex-start;
          }

          .tedi-sidenav-states__examples {
            display: flex;
            flex-direction: column;
            gap: var(--layout-grid-gutters-16);
          }

          /* The dark theme's nav has the page's own tones, so an outline keeps every state apart from it. */
          :host-context(.tedi-theme--dark) .tedi-sidenav-states__examples .tedi-sidenav {
            outline: var(--tedi-borders-01) solid var(--general-border-primary);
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
        <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">Side navigation item</h3>
        ${densityTable("Default", itemRows, 0)}
        ${densityTable("Has child items", itemRows, 1)}
        ${densityTable("Has child items and is separate page", splitRows, 2)}
        ${table(
          "Subitem",
          (state) =>
            state in subitemSplitStates
              ? nav(
                  `Subitem ${state}`,
                  "",
                  splitSubitem(subitemSplitStates[state]),
                )
              : (state === "Default" ? [0] : [0, 1])
                  .map((target) =>
                    nav(
                      `Subitem ${state} ${target + 1}`,
                      "",
                      subitem(state, target),
                    ),
                  )
                  .join(""),
          [...states, ...Object.keys(subitemSplitStates)],
        )}
        ${collapsedTable}
        <h3 tedi-text modifiers="h4" class="tedi-sidenav-states__title">Side navigation item secondary</h3>
        ${secondaryTable("Default", itemRows, 0)}
        ${secondaryTable("Has child items", itemRows, 1)}
        ${secondaryTable("Has child items and is separate page", secondarySplitRows, 2)}
        ${arrowTable}
          `,
          "The item states are shown on the desktop side navigation. Open this story on a screen at least 62rem wide (992px at a 16px base font size).",
        )}
        ${toggleTable}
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
    controls: { include: navInputs },
    layout: "fullscreen",
  },
  args: {
    divided: true,
    density: "default",
    textSize: "default",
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
      "The mobile nav has no secondary sidenav. Open this story on a screen at least 62rem wide (992px at a 16px base font size).",
      true,
    ),
  }),
};

/**
 * A side navigation with a header that follows the screen size, as it does on a page. On a wide
 * screen it is the desktop nav. On a small screen it is the mobile menu, opened with
 * `button[tedi-sidenav-toggle]`.
 */
export const ResponsiveHeader: StoryObj<SideNavComponent> = {
  name: "Responsive header",
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: () => ({
    template: storyLayout(`
      <nav tedi-sidenav ariaLabel="Main navigation" [collapsible]="true">
        <div tedi-sidenav-header>${headerLogo}${headerSlot}</div>
        <ul tedi-sidenav-list>
          ${shortLabelItems}
        </ul>
      </nav>
    `),
  }),
};

/**
 * A side navigation with a footer that follows the screen size, as it does on a page. On a wide
 * screen it is the desktop nav. On a small screen it is the mobile menu, opened with
 * `button[tedi-sidenav-toggle]`.
 */
export const ResponsiveFooter: StoryObj<SideNavComponent> = {
  name: "Responsive footer",
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: () => ({
    template: storyLayout(`
      <nav tedi-sidenav ariaLabel="Main navigation" [collapsible]="true">
        <div tedi-sidenav-header>${headerLogo}</div>
        <ul tedi-sidenav-list>
          ${shortLabelItems}
        </ul>
        <div tedi-sidenav-footer>
          <div class="flex justify-content-between align-items-center">
            ${footerUserMenu}
            ${footerIconButton("settings", "Seaded")}
          </div>
          ${footerUserCollapsed}
        </div>
      </nav>
    `),
  }),
};

// One real nav for trying `showMobileHeadingIcon` in the mobile menu, with "Tervise ajalugu" as
// the parent to open.
const responsiveMobileHeadingIcon = (
  parentLink: boolean,
): StoryObj<SideNavComponent> => ({
  parameters: {
    layout: "fullscreen",
    controls: { include: ["showMobileHeadingIcon"] },
  },
  args: {
    showMobileHeadingIcon: true,
  },
  render: (args) => ({
    props: args,
    template: storyLayout(`
      <nav tedi-sidenav ariaLabel="Main navigation" [showMobileHeadingIcon]="showMobileHeadingIcon">
        <ul tedi-sidenav-list>
          <li tedi-sidenav-item icon="dashboard" href="#">Minu töölaud</li>
          ${healthHistory.replace("$LINK", parentLink ? ' href="#"' : "")}
          <li tedi-sidenav-item icon="dentistry" href="#">Hammaste tervis</li>
        </ul>
      </nav>
    `),
  }),
});

/**
 * A side navigation that follows the screen size, for trying `showMobileHeadingIcon` in the mobile
 * menu: open this story on a small screen, as the setting has no effect on the desktop nav. Open
 * "Tervise ajalugu", a group title, to see the icon next to the heading of its view.
 */
export const ResponsiveMobileHeadingIconParentIsAGroupTitle: StoryObj<SideNavComponent> =
  {
    ...responsiveMobileHeadingIcon(false),
    name: "Responsive mobile heading icon: parent is a group title",
  };

/**
 * A side navigation that follows the screen size, for trying `showMobileHeadingIcon` in the mobile
 * menu: open this story on a small screen, as the setting has no effect on the desktop nav. Open
 * "Tervise ajalugu", which has its own page, to see the icon on its link at the top of its view.
 */
export const ResponsiveMobileHeadingIconParentHasItsOwnPage: StoryObj<SideNavComponent> =
  {
    ...responsiveMobileHeadingIcon(true),
    name: "Responsive mobile heading icon: parent has its own page",
  };
