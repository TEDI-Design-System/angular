import { Component, computed, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";

import { SideNavComponent } from "./sidenav.component";
import { SideNavListComponent } from "./sidenav-list/sidenav-list.component";
import { SideNavItemComponent } from "./sidenav-item/sidenav-item.component";
import { SideNavDropdownComponent } from "./sidenav-dropdown/sidenav-dropdown.component";
import { SideNavDropdownItemComponent } from "./sidenav-dropdown-item/sidenav-dropdown-item.component";
import { SideNavDropdownListComponent } from "./sidenav-dropdown-list/sidenav-dropdown-list.component";
import { SideNavGroupTitleComponent } from "./sidenav-group-title/sidenav-group-title.component";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

@Component({
  standalone: true,
  imports: [
    SideNavComponent,
    SideNavListComponent,
    SideNavItemComponent,
    SideNavDropdownComponent,
    SideNavDropdownItemComponent,
    SideNavDropdownListComponent,
    SideNavGroupTitleComponent,
  ],
  template: `
    <nav tedi-sidenav aria-label="Peamenüü">
      <div class="brand">Brand</div>
      <ul tedi-sidenav-list>
        <li tedi-sidenav-group-title>Main</li>
        <li tedi-sidenav-item icon="home" href="/">Home</li>
        <li tedi-sidenav-item icon="work">
          Clinical
          <ul tedi-sidenav-dropdown>
            <li tedi-sidenav-dropdown-item href="/vitals">Vitals</li>
            <li tedi-sidenav-dropdown-item href="/treatments">
              Treatments
              <ul tedi-sidenav-dropdown-list>
                <li tedi-sidenav-dropdown-item href="/active">Active</li>
                <li tedi-sidenav-dropdown-item href="/history">History</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
      <div class="footer">Footer</div>
    </nav>
  `,
})
class NativeHost {}

@Component({
  standalone: true,
  imports: [
    SideNavComponent,
    SideNavListComponent,
    SideNavItemComponent,
    SideNavDropdownComponent,
    SideNavDropdownItemComponent,
  ],
  template: `
    <nav tedi-sidenav aria-label="Peamenüü" [collapsible]="true">
      <ul tedi-sidenav-list>
        <li
          tedi-sidenav-item
          icon="work"
          href="/clinical"
          [selected]="selected()"
        >
          Clinical
          <ul tedi-sidenav-dropdown showTitle="false">
            <li tedi-sidenav-dropdown-item href="/vitals">Vitals</li>
          </ul>
        </li>
      </ul>
    </nav>
  `,
})
class UntitledLinkParentHost {
  selected = signal(false);
}

@Component({
  standalone: true,
  imports: [SideNavComponent, SideNavListComponent, SideNavItemComponent],
  template: `
    <nav tedi-sidenav aria-label="Peamenüü" collapsible defaultCollapsed>
      <ul tedi-sidenav-list>
        <li tedi-sidenav-item icon="home" href="/" selected>Home</li>
        <li tedi-sidenav-item icon="work" href="/work" selected="false">
          Work
        </li>
      </ul>
    </nav>
  `,
})
class BareAttributeHost {}

const desktopService = () => {
  const isMobile = signal(false);
  const isMobileOpen = signal(false);

  return {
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
    isDesktopDropdownItemOpen: signal(false),
    isSecondaryOpen: signal(false),
    collapsible: signal(false),
    showMobileHeadingIcon: signal(false),
    tooltipDelay: signal(300),
    showSecondaryOverlay: signal(true),
    hasHeader: signal(false),
    secondaryPosition: signal(null),
    openItemText: signal(""),
    tooltipEnabled: signal(false),
    registerItem: jest.fn(),
    unregisterItem: jest.fn(),
    registerToggle: jest.fn(),
    unregisterToggle: jest.fn(),
    registerNav: jest.fn(),
    unregisterNav: jest.fn(),
    setOpenDropdownItem: jest.fn(),
    clearOpenDropdownItem: jest.fn(),
    closeOpenDropdownItem: jest.fn(),
    closeSecondary: jest.fn(),
    handleGoToMainMenu: jest.fn(),
    handleCollapse: jest.fn(),
  };
};

// Full-composition tests for the native `li`/`ul` API: the whole
// component tree is rendered via a host, complementing the isolated `nav` unit
// tests in `sidenav.component.spec.ts`.
describe("SideNav native API", () => {
  let fixture: ComponentFixture<NativeHost>;
  let nav: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NativeHost],
      providers: [
        { provide: SideNavService, useValue: desktopService() },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    fixture = TestBed.createComponent(NativeHost);
    fixture.detectChanges();
    nav = fixture.debugElement.query(By.css("nav.tedi-sidenav")).nativeElement;
  });

  it("keeps a plain aria-label attribute on the nav", () => {
    expect(nav.getAttribute("aria-label")).toBe("Peamenüü");
  });

  it("renders a single semantic list of real <li> items (no auto-wrapper duplicate)", () => {
    const lists = nav.querySelectorAll("ul.tedi-sidenav-list");
    expect(lists).toHaveLength(1);
    const directChildren = Array.from(lists[0].children);
    expect(directChildren.length).toBeGreaterThan(0);
    expect(directChildren.every((el) => el.tagName === "LI")).toBe(true);
  });

  it("nests the dropdown as a real <ul> under the item <li>", () => {
    const item = Array.from(nav.querySelectorAll("li.tedi-sidenav-item")).find(
      (li) => /Clinical/.test(li.textContent ?? ""),
    )!;
    const dropdown = item.querySelector("ul.tedi-sidenav-dropdown")!;
    expect(dropdown).toBeTruthy();
    expect(
      Array.from(dropdown.children).every((el) => el.tagName === "LI"),
    ).toBe(true);
  });

  it("renders a dropdown item with children as parent link + nested list (no re-render mirror)", () => {
    const group = nav.querySelector("li.tedi-sidenav-dropdown-parent")!;
    expect(
      group.querySelector(
        ".tedi-sidenav-dropdown-parent__row a.tedi-sidenav-dropdown-item__trigger",
      ),
    ).toBeTruthy();
    const nestedList = group.querySelector("ul.tedi-sidenav-dropdown-list")!;
    expect(
      nestedList.querySelectorAll("li.tedi-sidenav-dropdown-item"),
    ).toHaveLength(2);
    expect(group.querySelector('[style*="display: none"]')).toBeNull();
  });

  it("projects consumer header/footer as siblings of the list", () => {
    expect(nav.querySelector(":scope > .brand")).toBeTruthy();
    expect(nav.querySelector(":scope > .footer")).toBeTruthy();
  });

  it("uses no role=presentation or display:contents mitigation (issue #307)", () => {
    expect(nav.querySelectorAll('[role="presentation"]')).toHaveLength(0);
    expect(nav.querySelectorAll('[style*="display: contents"]')).toHaveLength(
      0,
    );
  });
});

