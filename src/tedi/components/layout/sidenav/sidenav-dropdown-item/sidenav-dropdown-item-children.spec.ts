import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { SideNavDropdownListComponent } from "../sidenav-dropdown-list/sidenav-dropdown-list.component";
import { SideNavDropdownItemComponent } from "./sidenav-dropdown-item.component";
import { SideNavItemComponent } from "../sidenav-item/sidenav-item.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { BreakpointService } from "../../../../services/breakpoint/breakpoint.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../../tokens/translation.token";

const imports = [SideNavDropdownListComponent, SideNavDropdownItemComponent];

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item>
      Haiguslugu
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#2026">2026</li>
        <li tedi-sidenav-dropdown-item>2025</li>
      </ul>
    </li>
    <button class="outside">Outside</button>
  `,
})
class PlainParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item href="#treatments">
      Treatments
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#active">Active</li>
      </ul>
    </li>
  `,
})
class LinkParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item>
      Haiguslugu
      <ul tedi-sidenav-dropdown-list [showTitle]="false">
        <li tedi-sidenav-dropdown-item href="#2026">2026</li>
      </ul>
    </li>
  `,
})
class UntitledPlainParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item href="#treatments">
      Treatments
      <ul tedi-sidenav-dropdown-list [showTitle]="false">
        <li tedi-sidenav-dropdown-item href="#active">Active</li>
      </ul>
    </li>
  `,
})
class UntitledLinkParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item [selected]="true">
      Haiguslugu
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#2026">2026</li>
      </ul>
    </li>
  `,
})
class SelectedPlainParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item href="#treatments" [selected]="true">
      Treatments
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#active">Active</li>
      </ul>
    </li>
  `,
})
class SelectedLinkParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item [href]="href()">
      Haiguslugu
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item href="#2026" [selected]="current()">
          2026
        </li>
      </ul>
    </li>
  `,
})
class CurrentChildHost {
  href = signal<string | undefined>(undefined);
  current = signal(true);
}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item route="/treatments">
      Treatments
      <ul tedi-sidenav-dropdown-list>
        <li tedi-sidenav-dropdown-item route="/treatments/active">Active</li>
      </ul>
    </li>
  `,
})
class RouteParentHost {}

@Component({
  standalone: true,
  imports,
  template: `
    <li tedi-sidenav-dropdown-item>
      Haiguslugu
      @if (hasList()) {
        <ul tedi-sidenav-dropdown-list>
          <li tedi-sidenav-dropdown-item href="#2026">2026</li>
        </ul>
      }
    </li>
  `,
})
class RemovableListHost {
  hasList = signal(true);
}

