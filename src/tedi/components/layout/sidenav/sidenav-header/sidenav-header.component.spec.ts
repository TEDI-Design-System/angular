import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SideNavHeaderComponent } from "./sidenav-header.component";
import { SideNavHeaderLogoDirective } from "./sidenav-header-logo.directive";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TediTranslationService } from "../../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../../tokens/translation.token";

class TranslationMock {
  translate(key: string): string {
    return key;
  }
  track(key: string) {
    return () => key;
  }
}

@Component({
  standalone: true,
  imports: [SideNavHeaderComponent, SideNavHeaderLogoDirective],
  template: `
    @if (show()) {
      <div tedi-sidenav-header [separator]="separator()">
        <img tedi-sidenav-header-logo src="logo.svg" alt="Logo" />
        <button class="slot">Metsavedu OÜ</button>
      </div>
    }
  `,
})
class HeaderHost {
  show = signal(true);
  separator = signal(true);
}

describe("SideNavHeaderComponent", () => {
  let fixture: ComponentFixture<HeaderHost>;
  let service: {
    collapsible: ReturnType<typeof signal<boolean>>;
    hasHeader: ReturnType<typeof signal<boolean>>;
    isMobile: ReturnType<typeof signal<boolean>>;
    isCollapsed: ReturnType<typeof signal<boolean>>;
    toggleCollapse: jest.Mock;
  };

  const header = () =>
    fixture.nativeElement.querySelector(".tedi-sidenav-header") as HTMLElement;
  const collapseButton = () =>
    header().querySelector(
      ".tedi-sidenav-header__collapse",
    ) as HTMLButtonElement | null;

  beforeEach(() => {
    service = {
      collapsible: signal(false),
      hasHeader: signal(false),
      isMobile: signal(false),
      isCollapsed: signal(false),
      toggleCollapse: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [HeaderHost],
      providers: [
        { provide: SideNavService, useValue: service },
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    fixture = TestBed.createComponent(HeaderHost);
    fixture.detectChanges();
  });

  it("projects the logo into the top row and other content below it", () => {
    const content = header().querySelector(".tedi-sidenav-header__content");

    expect(content?.querySelector("img")?.classList).toContain(
      "tedi-sidenav-header__logo",
    );
    expect(header().querySelector(":scope > .slot")).not.toBeNull();
  });

  it("draws the separator unless it is turned off", () => {
    expect(header().classList).not.toContain(
      "tedi-sidenav-header--no-separator",
    );

    fixture.componentInstance.separator.set(false);
    fixture.detectChanges();

    expect(header().classList).toContain("tedi-sidenav-header--no-separator");
  });

  it("registers itself while rendered so the nav drops its floating collapse button", () => {
    expect(service.hasHeader()).toBe(true);

    fixture.componentInstance.show.set(false);
    fixture.detectChanges();

    expect(service.hasHeader()).toBe(false);
  });

  it("renders the collapse toggle only for an expanded, collapsible desktop nav", () => {
    expect(collapseButton()).toBeNull();

    service.collapsible.set(true);
    fixture.detectChanges();
    expect(collapseButton()).not.toBeNull();

    service.isCollapsed.set(true);
    fixture.detectChanges();
    expect(collapseButton()).toBeNull();

    service.isCollapsed.set(false);
    service.isMobile.set(true);
    fixture.detectChanges();
    expect(collapseButton()).toBeNull();
  });

  it("collapses the nav from the toggle", () => {
    service.collapsible.set(true);
    fixture.detectChanges();

    expect(collapseButton()?.getAttribute("aria-label")).toBe(
      "sidenav.collapse",
    );

    collapseButton()?.click();

    expect(service.toggleCollapse).toHaveBeenCalledTimes(1);
  });
});
