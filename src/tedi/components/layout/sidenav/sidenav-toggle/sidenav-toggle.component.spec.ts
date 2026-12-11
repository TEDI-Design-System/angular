import { ComponentFixture, TestBed } from "@angular/core/testing";
import { signal } from "@angular/core";
import { SideNavToggleComponent } from "./sidenav-toggle.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TediTranslationService } from "../../../../services/translation/translation.service";

describe("SideNavToggleComponent", () => {
  let fixture: ComponentFixture<SideNavToggleComponent>;
  let toggleElement: HTMLElement;
  let sidenavService: {
    items: ReturnType<typeof signal>;
    isCollapsed: ReturnType<typeof signal>;
    isMobile: ReturnType<typeof signal>;
    isMobileItemOpen: ReturnType<typeof signal>;
    isMobileOpen: ReturnType<typeof signal>;
    isMobileDrawerOpen: ReturnType<typeof signal>;
    tooltipEnabled: ReturnType<typeof signal>;
    registerItem: jest.Mock;
    unregisterItem: jest.Mock;
    registerToggle: jest.Mock;
    unregisterToggle: jest.Mock;
    handleGoToMainMenu: jest.Mock;
    handleCollapse: jest.Mock;
  };

  const translationTrackSpy = jest
    .fn()
    .mockReturnValue(signal("Translated Label"));
  const translationService = {
    track: translationTrackSpy,
  };

  beforeEach(() => {
    sidenavService = {
      items: signal([]),
      isCollapsed: signal(false),
      isMobile: signal(false),
      isMobileItemOpen: signal(false),
      isMobileOpen: signal(false),
      isMobileDrawerOpen: signal(false),
      tooltipEnabled: signal(false),
      registerItem: jest.fn(),
      unregisterItem: jest.fn(),
      registerToggle: jest.fn(),
      unregisterToggle: jest.fn(),
      handleGoToMainMenu: jest.fn(),
      handleCollapse: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [SideNavToggleComponent],
      providers: [
        { provide: SideNavService, useValue: sidenavService },
        { provide: TediTranslationService, useValue: translationService },
      ],
    });

    fixture = TestBed.createComponent(SideNavToggleComponent);
    toggleElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create the component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should render base class and set aria-label from translation.track", () => {
    expect(toggleElement.classList).toContain("tedi-sidenav-toggle");
    expect(translationTrackSpy).toHaveBeenCalledWith("sidenav.toggle");
    expect(toggleElement.getAttribute("aria-label")).toBe("Translated Label");
  });

  it("should register itself as the toggle and unregister on destroy", () => {
    expect(sidenavService.registerToggle).toHaveBeenCalledWith(toggleElement);

    fixture.destroy();

    expect(sidenavService.unregisterToggle).toHaveBeenCalledWith(toggleElement);
  });

  it("should have the open class while the mobile drawer is open", () => {
    const button = fixture.nativeElement as HTMLElement;
    expect(button.classList).not.toContain("tedi-sidenav-toggle--open");

    sidenavService.isMobileDrawerOpen.set(true);
    fixture.detectChanges();

    expect(button.classList).toContain("tedi-sidenav-toggle--open");
  });

  it("should toggle isMobileOpen and call handleGoToMainMenu on click", () => {
    toggleElement.click();
    fixture.detectChanges();
    expect(sidenavService.isMobileOpen()).toBe(true);
    expect(sidenavService.handleGoToMainMenu).toHaveBeenCalledTimes(1);

    toggleElement.click();
    fixture.detectChanges();
    expect(sidenavService.isMobileOpen()).toBe(false);
    expect(sidenavService.handleGoToMainMenu).toHaveBeenCalledTimes(2);
  });

  it("should reflect the mobile menu state in aria-expanded", () => {
    expect(toggleElement.getAttribute("aria-expanded")).toBe("false");

    toggleElement.click();
    fixture.detectChanges();

    expect(toggleElement.getAttribute("aria-expanded")).toBe("true");
  });

  describe("label", () => {
    const labelText = () =>
      toggleElement
        .querySelector(".tedi-sidenav-toggle__label")
        ?.textContent?.trim();

    it("is icon-only by default", () => {
      expect(labelText()).toBeUndefined();
      expect(toggleElement.classList).not.toContain(
        "tedi-sidenav-toggle--with-label",
      );
    });

    it("shows the label and drops aria-label with showLabel", () => {
      fixture.componentRef.setInput("showLabel", true);
      fixture.detectChanges();

      expect(labelText()).toBe("Translated Label");
      expect(toggleElement.classList).toContain(
        "tedi-sidenav-toggle--with-label",
      );
      expect(toggleElement.hasAttribute("aria-label")).toBe(false);
    });

    it("uses a text label as the accessible name while icon-only", () => {
      fixture.componentRef.setInput("label", "Menüü");
      fixture.detectChanges();

      expect(toggleElement.getAttribute("aria-label")).toBe("Menüü");
    });

    it("falls back to the translated label for a blank label", () => {
      fixture.componentRef.setInput("label", "  ");
      fixture.detectChanges();
      expect(toggleElement.getAttribute("aria-label")).toBe("Translated Label");

      fixture.componentRef.setInput("showLabel", true);
      fixture.detectChanges();
      expect(labelText()).toBe("Translated Label");
    });

    it("keeps the label the same while the menu is open", () => {
      fixture.componentRef.setInput("showLabel", true);
      fixture.componentRef.setInput("label", "Menüü");
      fixture.detectChanges();

      toggleElement.click();
      fixture.detectChanges();
      expect(labelText()).toBe("Menüü");
    });
  });
});