describe("SideNavDropdownItemComponent with children", () => {
  let isMobile: ReturnType<typeof signal<boolean>>;

  const setup = <T>(
    host: new () => T,
    options: {
      mobile?: boolean;
      itemDropdownOpen?: ReturnType<typeof signal<boolean>>;
    } = {},
  ) => {
    isMobile = signal(options.mobile ?? false);

    TestBed.configureTestingModule({
      imports: [host],
      providers: [
        {
          provide: BreakpointService,
          useValue: { isBelowBreakpoint: () => isMobile },
        },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        provideRouter([]),
        ...(options.itemDropdownOpen
          ? [
              {
                provide: SideNavItemComponent,
                useValue: {
                  dropdown: { open: options.itemDropdownOpen },
                  registerDropdownItem: jest.fn(),
                  unregisterDropdownItem: jest.fn(),
                },
              },
            ]
          : []),
      ],
    });

    const fixture = TestBed.createComponent(host);
    fixture.detectChanges();
    fixture.detectChanges();

    return fixture;
  };

  const groupDebug = (fixture: ComponentFixture<unknown>) =>
    fixture.debugElement.query(By.directive(SideNavDropdownItemComponent));
  const groupEl = (fixture: ComponentFixture<unknown>) =>
    groupDebug(fixture).nativeElement as HTMLElement;
  const group = (fixture: ComponentFixture<unknown>) =>
    groupDebug(fixture).componentInstance as SideNavDropdownItemComponent;
  const parent = (fixture: ComponentFixture<unknown>) =>
    groupEl(fixture).querySelector(
      ".tedi-sidenav-dropdown-parent__row",
    ) as HTMLElement;
  const panel = (fixture: ComponentFixture<unknown>) =>
    groupEl(fixture).querySelector(
      ".tedi-sidenav-dropdown-parent__panel",
    ) as HTMLElement;

  it("has the parent class instead of the item class on the host", () => {
    const fixture = setup(PlainParentHost);

    expect(groupEl(fixture).classList).toContain(
      "tedi-sidenav-dropdown-parent",
    );
    expect(groupEl(fixture).classList).not.toContain(
      "tedi-sidenav-dropdown-item",
    );
  });

  it("toggles the open state and reflects it on the host", () => {
    const fixture = setup(PlainParentHost);
    const open = () =>
      groupEl(fixture).classList.contains("tedi-sidenav-dropdown-parent--open");

    expect(open()).toBe(false);

    group(fixture).toggle();
    fixture.detectChanges();
    expect(open()).toBe(true);

    group(fixture).toggle();
    fixture.detectChanges();
    expect(open()).toBe(false);
  });

  describe("desktop, non-link parent (secondary sidenav)", () => {
    let fixture: ComponentFixture<PlainParentHost>;

    const openSecondary = () => {
      parent(fixture).click();
      fixture.detectChanges();
    };

    beforeEach(() => {
      fixture = setup(PlainParentHost);
    });

    it("renders the parent as a closed disclosure controlling the secondary sidenav", () => {
      const el = parent(fixture);

      expect(groupEl(fixture).classList).toContain(
        "tedi-sidenav-dropdown-parent--secondary",
      );
      expect(el.tagName).toBe("BUTTON");
      expect(el.getAttribute("type")).toBe("button");
      expect(el.hasAttribute("role")).toBe(false);
      expect(el.getAttribute("aria-expanded")).toBe("false");
      expect(el.getAttribute("aria-controls")).toBe(panel(fixture).id);
      expect(el.querySelector("tedi-icon")?.getAttribute("name")).toBe(
        "chevron_right",
      );
      expect(panel(fixture).classList).toContain(
        "tedi-sidenav-dropdown-parent__panel--secondary",
      );
      expect(panel(fixture).classList).not.toContain(
        "tedi-sidenav-dropdown-parent__panel--open",
      );
    });

    it("titles the secondary sidenav with the parent text", () => {
      expect(
        panel(fixture).querySelector(
          ".tedi-sidenav-dropdown-parent__panel-title",
        )?.textContent,
      ).toContain("Haiguslugu");
    });

    it("opens on click, marks the parent selected and registers as the open group", () => {
      openSecondary();

      expect(parent(fixture).getAttribute("aria-expanded")).toBe("true");
      expect(parent(fixture).classList).toContain(
        "tedi-sidenav-dropdown-item--selected",
      );
      expect(panel(fixture).classList).toContain(
        "tedi-sidenav-dropdown-parent__panel--open",
      );
      expect(TestBed.inject(SideNavService).openDropdownItem()).toBe(
        group(fixture),
      );
    });

    it("opens when the button is activated", () => {
      parent(fixture).click();
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(true);
    });

    it("closes on Escape and returns focus to the parent", () => {
      openSecondary();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(false);
      expect(document.activeElement).toBe(parent(fixture));
      expect(TestBed.inject(SideNavService).openDropdownItem()).toBeNull();
    });

    it("closes from the closing button and returns focus to the parent", () => {
      openSecondary();

      (
        panel(fixture).querySelector(".tedi-closing-button") as HTMLElement
      ).click();
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(false);
      expect(document.activeElement).toBe(parent(fixture));
    });

    it("closes on a click outside the group but not inside the secondary sidenav", () => {
      openSecondary();

      (
        panel(fixture).querySelectorAll(
          ".tedi-sidenav-dropdown-item__trigger",
        )[1] as HTMLElement
      ).click();
      fixture.detectChanges();
      expect(group(fixture).open()).toBe(true);

      (fixture.nativeElement.querySelector(".outside") as HTMLElement).click();
      fixture.detectChanges();
      expect(group(fixture).open()).toBe(false);
    });

    it("stays open on a click on the page when the nav has no secondary overlay", () => {
      TestBed.inject(SideNavService).showSecondaryOverlay.set(false);
      openSecondary();

      (fixture.nativeElement.querySelector(".outside") as HTMLElement).click();
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(true);
    });

    it("closes when a link in the secondary sidenav is followed", () => {
      openSecondary();

      (panel(fixture).querySelector("a") as HTMLElement).click();
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(false);
    });

    it("removes the Escape listener it added once closed", () => {
      const add = jest.spyOn(document, "addEventListener");
      const remove = jest.spyOn(document, "removeEventListener");

      openSecondary();
      const handler = add.mock.calls.find(([type]) => type === "keydown")?.[1];
      group(fixture).close();
      fixture.detectChanges();

      expect(handler).toBeDefined();
      expect(remove).toHaveBeenCalledWith("keydown", handler);

      add.mockRestore();
      remove.mockRestore();
    });
  });

  it("closes the secondary sidenav when the owning item collapses", () => {
    const itemDropdownOpen = signal(true);
    const fixture = setup(PlainParentHost, { itemDropdownOpen });

    group(fixture).toggle();
    fixture.detectChanges();
    expect(group(fixture).open()).toBe(true);

    itemDropdownOpen.set(false);
    fixture.detectChanges();

    expect(group(fixture).open()).toBe(false);
  });

  it("closes a drilled-open parent whose nested list is removed", () => {
    const fixture = setup(RemovableListHost, { mobile: true });
    const service = TestBed.inject(SideNavService);
    const item = group(fixture);

    parent(fixture).click();
    fixture.detectChanges();
    expect(service.openDropdownItem()).toBe(item);

    fixture.componentInstance.hasList.set(false);
    fixture.detectChanges();

    expect(item.open()).toBe(false);
    expect(service.openDropdownItem()).toBeNull();
  });

  it("moves focus into the panel when a non-link parent is drilled open on mobile", () => {
    const fixture = setup(PlainParentHost, { mobile: true });

    parent(fixture).click();
    fixture.detectChanges();
    TestBed.tick();

    expect(document.activeElement).toBe(
      panel(fixture).querySelector('a[href="#2026"]'),
    );
  });

  it("closes an inline-expanded group when the nav leaves the collapsed rail", () => {
    const fixture = setup(PlainParentHost);
    TestBed.inject(SideNavService).isCollapsed.set(true);
    fixture.detectChanges();
    parent(fixture).click();
    fixture.detectChanges();
    expect(group(fixture).open()).toBe(true);

    isMobile.set(true);
    fixture.detectChanges();

    expect(group(fixture).open()).toBe(false);
  });

  it("follows later changes of the projected parent text", async () => {
    const fixture = setup(PlainParentHost);
    const label = Array.from(
      parent(fixture).querySelector(".tedi-sidenav-dropdown-item__trigger")!
        .childNodes,
    ).find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
    )!;

    label.textContent = "Medical history";
    await Promise.resolve();
    parent(fixture).click();
    fixture.detectChanges();

    expect(
      panel(fixture).querySelector(".tedi-sidenav-dropdown-parent__panel-title")
        ?.textContent,
    ).toBe("Medical history");
  });

  it("expands a non-link parent inline on the collapsed nav", () => {
    const fixture = setup(PlainParentHost);
    const service = TestBed.inject(SideNavService);
    service.isCollapsed.set(true);
    fixture.detectChanges();

    const el = parent(fixture);
    expect(el.classList).toContain("tedi-sidenav-dropdown-parent__row--inline");
    expect(groupEl(fixture).classList).not.toContain(
      "tedi-sidenav-dropdown-parent--secondary",
    );
    expect(el.tagName).toBe("BUTTON");
    expect(el.getAttribute("aria-controls")).toBeNull();
    expect(el.querySelector("tedi-icon")?.getAttribute("name")).toBe(
      "expand_more",
    );

    el.click();
    fixture.detectChanges();

    expect(el.getAttribute("aria-expanded")).toBe("true");
    expect(el.querySelector("tedi-icon")?.getAttribute("data-open")).toBe(
      "true",
    );
    expect(service.openDropdownItem()).toBeNull();
  });

  describe("selected", () => {
    const selectedClass = "tedi-sidenav-dropdown-item--selected";

    it("is not selected by default", () => {
      const fixture = setup(LinkParentHost);

      expect(parent(fixture).classList).not.toContain(selectedClass);
      expect(
        parent(fixture).querySelector("a")?.hasAttribute("aria-current"),
      ).toBe(false);
    });

    it("marks a non-link parent selected without aria-current", () => {
      const fixture = setup(SelectedPlainParentHost);

      expect(parent(fixture).classList).toContain(selectedClass);
      expect(
        parent(fixture)
          .querySelector(".tedi-sidenav-dropdown-item__trigger")
          ?.hasAttribute("aria-current"),
      ).toBe(false);
    });

    describe("with the current page in its secondary sidenav", () => {
      const host = (fixture: ComponentFixture<unknown>) =>
        fixture.componentInstance as CurrentChildHost;

      it("marks a non-link parent selected and as holding the current page", () => {
        const fixture = setup(CurrentChildHost);

        expect(parent(fixture).classList).toContain(selectedClass);
        expect(parent(fixture).getAttribute("aria-current")).toBe("true");

        host(fixture).current.set(false);
        fixture.detectChanges();

        expect(parent(fixture).classList).not.toContain(selectedClass);
        expect(parent(fixture).hasAttribute("aria-current")).toBe(false);
      });

      it("marks a link parent's link as holding the current page", () => {
        const fixture = setup(CurrentChildHost);
        host(fixture).href.set("#haiguslugu");
        fixture.detectChanges();

        expect(parent(fixture).classList).toContain(selectedClass);
        expect(
          parent(fixture).querySelector("a")?.getAttribute("aria-current"),
        ).toBe("true");
      });

      it("openSelectedLevel drills into its view on mobile", () => {
        const fixture = setup(CurrentChildHost, { mobile: true });
        const service = TestBed.inject(SideNavService);

        group(fixture).openSelectedLevel();

        expect(group(fixture).open()).toBe(true);
        expect(service.openDropdownItem()).toBe(group(fixture));
      });

      it("openSelectedLevel does nothing on desktop or without the current page", () => {
        const desktop = setup(CurrentChildHost);
        group(desktop).openSelectedLevel();
        expect(group(desktop).open()).toBe(false);

        TestBed.resetTestingModule();
        const mobile = setup(CurrentChildHost, { mobile: true });
        host(mobile).current.set(false);
        mobile.detectChanges();
        group(mobile).openSelectedLevel();
        expect(group(mobile).open()).toBe(false);
      });

      it("leaves the mark to the page itself where it shows, e.g. on mobile", () => {
        const fixture = setup(CurrentChildHost, { mobile: true });

        expect(parent(fixture).classList).not.toContain(selectedClass);
        expect(parent(fixture).hasAttribute("aria-current")).toBe(false);
      });
    });

    it("marks a link parent selected and the current page", () => {
      const fixture = setup(SelectedLinkParentHost);

      expect(parent(fixture).classList).toContain(selectedClass);
      expect(
        parent(fixture).querySelector("a")?.getAttribute("aria-current"),
      ).toBe("page");
    });
  });

  describe("link parent", () => {
    const toggleButton = (fixture: ComponentFixture<unknown>) =>
      groupEl(fixture).querySelector(
        ".tedi-sidenav-dropdown-parent__toggle",
      ) as HTMLButtonElement | null;
    const parentLink = (fixture: ComponentFixture<unknown>) =>
      parent(fixture).querySelector("a") as HTMLAnchorElement;

    it("keeps the row a link and adds a separate toggle for the secondary sidenav on desktop", () => {
      const fixture = setup(LinkParentHost);
      const toggle = toggleButton(fixture)!;

      expect(parent(fixture).getAttribute("role")).toBeNull();
      expect(toggle.getAttribute("aria-expanded")).toBe("false");
      expect(toggle.getAttribute("aria-controls")).toBe(panel(fixture).id);
      expect(toggle.getAttribute("aria-label")).toBe("Treatments alammenüü");
      expect(toggle.querySelector("tedi-icon")?.textContent?.trim()).toBe(
        "chevron_right",
      );

      toggle.click();
      fixture.detectChanges();

      expect(toggle.getAttribute("aria-expanded")).toBe("true");
      expect(parent(fixture).classList).not.toContain(
        "tedi-sidenav-dropdown-item--selected",
      );
      expect(TestBed.inject(SideNavService).openDropdownItem()).toBe(
        group(fixture),
      );
    });

    it("doesn't cancel Enter, Space or clicks inside the row, so the toggle and the link work", () => {
      const fixture = setup(LinkParentHost);
      const events = [
        new KeyboardEvent("keydown", {
          key: "Enter",
          bubbles: true,
          cancelable: true,
        }),
        new KeyboardEvent("keydown", {
          key: " ",
          bubbles: true,
          cancelable: true,
        }),
      ];

      events.forEach((event) => toggleButton(fixture)!.dispatchEvent(event));
      const click = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      });
      parentLink(fixture).dispatchEvent(click);

      expect(events.map((event) => event.defaultPrevented)).toEqual([
        false,
        false,
      ]);
      expect(click.defaultPrevented).toBe(false);
    });

    it("hides the title when the list's showTitle is false, still naming the panel by it", () => {
      const fixture = setup(UntitledPlainParentHost);
      const title = panel(fixture).querySelector(
        ".tedi-sidenav-dropdown-parent__panel-title",
      ) as HTMLElement;

      expect(title.hidden).toBe(true);
      expect(title.textContent).toContain("Haiguslugu");
      expect(panel(fixture).getAttribute("aria-labelledby")).toBe(title.id);
    });

    it("hides a link parent's title too when the list's showTitle is false", () => {
      const fixture = setup(UntitledLinkParentHost);
      toggleButton(fixture)!.click();
      fixture.detectChanges();

      expect(
        (
          panel(fixture).querySelector(
            ".tedi-sidenav-dropdown-parent__panel-title",
          ) as HTMLElement
        ).hidden,
      ).toBe(true);
    });

    it("titles the secondary sidenav without repeating the parent link", () => {
      const fixture = setup(LinkParentHost);
      toggleButton(fixture)!.click();
      fixture.detectChanges();
      const title = panel(fixture).querySelector(
        ".tedi-sidenav-dropdown-parent__panel-title",
      ) as HTMLElement;

      expect(title.hidden).toBe(false);
      expect(title.textContent).toContain("Treatments");
      expect(panel(fixture).querySelector('a[href="#treatments"]')).toBeNull();
      expect(panel(fixture).getAttribute("aria-labelledby")).toBe(title.id);
    });

    it("makes a route parent a router link", () => {
      const fixture = setup(RouteParentHost);

      expect(toggleButton(fixture)).not.toBeNull();
      expect(parentLink(fixture).getAttribute("href")).toBe("/treatments");
    });

    it("returns focus to the toggle when closed with Escape", () => {
      const fixture = setup(LinkParentHost);
      toggleButton(fixture)!.click();
      fixture.detectChanges();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(false);
      expect(document.activeElement).toBe(toggleButton(fixture));
    });

    it("expands inline from its toggle on the collapsed nav", () => {
      const fixture = setup(LinkParentHost);
      TestBed.inject(SideNavService).isCollapsed.set(true);
      fixture.detectChanges();
      const toggle = toggleButton(fixture)!;

      expect(toggle.querySelector("tedi-icon")?.textContent?.trim()).toBe(
        "expand_more",
      );
      expect(toggle.getAttribute("aria-controls")).toBeNull();

      toggle.click();
      fixture.detectChanges();

      expect(group(fixture).open()).toBe(true);
      expect(TestBed.inject(SideNavService).openDropdownItem()).toBeNull();
    });

    it("drills from its whole row on mobile and leads its view as a link", () => {
      const fixture = setup(LinkParentHost, { mobile: true });

      expect(toggleButton(fixture)).toBeNull();
      expect(parent(fixture).querySelector("a")).toBeNull();
      expect(parent(fixture).tagName).toBe("BUTTON");
      expect(parent(fixture).getAttribute("aria-expanded")).toBe("false");
      expect(
        parent(fixture).querySelector("tedi-icon")?.getAttribute("name"),
      ).toBe("chevron_right");

      parent(fixture).click();
      fixture.detectChanges();
      TestBed.tick();

      expect(TestBed.inject(SideNavService).openDropdownItem()).toBe(
        group(fixture),
      );
      expect(parent(fixture).tagName).toBe("DIV");
      expect(document.activeElement).toBe(parentLink(fixture));
    });
  });

  it("drills a non-link parent on mobile instead of opening a secondary sidenav", () => {
    const fixture = setup(PlainParentHost, { mobile: true });

    expect(parent(fixture).classList).toContain(
      "tedi-sidenav-dropdown-parent__row--drillable",
    );
    expect(groupEl(fixture).classList).not.toContain(
      "tedi-sidenav-dropdown-parent--secondary",
    );
    expect(
      parent(fixture).querySelector("tedi-icon")?.getAttribute("name"),
    ).toBe("chevron_right");

    parent(fixture).click();
    fixture.detectChanges();

    expect(parent(fixture).getAttribute("role")).toBeNull();
  });
});
