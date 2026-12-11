import { ComponentFixture, TestBed } from "@angular/core/testing";
import { computed, signal, Signal } from "@angular/core";
import { SideNavOverlayComponent } from "./sidenav-overlay.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";

describe("SideNavOverlayComponent", () => {
  let fixture: ComponentFixture<SideNavOverlayComponent>;
  let overlayElement: HTMLElement;
  let sidenavService: {
    items: ReturnType<typeof signal>;
    isCollapsed: ReturnType<typeof signal>;
    isMobile: ReturnType<typeof signal>;
    isMobileItemOpen: ReturnType<typeof signal>;
    isMobileOpen: ReturnType<typeof signal>;
    isMobileDrawerOpen: Signal<boolean>;
    drawerTop: ReturnType<typeof signal>;
    isSecondaryOpen: ReturnType<typeof signal>;
    showSecondaryOverlay: ReturnType<typeof signal>;
    secondaryPosition: ReturnType<typeof signal>;
    tooltipEnabled: ReturnType<typeof signal>;
    registerItem: jest.Mock;
    unregisterItem: jest.Mock;
    registerToggle: jest.Mock;
    unregisterToggle: jest.Mock;
    handleGoToMainMenu: jest.Mock;
    closeMobileDrawer: jest.Mock;
    closeSecondary: jest.Mock;
    handleCollapse: jest.Mock;
  };

  beforeEach(() => {
    const isMobile = signal(false);
    const isMobileOpen = signal(false);

    sidenavService = {
      items: signal([]),
      isCollapsed: signal(false),
      isMobile,
      isMobileItemOpen: signal(false),
      isMobileOpen,
      isMobileDrawerOpen: computed(() => isMobile() && isMobileOpen()),
      drawerTop: signal<number | null>(null),
      isSecondaryOpen: signal(false),
      showSecondaryOverlay: signal(true),
      secondaryPosition: signal<{ top: number; left: number } | null>(null),
      tooltipEnabled: signal(false),
      registerItem: jest.fn(),
      unregisterItem: jest.fn(),
      registerToggle: jest.fn(),
      unregisterToggle: jest.fn(),
      handleGoToMainMenu: jest.fn(),
      closeMobileDrawer: jest.fn(() => isMobileOpen.set(false)),
      closeSecondary: jest.fn(),
      handleCollapse: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [SideNavOverlayComponent],
      providers: [{ provide: SideNavService, useValue: sidenavService }],
    });

    fixture = TestBed.createComponent(SideNavOverlayComponent);
    overlayElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create the component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should have base class only when mobile is false or closed", () => {
    expect(overlayElement.classList.contains("tedi-sidenav-overlay")).toBe(
      true,
    );
    expect(
      overlayElement.classList.contains("tedi-sidenav-overlay--visible"),
    ).toBe(false);
  });

  it("should add visible class when service.isMobile and isMobileOpen are true", () => {
    sidenavService.isMobile.set(true);
    sidenavService.isMobileOpen.set(true);
    fixture.detectChanges();
    expect(
      overlayElement.classList.contains("tedi-sidenav-overlay--visible"),
    ).toBe(true);
  });

  it("should not add visible class when only one condition is true", () => {
    sidenavService.isMobile.set(true);
    sidenavService.isMobileOpen.set(false);
    fixture.detectChanges();
    expect(
      overlayElement.classList.contains("tedi-sidenav-overlay--visible"),
    ).toBe(false);

    sidenavService.isMobile.set(false);
    sidenavService.isMobileOpen.set(true);
    fixture.detectChanges();
    expect(
      overlayElement.classList.contains("tedi-sidenav-overlay--visible"),
    ).toBe(false);
  });

  it("should apply the drawer offset as an inline top style", () => {
    expect(overlayElement.style.top).toBe("");

    sidenavService.drawerTop.set(56);
    fixture.detectChanges();

    expect(overlayElement.style.top).toBe("56px");
  });

  it("should close the mobile drawer through closeMobileDrawer on click", () => {
    sidenavService.isMobileOpen.set(true);
    fixture.detectChanges();
    expect(sidenavService.isMobileOpen()).toBe(true);

    overlayElement.click();
    fixture.detectChanges();
    expect(sidenavService.isMobileOpen()).toBe(false);
    expect(sidenavService.closeMobileDrawer).toHaveBeenCalledTimes(1);
  });

  describe("desktop secondary sidenav", () => {
    beforeEach(() => {
      sidenavService.isSecondaryOpen.set(true);
      sidenavService.secondaryPosition.set({ top: 84, left: 240 });
      fixture.detectChanges();
    });

    it("should be visible beside the nav while a secondary sidenav is open", () => {
      expect(
        overlayElement.classList.contains("tedi-sidenav-overlay--visible"),
      ).toBe(true);
      expect(overlayElement.style.top).toBe("84px");
      expect(overlayElement.style.left).toBe("240px");
    });

    it("should stay hidden while a secondary sidenav is open without its overlay", () => {
      sidenavService.showSecondaryOverlay.set(false);
      sidenavService.isSecondaryOpen.set(true);
      fixture.detectChanges();

      expect(overlayElement.classList).not.toContain(
        "tedi-sidenav-overlay--visible",
      );
    });

    it("should still dim the page behind the mobile menu without the secondary overlay", () => {
      sidenavService.showSecondaryOverlay.set(false);
      sidenavService.isMobile.set(true);
      sidenavService.isMobileOpen.set(true);
      fixture.detectChanges();

      expect(overlayElement.classList).toContain(
        "tedi-sidenav-overlay--visible",
      );
    });

    it("should close the secondary sidenav on click without touching the mobile drawer", () => {
      overlayElement.click();

      expect(sidenavService.closeSecondary).toHaveBeenCalledTimes(1);
      expect(sidenavService.handleGoToMainMenu).not.toHaveBeenCalled();
    });
  });
});
