import "./fixed-date";
// Core's styles load through `angular.json`, which TurboSnap can't trace.
// Importing its manifest here puts core in the preview's graph, so a core bump
// forces a full Chromatic build instead of copying every baseline.
import "@tedi-design-system/core/package.json";
import { DestroyRef, inject, provideAppInitializer } from "@angular/core";
import { applicationConfig, Preview, StoryContext } from "@storybook/angular";
import { provideRouter, withDisabledInitialNavigation } from "@angular/router";
import {
  Theme,
  THEME_COOKIE_NAME,
  ThemeService,
} from "../src/tedi/services/theme/theme.service";
import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from "@storybook/addon-docs/blocks";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../src/tedi/tokens/translation.token";
import { TEDI_THEME_DEFAULT_TOKEN } from "../src/tedi/tokens/theme.token";
import { THEME_FALLBACK_VALUE } from "../src/tedi/services/theme/theme.service";
import { provideStorybookLocale } from "./locale";

export const globalTypes = {
  theme: {
    name: "Theme",
    description: "Global theme for components",
    defaultValue: "default",
    toolbar: {
      icon: "paintbrush",
      items: [
        { value: "default", title: "Light mode (default)" },
        { value: "dark", title: "Dark mode" },
      ],
      showName: true,
    },
  },
};

// `ThemeService` of every story on the page. A story that uses the service (the header logo does)
// would otherwise set the page theme back to the service's own value, over the toolbar's.
const themeServices = new Set<ThemeService>();

const provideToolbarTheme = () =>
  provideAppInitializer(() => {
    const service = inject(ThemeService);

    themeServices.add(service);
    inject(DestroyRef).onDestroy(() => themeServices.delete(service));
  });

const THEME_PREFIX = "tedi-theme--";

// A story shown in a frame inside another story page (docs `inline: false`, a framed story) has no
// toolbar of its own, so it follows the theme of the page around it.
const outerThemeRoot = ((): HTMLElement | null => {
  try {
    const outer = window.parent === window ? null : window.parent.document;

    return outer?.getElementById("storybook-root")
      ? outer.documentElement
      : null;
  } catch {
    return null;
  }
})();

const readTheme = (root: HTMLElement): Theme | undefined =>
  Array.from(root.classList)
    .find((cls) => cls.startsWith(THEME_PREFIX))
    ?.slice(THEME_PREFIX.length);

let followsOuterTheme = false;

const themeDecorator = (storyFn: any, context: StoryContext) => {
  const theme =
    (outerThemeRoot && readTheme(outerThemeRoot)) ??
    (context.globals["theme"] as Theme) ??
    "default";

  const applyTheme = (newTheme: Theme) => {
    const html = document.documentElement;
    const prefix = "tedi-theme--";
    const currentClass = Array.from(html.classList).find((cls) =>
      cls.startsWith(prefix),
    );

    if (currentClass) {
      html.classList.replace(currentClass, `${prefix}${newTheme}`);
    } else {
      html.classList.add(`${prefix}${newTheme}`);
    }
  };

  const setTheme = (next: Theme) => {
    applyTheme(next);
    // A service created after this starts from the cookie; the ones already running are set here.
    document.cookie = `${THEME_COOKIE_NAME}=${encodeURIComponent(next)}; path=/`;
    themeServices.forEach((service) => service.theme.set(next));
  };

  setTheme(theme);

  if (outerThemeRoot && !followsOuterTheme) {
    const outer = outerThemeRoot;

    followsOuterTheme = true;
    new MutationObserver(() => setTheme(readTheme(outer) ?? "default")).observe(
      outer,
      { attributes: true, attributeFilter: ["class"] },
    );
  }

  const story = storyFn();
  return story;
};

const preview: Preview = {
  tags: ["autodocs"],
  initialGlobals: {
    backgrounds: { value: "default" },
  },
  decorators: [
    themeDecorator,
    applicationConfig({
      providers: [
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        { provide: TEDI_THEME_DEFAULT_TOKEN, useValue: THEME_FALLBACK_VALUE },
        provideStorybookLocale(),
        provideToolbarTheme(),
        // Replaces storybook-addon-angular-router (Storybook 8 only):
        // provides Router/ActivatedRoute for stories using routerLink.
        // Initial navigation must stay disabled — the router cannot match
        // Storybook's iframe.html URL and the failed render breaks stories.
        provideRouter([], withDisabledInitialNavigation()),
      ],
    }),
  ],
  parameters: {
    viewMode: "docs",
    a11y: {
      test: "error",
      // axe leaves target-size (WCAG 2.2, 2.5.8) off by default. Set via options.rules, not
      // config.rules, so stories that override config.rules don't drop it. To turn it off in a
      // story, use options.rules too: config.rules can't override it.
      options: {
        rules: { "target-size": { enabled: true } },
      },
    },
    backgrounds: {
      options: {
        default: { name: "Default", value: "var(--general-surface-primary)" },
        inverted: {
          name: "Inverted",
          value: "var(--general-surface-inverted-primary)",
        },
        brand: { name: "Brand", value: "var(--general-surface-brand-primary)" },
      },
    },
    docs: {
      codePanel: true,
      // The default is `h3` alone, so `h2` sections never reach the TOC.
      // Excluding `#stories` keeps autodocs' own heading from nesting every
      // story beneath it.
      toc: { headingSelector: "h2:not(#stories), h3" },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Description of="story" />
          <Controls />
          <Stories includePrimary={false} />
        </>
      ),
    },
    status: {
      statuses: {
        devComponent: {
          background: "#ff8000",
          color: "#fff",
          description: "Dev only",
        },
        breakpointSupport: {
          background: "#308653",
          color: "#fff",
          description: "Breakpoint support",
        },
        internalComponent: {
          background: "#fff",
          color: "#000",
          description: "Internal only",
        },
        existsInTediReady: {
          background: "#005aa3",
          color: "#fff",
          description: "TEDI-ready",
        },
        partiallyTediReady: {
          background: "#9bbb5f",
          color: "#fff",
          description:
            "This component lacks some TEDI-Ready functionality, e.g it may rely on another component that has not yet been developed",
        },
        deprecated: {
          background: "#b00020",
          color: "#fff",
          description:
            "This component is deprecated and will be removed in a future release. Migrate to its replacement.",
        },
        mobileViewDifference: {
          background: "#99BDDA",
          color: "#000",
          description:
            "This component has a different layout on mobile. Use the mobile breakpoint or resize the browser window to review the mobile design.",
        },
      },
    },
  },
};

export default preview;