describe("SideNav boolean inputs as bare attributes", () => {
  it("reads a bare attribute as true and the string false as false", () => {
    const service = desktopService();
    TestBed.configureTestingModule({
      imports: [BareAttributeHost],
      providers: [
        { provide: SideNavService, useValue: service },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    const fixture = TestBed.createComponent(BareAttributeHost);
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll(".tedi-sidenav-item");

    expect(service.collapsible()).toBe(true);
    expect(service.isCollapsed()).toBe(true);
    expect(items[0].classList).toContain("tedi-sidenav-item--selected");
    expect(items[1].classList).not.toContain("tedi-sidenav-item--selected");
  });
});

describe("SideNav secondary sidenav title", () => {
  it("hides the title from a plain showTitle attribute, still naming the panel by it", () => {
    const service = desktopService();
    service.isCollapsed.set(true);
    TestBed.configureTestingModule({
      imports: [UntitledLinkParentHost],
      providers: [
        { provide: SideNavService, useValue: service },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    const fixture = TestBed.createComponent(UntitledLinkParentHost);
    fixture.detectChanges();

    const panel = fixture.nativeElement.querySelector(
      ".tedi-sidenav-dropdown-wrapper--secondary",
    ) as HTMLElement;
    const title = panel.querySelector(
      ".tedi-sidenav-item__panel-title",
    ) as HTMLElement;

    expect(title.hidden).toBe(true);
    expect(panel.getAttribute("aria-labelledby")).toBe(title.id);
    expect(title.textContent).toContain("Clinical");
    expect(
      panel.querySelector(
        '.tedi-sidenav-dropdown-item--parent a[href="/clinical"]',
      ),
    ).not.toBeNull();
  });

  it("marks the parent link in the panel as the current page when its item is selected", () => {
    const service = desktopService();
    service.isCollapsed.set(true);
    TestBed.configureTestingModule({
      imports: [UntitledLinkParentHost],
      providers: [
        { provide: SideNavService, useValue: service },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    const fixture = TestBed.createComponent(UntitledLinkParentHost);
    fixture.detectChanges();
    const parent = () =>
      fixture.nativeElement.querySelector(
        ".tedi-sidenav-dropdown-item--parent",
      ) as HTMLElement;

    expect(parent().querySelector("a")?.hasAttribute("aria-current")).toBe(
      false,
    );

    fixture.componentInstance.selected.set(true);
    fixture.detectChanges();

    expect(parent().querySelector("a")?.getAttribute("aria-current")).toBe(
      "page",
    );
    expect(parent().classList).toContain(
      "tedi-sidenav-dropdown-item--selected",
    );
  });
});
