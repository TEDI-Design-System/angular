import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SideNavComponent, SideNavDensity } from "./sidenav.component";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import {
  computed,
  PLATFORM_ID,
  signal,
  Signal,
  WritableSignal,
} from "@angular/core";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

const mockCallbackHolder: { callback: (() => void) | null } = {
  callback: null,
};

jest.mock("@angular/core", () => {
  const actual = jest.requireActual("@angular/core");
  return {
    ...actual,
    afterNextRender: jest.fn((callback: () => void, _options?: unknown) => {
      mockCallbackHolder.callback = callback;
      return { destroy: jest.fn() };
    }),
  };
});

describe("SideNavComponent", () => {
  let fixture: ComponentFixture<SideNavComponent>;
  let sidenavElement: HTMLElement;
  let sidenavService: {
    items: ReturnType<typeof signal>;
    isCollapsed: ReturnType<typeof signal>;
    desktopBreakpoint: ReturnType<typeof signal>;
    isMobile: ReturnType<typeof signal>;
    isMobileItemOpen: ReturnType<typeof signal>;
    isMobileDropdownItemOpen: ReturnType<typeof signal>;
    isMobileOpen: ReturnType<typeof signal>;
    isMobileDrawerOpen: Signal<boolean>;
    drawerTop: ReturnType<typeof signal>;
    openDropdownItem: ReturnType<typeof signal>;
    openItemText: ReturnType<typeof signal>;
    isSecondaryOpen: ReturnType<typeof signal>;
    collapsible: ReturnType<typeof signal>;
    showMobileHeadingIcon: ReturnType<typeof signal>;
    tooltipDelay: ReturnType<typeof signal>;
    showSecondaryOverlay: ReturnType<typeof signal>;
    hasHeader: ReturnType<typeof signal>;
    tooltipEnabled: ReturnType<typeof signal>;
    toggleElement: WritableSignal<HTMLElement | null>;
    registerItem: jest.Mock;
    unregisterItem: jest.Mock;
    registerNav: jest.Mock;
    unregisterNav: jest.Mock;
    handleGoToMainMenu: jest.Mock;
    closeOpenDropdownItem: jest.Mock;
    handleCollapse: jest.Mock;
    closeMobileDrawer: jest.Mock;
    toggleCollapse: jest.Mock;
    closeSecondary: jest.Mock;
    keepCollapseTooltipForKeyboard: jest.Mock;
  };

  beforeEach(() => {
    const isMobile = signal(false);
    const isMobileOpen = signal(false);

    sidenavService = {
      items: signal([]),
      isCollapsed: signal(false),
      desktopBreakpoint: signal("lg"),
      isMobile,
      isMobileItemOpen: signal(false),
      isMobileDropdownItemOpen: signal(false),
      isMobileOpen,
      isMobileDrawerOpen: computed(() => isMobile() && isMobileOpen()),
      drawerTop: signal<number | null>(null),
      openDropdownItem: signal(null),
      openItemText: signal(""),
      isSecondaryOpen: signal(false),
      collapsible: signal(false),
      showMobileHeadingIcon: signal(false),
      tooltipDelay: signal(300),
      showSecondaryOverlay: signal(true),
      hasHeader: signal(false),
      tooltipEnabled: signal(false),
      toggleElement: signal<HTMLElement | null>(null),
      registerItem: jest.fn(),
      unregisterItem: jest.fn(),
      registerNav: jest.fn(),
      unregisterNav: jest.fn(),
      handleGoToMainMenu: jest.fn(),
      closeOpenDropdownItem: jest.fn(),
      handleCollapse: jest.fn(),
      closeMobileDrawer: jest.fn(),
      toggleCollapse: jest.fn(),
      closeSecondary: jest.fn(),
      keepCollapseTooltipForKeyboard: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [SideNavComponent],
      providers: [
        { provide: SideNavService, useValue: sidenavService },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    TestBed.inject(SideNavService);
    fixture = TestBed.createComponent(SideNavComponent);
    sidenavElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("sets aria-label on the nav landmark from the ariaLabel input", () => {
    expect(sidenavElement.hasAttribute("aria-label")).toBe(false);
    fixture.componentRef.setInput("ariaLabel", "Peamenüü");
    fixture.detectChanges();
    expect(sidenavElement.getAttribute("aria-label")).toBe("Peamenüü");
  });

  it("should have default classes (default density + divided)", () => {
    expect(sidenavElement.classList.contains("tedi-sidenav")).toBe(true);
    expect(sidenavElement.classList.contains("tedi-sidenav--default")).toBe(
      true,
    );
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--text-small");
    expect(sidenavElement.classList.contains("tedi-sidenav--divided")).toBe(
      true,
    );
  });

  it("should omit divider class when `divided` input is false", () => {
    fixture.componentRef.setInput("divided", false);
    fixture.detectChanges();
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--divided");
  });

  it("should leave density and text size out in the mobile view", () => {
    fixture.componentRef.setInput("density", "compact");
    fixture.componentRef.setInput("textSize", "small");
    fixture.detectChanges();
    expect(sidenavElement.classList).toContain("tedi-sidenav--compact");
    expect(sidenavElement.classList).toContain("tedi-sidenav--text-small");

    sidenavService.isMobile.set(true);
    fixture.detectChanges();

    expect(sidenavElement.classList).toContain("tedi-sidenav--default");
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--compact");
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--text-small");
  });

  it("should reflect `density` input", () => {
    const densities: SideNavDensity[] = ["default", "medium", "compact"];

    for (const density of densities) {
      fixture.componentRef.setInput("density", density);
      fixture.detectChanges();
      expect(
        sidenavElement.classList.contains(`tedi-sidenav--${density}`),
      ).toBe(true);
    }
  });

  it("should reflect `textSize` input", () => {
    fixture.componentRef.setInput("textSize", "small");
    fixture.detectChanges();
    expect(sidenavElement.classList).toContain("tedi-sidenav--text-small");
  });

  it("should include collapsed class when service.isCollapsed is true", () => {
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();
    expect(sidenavElement.classList.contains(`tedi-sidenav--collapsed`)).toBe(
      true,
    );
  });

  it("should include mobile class when service.isMobile is true", () => {
    sidenavService.isMobile.set(true);
    fixture.detectChanges();
    expect(sidenavElement.classList.contains(`tedi-sidenav--mobile`)).toBe(
      true,
    );
  });

  it("should include mobile item open class when service.isMobileItemOpen is true", () => {
    sidenavService.isMobileItemOpen.set(true);
    fixture.detectChanges();
    expect(
      sidenavElement.classList.contains(`tedi-sidenav--mobile-item-open`),
    ).toBe(true);
  });

  it("should include hidden class when service.isMobile is true and isMobileOpen is false", () => {
    sidenavService.isMobile.set(true);
    sidenavService.isMobileOpen.set(false);
    fixture.detectChanges();
    expect(sidenavElement.classList.contains(`tedi-sidenav--hidden`)).toBe(
      true,
    );
  });

  it("should include mobile group open class when service.isMobileDropdownItemOpen is true", () => {
    sidenavService.isMobileDropdownItemOpen.set(true);
    fixture.detectChanges();
    expect(
      sidenavElement.classList.contains(
        `tedi-sidenav--mobile-dropdown-item-open`,
      ),
    ).toBe(true);
  });

  describe("back button labels", () => {
    const backText = () =>
      sidenavElement.querySelector(".tedi-sidenav-back")?.textContent?.trim();

    it("shows the translated back-to-main-menu label by default", () => {
      sidenavService.isMobileItemOpen.set(true);
      fixture.detectChanges();
      expect(backText()).toContain("Peamenüüsse");
    });

    it("overrides the back-to-main-menu label via backToMainMenuLabel", () => {
      sidenavService.isMobileItemOpen.set(true);
      fixture.componentRef.setInput("backToMainMenuLabel", "Tagasi");
      fixture.detectChanges();
      expect(backText()).toContain("Tagasi");
      expect(backText()).not.toContain("peamenüüsse");
    });

    it("shows the parent name as the back-to-parent-menu label by default", () => {
      sidenavService.isMobileDropdownItemOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.detectChanges();
      expect(backText()).toMatch(/Tervise ajalugu$/);
      expect(backText()).not.toContain("menüüsse");
    });

    it("leads the parent name with a visually hidden back text", () => {
      sidenavService.isMobileDropdownItemOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.detectChanges();
      expect(
        sidenavElement
          .querySelector(".tedi-sidenav-back__prefix")
          ?.textContent?.trim(),
      ).toBe("Tagasi,");
      expect(backText()?.replace(/\s+/g, " ")).toContain(
        "Tagasi, Tervise ajalugu",
      );
    });

    it("falls back to the parent name for an empty backToParentMenuLabel", () => {
      sidenavService.isMobileDropdownItemOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.componentRef.setInput("backToParentMenuLabel", "");
      fixture.detectChanges();
      expect(backText()).toContain("Tervise ajalugu");
    });

    it("overrides the back-to-parent-menu label via backToParentMenuLabel", () => {
      sidenavService.isMobileDropdownItemOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.componentRef.setInput("backToParentMenuLabel", "Üks tase tagasi");
      fixture.detectChanges();
      expect(backText()).toContain("Üks tase tagasi");
      expect(backText()).not.toContain("Tervise ajalugu");
      expect(backText()).not.toContain("Tagasi");
    });
  });

  it("hides the collapse button while a secondary sidenav is open", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.detectChanges();
    expect(
      sidenavElement.querySelector(".tedi-sidenav__collapse"),
    ).not.toBeNull();

    sidenavService.isSecondaryOpen.set(true);
    fixture.detectChanges();

    expect(sidenavElement.querySelector(".tedi-sidenav__collapse")).toBeNull();
  });

  it("leaves the collapse button to the header when one is present", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.detectChanges();
    expect(sidenavService.collapsible()).toBe(true);

    sidenavService.hasHeader.set(true);
    fixture.detectChanges();

    expect(sidenavElement.querySelector(".tedi-sidenav__collapse")).toBeNull();
  });

  it("shows the floating collapse button on the collapsed rail even with a header", () => {
    fixture.componentRef.setInput("collapsible", true);
    sidenavService.hasHeader.set(true);
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    const button = sidenavElement.querySelector(
      ".tedi-sidenav__collapse",
    ) as HTMLElement;
    expect(button).not.toBeNull();

    button.click();
    expect(sidenavService.toggleCollapse).toHaveBeenCalledTimes(1);
  });

  it("labels the floating collapse button by state", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.detectChanges();
    const button = () =>
      sidenavElement.querySelector(".tedi-sidenav__collapse") as HTMLElement;

    expect(button().getAttribute("aria-label")).toBe("Ahenda menüü");

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    expect(button().getAttribute("aria-label")).toBe("Laienda menüü");
  });

  it("wraps the floating collapse button in a tooltip that is not its description", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.detectChanges();
    const button = sidenavElement.querySelector(
      ".tedi-sidenav__collapse",
    ) as HTMLElement;

    expect(button.closest("tedi-tooltip-trigger")).not.toBeNull();

    button.dispatchEvent(new Event("focusin", { bubbles: true }));
    fixture.detectChanges();

    expect(button.hasAttribute("aria-describedby")).toBe(false);
  });

  it("closes the secondary sidenav when focus moves out of the nav", () => {
    const outside = document.createElement("button");
    const inside = document.createElement("button");
    document.body.appendChild(outside);
    sidenavElement.appendChild(inside);
    sidenavService.isSecondaryOpen.set(true);
    const focusOut = (relatedTarget: Element | null) =>
      sidenavElement.dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget }),
      );

    focusOut(inside);
    focusOut(null);
    expect(sidenavService.closeSecondary).not.toHaveBeenCalled();

    focusOut(outside);
    expect(sidenavService.closeSecondary).toHaveBeenCalledTimes(1);

    outside.remove();
  });

  it("adds the icons-only class while collapsed when collapsedIconsOnly is set", () => {
    fixture.componentRef.setInput("collapsedIconsOnly", true);
    fixture.detectChanges();
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--icons-only");

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();
    expect(sidenavElement.classList).toContain("tedi-sidenav--icons-only");
  });

  it("keeps the labels on the collapsed rail by default", () => {
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--icons-only");
  });

  it("passes showMobileHeadingIcon on to the items through the service", () => {
    expect(sidenavService.showMobileHeadingIcon()).toBe(false);

    fixture.componentRef.setInput("showMobileHeadingIcon", true);
    fixture.detectChanges();
    expect(sidenavService.showMobileHeadingIcon()).toBe(true);
  });

  it("passes showSecondaryOverlay on to the overlay through the service", () => {
    expect(sidenavService.showSecondaryOverlay()).toBe(true);

    fixture.componentRef.setInput("showSecondaryOverlay", false);
    fixture.detectChanges();

    expect(sidenavService.showSecondaryOverlay()).toBe(false);
  });

  it("passes tooltipDelay on to the items through the service", () => {
    expect(sidenavService.tooltipDelay()).toBe(300);

    fixture.componentRef.setInput("tooltipDelay", 100);
    fixture.detectChanges();
    expect(sidenavService.tooltipDelay()).toBe(100);
  });

  it("collapses on init when collapsible and defaultCollapsed are true", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.componentRef.setInput("defaultCollapsed", true);
    fixture.componentInstance.ngOnInit();
    expect(sidenavService.isCollapsed()).toBe(true);
  });

  it("expands when a nav that is not collapsible takes over a collapsed state", () => {
    fixture.destroy();
    sidenavService.isCollapsed.set(true);

    const next = TestBed.createComponent(SideNavComponent);
    next.detectChanges();

    expect(sidenavService.isCollapsed()).toBe(false);
    expect(next.nativeElement.classList).not.toContain(
      "tedi-sidenav--collapsed",
    );
  });

  it("expands when collapsible is turned off", () => {
    fixture.componentRef.setInput("collapsible", true);
    fixture.detectChanges();
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();
    expect(sidenavService.isCollapsed()).toBe(true);

    fixture.componentRef.setInput("collapsible", false);
    fixture.detectChanges();
    expect(sidenavService.isCollapsed()).toBe(false);
  });

  it("ignores defaultCollapsed without collapsible", () => {
    fixture.componentRef.setInput("defaultCollapsed", true);
    fixture.componentInstance.ngOnInit();
    expect(sidenavService.isCollapsed()).toBe(false);
  });

  it("does not collapse on init when defaultCollapsed is false", () => {
    fixture.componentInstance.ngOnInit();
    expect(sidenavService.isCollapsed()).toBe(false);
  });

  describe("handleBackToMainMenu", () => {
    afterEach(() => {
      mockCallbackHolder.callback = null;
    });

    it("should call service.handleGoToMainMenu", () => {
      fixture.componentInstance.handleBackToMainMenu();
      expect(sidenavService.handleGoToMainMenu).toHaveBeenCalled();
    });

    it("should find the open item before closing", () => {
      const openSignal = signal(true);
      const mockItem = {
        dropdown: { open: openSignal },
        focusTrigger: jest.fn(),
      };

      sidenavService.items.set([mockItem as never]);

      fixture.componentInstance.handleBackToMainMenu();
      expect(sidenavService.handleGoToMainMenu).toHaveBeenCalled();
    });

    it("should focus the trigger of the previously open item after closing", () => {
      const openSignal = signal(true);
      const focusSpy = jest.fn();
      const mockItem = {
        dropdown: { open: openSignal },
        focusTrigger: focusSpy,
      };

      sidenavService.items.set([mockItem as never]);

      fixture.componentInstance.handleBackToMainMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(focusSpy).toHaveBeenCalled();
    });

    it("should not throw when no item is open", () => {
      sidenavService.items.set([]);

      fixture.componentInstance.handleBackToMainMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(sidenavService.handleGoToMainMenu).toHaveBeenCalled();
    });
  });

  describe("handleBackToParentMenu", () => {
    afterEach(() => {
      mockCallbackHolder.callback = null;
    });

    it("should call service.closeOpenDropdownItem", () => {
      fixture.componentInstance.handleBackToParentMenu();
      expect(sidenavService.closeOpenDropdownItem).toHaveBeenCalled();
    });

    it("should focus the open group's parent trigger after going back", () => {
      const focusSpy = jest.fn();

      sidenavService.openDropdownItem.set({ focusTrigger: focusSpy } as never);

      fixture.componentInstance.handleBackToParentMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(focusSpy).toHaveBeenCalled();
    });

    it("should not throw when no group is open", () => {
      sidenavService.openDropdownItem.set(null);

      fixture.componentInstance.handleBackToParentMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(sidenavService.closeOpenDropdownItem).toHaveBeenCalled();
    });
  });

  describe("mobile drawer", () => {
    it("should apply the drawer offset as an inline top style", () => {
      expect(sidenavElement.style.top).toBe("");

      sidenavService.drawerTop.set(56);
      fixture.detectChanges();

      expect(sidenavElement.style.top).toBe("56px");

      sidenavService.drawerTop.set(null);
      fixture.detectChanges();

      expect(sidenavElement.style.top).toBe("");
    });

    it("should lock and restore body scroll while open on mobile", () => {
      document.body.style.overflow = "scroll";

      sidenavService.isMobile.set(true);
      sidenavService.isMobileOpen.set(true);
      fixture.detectChanges();

      expect(document.body.style.overflow).toBe("hidden");

      sidenavService.isMobileOpen.set(false);
      fixture.detectChanges();

      expect(document.body.style.overflow).toBe("scroll");
      document.body.style.overflow = "";
    });

    it("should leave the page alone when rendered on the server", () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [SideNavComponent],
        providers: [
          { provide: SideNavService, useValue: sidenavService },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
          { provide: PLATFORM_ID, useValue: "server" },
        ],
      });
      const serverFixture = TestBed.createComponent(SideNavComponent);
      document.body.style.overflow = "scroll";

      sidenavService.isMobile.set(true);
      sidenavService.isMobileOpen.set(true);
      serverFixture.detectChanges();

      expect(document.body.style.overflow).toBe("scroll");
      document.body.style.overflow = "";
    });

    it("should restore body scroll when destroyed while open", () => {
      sidenavService.isMobile.set(true);
      sidenavService.isMobileOpen.set(true);
      fixture.detectChanges();
      expect(document.body.style.overflow).toBe("hidden");

      fixture.destroy();

      expect(document.body.style.overflow).toBe("");
    });

    describe("focus management", () => {
      const openDrawer = () => {
        sidenavService.isMobile.set(true);
        sidenavService.isMobileOpen.set(true);
        fixture.detectChanges();
      };

      it("should make the content outside the drawer inert while open", () => {
        const page = document.createElement("main");
        document.body.appendChild(page);

        openDrawer();

        expect(page.hasAttribute("inert")).toBe(true);
        expect(sidenavElement.hasAttribute("inert")).toBe(false);

        sidenavService.isMobileOpen.set(false);
        fixture.detectChanges();

        expect(page.hasAttribute("inert")).toBe(false);
        page.remove();
      });

      it("should leave content that is already inert untouched", () => {
        const page = document.createElement("div");
        page.setAttribute("inert", "");
        document.body.appendChild(page);

        openDrawer();
        sidenavService.isMobileOpen.set(false);
        fixture.detectChanges();

        expect(page.hasAttribute("inert")).toBe(true);
        page.remove();
      });

      it("should keep the toggle active while making the rest of its container inert", () => {
        const header = document.createElement("header");
        const toggle = document.createElement("button");
        const logo = document.createElement("img");

        header.append(toggle, logo);
        document.body.appendChild(header);
        sidenavService.toggleElement.set(toggle);

        openDrawer();

        expect(header.hasAttribute("inert")).toBe(false);
        expect(toggle.hasAttribute("inert")).toBe(false);
        expect(logo.hasAttribute("inert")).toBe(true);

        sidenavService.isMobileOpen.set(false);
        fixture.detectChanges();

        expect(logo.hasAttribute("inert")).toBe(false);
        header.remove();
      });

      it("should keep the backdrop, overlay roots and live announcer active", () => {
        const kept = [
          "tedi-sidenav-overlay",
          "div.cdk-overlay-container",
          "div.tedi-overlay-host",
          "div.cdk-live-announcer-element",
        ].map((selector) => {
          const [tag, ...classes] = selector.split(".");
          const el = document.createElement(tag);

          el.className = classes.join(" ");
          document.body.appendChild(el);
          return el;
        });

        openDrawer();

        kept.forEach((el) => expect(el.hasAttribute("inert")).toBe(false));
        kept.forEach((el) => el.remove());
      });

      it("should add focus trap anchors around the drawer while open", () => {
        openDrawer();

        expect(
          document.querySelectorAll(".cdk-focus-trap-anchor").length,
        ).toBeGreaterThan(0);

        fixture.destroy();

        expect(document.querySelectorAll(".cdk-focus-trap-anchor").length).toBe(
          0,
        );
      });

      it("should close the drawer on Escape while open", () => {
        openDrawer();

        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

        expect(sidenavService.closeMobileDrawer).toHaveBeenCalled();
      });

      it("should ignore Escape while the drawer is closed", () => {
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

        expect(sidenavService.closeMobileDrawer).not.toHaveBeenCalled();
      });

      describe("following a link", () => {
        const clickLink = (
          target?: string,
          init: MouseEventInit = {},
          download = false,
        ) => {
          const link = document.createElement("a");
          link.href = "#page";
          if (target) link.target = target;
          if (download) link.download = "";
          link.innerHTML = "<span>Retseptid</span>";
          sidenavElement.appendChild(link);
          (link.firstElementChild as HTMLElement).dispatchEvent(
            new MouseEvent("click", { bubbles: true, ...init }),
          );
          link.remove();
        };

        it("closes the drawer", () => {
          openDrawer();
          clickLink();

          expect(sidenavService.closeMobileDrawer).toHaveBeenCalledTimes(1);
        });

        it("leaves it open for a link that opens elsewhere", () => {
          openDrawer();
          clickLink("_blank");
          clickLink(undefined, { ctrlKey: true });
          clickLink(undefined, { metaKey: true });
          clickLink(undefined, { shiftKey: true });

          expect(sidenavService.closeMobileDrawer).not.toHaveBeenCalled();
        });

        it("leaves it open for a download", () => {
          openDrawer();
          clickLink(undefined, { altKey: true });
          clickLink(undefined, {}, true);

          expect(sidenavService.closeMobileDrawer).not.toHaveBeenCalled();
        });

        it("does nothing for a button or while the drawer is closed", () => {
          clickLink();
          openDrawer();
          sidenavElement
            .querySelector("button")
            ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));

          expect(sidenavService.closeMobileDrawer).not.toHaveBeenCalled();
        });
      });
    });
  });

  it("should hide the sidenav when printing", () => {
    expect(sidenavElement.classList).toContain("no-print");
  });

  it("registers the nav element for the secondary sidenav and unregisters on destroy", () => {
    expect(sidenavService.registerNav).toHaveBeenCalledWith(sidenavElement);

    fixture.destroy();

    expect(sidenavService.unregisterNav).toHaveBeenCalledWith(sidenavElement);
  });
});
