import { Component, CUSTOM_ELEMENTS_SCHEMA, PLATFORM_ID } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { SideNavDropdownItemComponent } from "./sidenav-dropdown-item.component";

describe("SideNavDropdownItemComponent", () => {
  let fixture: ComponentFixture<SideNavDropdownItemComponent>;
  let liElement: HTMLLIElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SideNavDropdownItemComponent],
      providers: [provideRouter([])],
    });

    fixture = TestBed.createComponent(SideNavDropdownItemComponent);
    fixture.detectChanges();
    liElement = fixture.nativeElement;
  });

  it("should create the component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should have the base CSS class on li element", () => {
    expect(liElement.classList.contains("tedi-sidenav-dropdown-item")).toBe(
      true,
    );
  });

  it("should add selected class when `selected` input is true", () => {
    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();
    expect(
      liElement.classList.contains("tedi-sidenav-dropdown-item--selected"),
    ).toBe(true);
  });

  describe("target and rel", () => {
    const link = () => liElement.querySelector("a") as HTMLAnchorElement;

    it("has neither by default", () => {
      fixture.componentRef.setInput("href", "/plain");
      fixture.detectChanges();

      expect(link().hasAttribute("target")).toBe(false);
      expect(link().hasAttribute("rel")).toBe(false);
    });

    it("opens a plain link in a new tab with a safe rel", () => {
      fixture.componentRef.setInput("href", "https://example.com");
      fixture.componentRef.setInput("target", "_blank");
      fixture.detectChanges();

      expect(link().getAttribute("target")).toBe("_blank");
      expect(link().getAttribute("rel")).toBe("noopener noreferrer");
    });

    it("uses the given rel and applies both to a router link too", () => {
      fixture.componentRef.setInput("route", "/routed");
      fixture.componentRef.setInput("target", "_blank");
      fixture.componentRef.setInput("rel", "noopener");
      fixture.detectChanges();

      expect(link().getAttribute("target")).toBe("_blank");
      expect(link().getAttribute("rel")).toBe("noopener");
    });
  });

  it("marks the selected link as the current page", () => {
    fixture.componentRef.setInput("href", "#");
    fixture.detectChanges();
    expect(liElement.querySelector("a")?.hasAttribute("aria-current")).toBe(
      false,
    );

    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();
    expect(liElement.querySelector("a")?.getAttribute("aria-current")).toBe(
      "page",
    );
  });

  it("prefers `route` over `href` when both are set", () => {
    fixture.componentRef.setInput("href", "/plain");
    fixture.componentRef.setInput("route", "/routed");
    fixture.detectChanges();

    expect(liElement.querySelector("a")?.getAttribute("href")).toBe("/routed");
  });

  describe("label", () => {
    const createItem = () => {
      @Component({
        standalone: true,
        imports: [SideNavDropdownItemComponent],
        template: `<li tedi-sidenav-dropdown-item href="#">Test Item Text</li>`,
      })
      class LabelHost {}

      const host = TestBed.createComponent(LabelHost);
      host.detectChanges();

      return host.debugElement.query(By.directive(SideNavDropdownItemComponent))
        .componentInstance as SideNavDropdownItemComponent;
    };

    it("is read from the projected content", () => {
      expect(createItem().textContent()).toBe("Test Item Text");
    });

    it("leaves out an icon and a comment in the content", () => {
      @Component({
        standalone: true,
        imports: [SideNavDropdownItemComponent],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
        template: `<li tedi-sidenav-dropdown-item href="#">
          <tedi-icon>home</tedi-icon>
          <span>Test Item Text</span>
        </li>`,
      })
      class IconHost {}

      const host = TestBed.createComponent(IconHost);
      host.detectChanges();

      const item = host.debugElement.query(
        By.directive(SideNavDropdownItemComponent),
      ).componentInstance as SideNavDropdownItemComponent;

      expect(item.textContent()).toBe("Test Item Text");
    });

    it("is read once where MutationObserver is missing", () => {
      const original = globalThis.MutationObserver;
      Object.defineProperty(globalThis, "MutationObserver", {
        value: undefined,
        configurable: true,
        writable: true,
      });

      try {
        expect(createItem().textContent()).toBe("Test Item Text");
      } finally {
        Object.defineProperty(globalThis, "MutationObserver", {
          value: original,
          configurable: true,
          writable: true,
        });
      }
    });

    it("is not read when rendered on the server", () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [SideNavDropdownItemComponent],
        providers: [
          provideRouter([]),
          { provide: PLATFORM_ID, useValue: "server" },
        ],
      });

      expect(createItem().textContent()).toBe("");
    });
  });
});
