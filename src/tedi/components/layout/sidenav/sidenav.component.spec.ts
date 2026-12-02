import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SideNavComponent, SideNavItemSize } from "./sidenav.component";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { computed, signal, Signal, WritableSignal } from "@angular/core";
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
    isMobileGroupOpen: ReturnType<typeof signal>;
    isMobileOpen: ReturnType<typeof signal>;
    isMobileDrawerOpen: Signal<boolean>;
    drawerTop: ReturnType<typeof signal>;
    openGroup: ReturnType<typeof signal>;
    openItemText: ReturnType<typeof signal>;
    tooltipEnabled: ReturnType<typeof signal>;
    toggleElement: WritableSignal<HTMLElement | null>;
    registerItem: jest.Mock;
    unregisterItem: jest.Mock;
    handleGoToMainMenu: jest.Mock;
    handleBackToParentMenu: jest.Mock;
    handleCollapse: jest.Mock;
    closeMobileDrawer: jest.Mock;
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
      isMobileGroupOpen: signal(false),
      isMobileOpen,
      isMobileDrawerOpen: computed(() => isMobile() && isMobileOpen()),
      drawerTop: signal<number | null>(null),
      openGroup: signal(null),
      openItemText: signal(""),
      tooltipEnabled: signal(false),
      toggleElement: signal<HTMLElement | null>(null),
      registerItem: jest.fn(),
      unregisterItem: jest.fn(),
      handleGoToMainMenu: jest.fn(),
      handleBackToParentMenu: jest.fn(),
      handleCollapse: jest.fn(),
      closeMobileDrawer: jest.fn(),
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

  it("should have default classes (large + dividers)", () => {
    expect(sidenavElement.classList.contains("tedi-sidenav")).toBe(true);
    expect(sidenavElement.classList.contains("tedi-sidenav--large")).toBe(true);
    expect(sidenavElement.classList.contains("tedi-sidenav--dividers")).toBe(
      true,
    );
  });

  it("should omit divider class when `dividers` input is false", () => {
    fixture.componentRef.setInput("dividers", false);
    fixture.detectChanges();
    expect(sidenavElement.classList).not.toContain("tedi-sidenav--dividers");
  });

  it("should reflect `size` input", () => {
    const sizes: SideNavItemSize[] = ["large", "medium", "small"];

    for (const size of sizes) {
      fixture.componentRef.setInput("size", size);
      fixture.detectChanges();
      expect(sidenavElement.classList.contains(`tedi-sidenav--${size}`)).toBe(
        true,
      );
    }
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

  it("should include mobile group open class when service.isMobileGroupOpen is true", () => {
    sidenavService.isMobileGroupOpen.set(true);
    fixture.detectChanges();
    expect(
      sidenavElement.classList.contains(`tedi-sidenav--mobile-group-open`),
    ).toBe(true);
  });

  describe("back button labels", () => {
    const backText = () =>
      sidenavElement.querySelector(".tedi-sidenav-back")?.textContent?.trim();

    it("shows the translated back-to-main-menu label by default", () => {
      sidenavService.isMobileItemOpen.set(true);
      fixture.detectChanges();
      expect(backText()).toContain("Tagasi peamenüüsse");
    });

    it("overrides the back-to-main-menu label via backToMainMenuLabel", () => {
      sidenavService.isMobileItemOpen.set(true);
      fixture.componentRef.setInput("backToMainMenuLabel", "Tagasi");
      fixture.detectChanges();
      expect(backText()).toContain("Tagasi");
      expect(backText()).not.toContain("peamenüüsse");
    });

    it("shows the translated back-to-parent-menu label with the parent name by default", () => {
      sidenavService.isMobileGroupOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.detectChanges();
      expect(backText()).toContain("Tervise ajalugu menüüsse");
    });

    it("overrides the back-to-parent-menu label via backToParentMenuLabel", () => {
      sidenavService.isMobileGroupOpen.set(true);
      sidenavService.openItemText.set("Tervise ajalugu");
      fixture.componentRef.setInput("backToParentMenuLabel", "Üks tase tagasi");
      fixture.detectChanges();
      expect(backText()).toContain("Üks tase tagasi");
      expect(backText()).not.toContain("menüüsse");
    });
  });

  it("collapses on init when defaultCollapsed is true", () => {
    fixture.componentRef.setInput("defaultCollapsed", true);
    fixture.componentInstance.ngOnInit();
    expect(sidenavService.isCollapsed()).toBe(true);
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
        host: { nativeElement: document.createElement("div") },
      };

      sidenavService.items.set([mockItem as never]);

      fixture.componentInstance.handleBackToMainMenu();
      expect(sidenavService.handleGoToMainMenu).toHaveBeenCalled();
    });

    it("should focus the trigger of the previously open item after closing", () => {
      const openSignal = signal(true);
      const mockHostEl = document.createElement("div");
      const mockTriggerBtn = document.createElement("button");
      mockTriggerBtn.className = "tedi-sidenav-item__title";
      mockHostEl.appendChild(mockTriggerBtn);

      const focusSpy = jest.spyOn(mockTriggerBtn, "focus");

      const mockItem = {
        dropdown: { open: openSignal },
        host: { nativeElement: mockHostEl },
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

    it("should call service.handleBackToParentMenu", () => {
      fixture.componentInstance.handleBackToParentMenu();
      expect(sidenavService.handleBackToParentMenu).toHaveBeenCalled();
    });

    it("should focus the open group's parent trigger after going back", () => {
      const mockGroupEl = document.createElement("div");
      const mockParent = document.createElement("a");
      mockParent.className = "tedi-sidenav-dropdown-group__parent";
      mockGroupEl.appendChild(mockParent);
      const focusSpy = jest.spyOn(mockParent, "focus");

      sidenavService.openGroup.set({
        host: { nativeElement: mockGroupEl },
      } as never);

      fixture.componentInstance.handleBackToParentMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(focusSpy).toHaveBeenCalled();
    });

    it("should not throw when no group is open", () => {
      sidenavService.openGroup.set(null);

      fixture.componentInstance.handleBackToParentMenu();

      if (mockCallbackHolder.callback) {
        mockCallbackHolder.callback();
      }

      expect(sidenavService.handleBackToParentMenu).toHaveBeenCalled();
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

      it("should keep the backdrop, CDK overlay container and live announcer active", () => {
        const kept = [
          "tedi-sidenav-overlay",
          "div.cdk-overlay-container",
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
    });
  });

  it("should hide the sidenav when printing", () => {
    expect(sidenavElement.classList).toContain("no-print");
  });
});
