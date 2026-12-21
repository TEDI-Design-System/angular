import { Component, PLATFORM_ID, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import {
  TopNavComponent,
  TopNavGroupComponent,
  TopNavItemComponent,
  TopNavItemEndDirective,
  TopNavItemStartDirective,
  TopNavMaxWidth,
  TopNavSeparatorComponent,
  TopNavSubitemComponent,
  TopNavSubmenuFit,
  TopNavTextSize,
} from "./index";

class TranslationMock {
  translate(key: string) {
    return key;
  }
  track(key: string) {
    return () => key;
  }
}

@Component({
  standalone: true,
  imports: [
    TopNavComponent,
    TopNavItemComponent,
    TopNavItemStartDirective,
    TopNavItemEndDirective,
    TopNavGroupComponent,
    TopNavSubitemComponent,
    TopNavSeparatorComponent,
  ],
  template: `
    <tedi-top-nav
      ariaLabel="Peamenüü"
      [submenuFit]="submenuFit()"
      [maxWidth]="maxWidth()"
      [textSize]="textSize()"
      [submenuTextSize]="submenuTextSize()"
      [showMobileOverlay]="showMobileOverlay()"
    >
      <tedi-top-nav-item
        href="/avaleht"
        iconLeft="home"
        [selected]="homeSelected()"
        (clicked)="clicks.push('home')"
      >
        Avaleht
        <span tediTopNavItemStart class="start">S</span>
        <span tediTopNavItemEnd class="end">Uus</span>
      </tedi-top-nav-item>
      <tedi-top-nav-item
        [selected]="familySelected()"
        (clicked)="clicks.push('family')"
      >
        Perekond
        <tedi-top-nav-group title="Abielu" icon="favorite">
          <tedi-top-nav-subitem href="/abiellumine" selected>
            Abiellumine
          </tedi-top-nav-subitem>
          <tedi-top-nav-subitem
            route="/lahutus"
            (clicked)="clicks.push('subitem'); onSubitemClick()"
          >
            Abielu lahutamine
          </tedi-top-nav-subitem>
        </tedi-top-nav-group>
        <tedi-top-nav-group>
          <tedi-top-nav-subitem href="/muu" target="_blank">
            Muu
          </tedi-top-nav-subitem>
        </tedi-top-nav-group>
      </tedi-top-nav-item>
      <tedi-top-nav-item>
        Töö
        <tedi-top-nav-group title="Töösuhted">
          <tedi-top-nav-subitem href="/leping">Tööleping</tedi-top-nav-subitem>
        </tedi-top-nav-group>
        <tedi-top-nav-group title="Tühi" />
      </tedi-top-nav-item>
      <tedi-top-nav-separator />
      <tedi-top-nav-item route="/seaded">Seaded</tedi-top-nav-item>
      <tedi-top-nav-item
        href="https://example.com"
        target="_blank"
        iconRight="arrow_outward"
      >
        Haridus
      </tedi-top-nav-item>
    </tedi-top-nav>
    <button type="button" class="outside">Väljas</button>
  `,
})
class TestHostComponent {
  submenuFit = signal<TopNavSubmenuFit>("full");
  maxWidth = signal<TopNavMaxWidth>("xxl");
  textSize = signal<TopNavTextSize>("default");
  submenuTextSize = signal<TopNavTextSize>("default");
  showMobileOverlay = signal(true);
  homeSelected = signal(true);
  familySelected = signal(false);
  clicks: string[] = [];
  onSubitemClick: () => void = () => undefined;
}

describe("TopNavComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let element: HTMLElement;
  let isMobile: ReturnType<typeof signal<boolean>>;

  const query = <T extends HTMLElement = HTMLElement>(selector: string) =>
    element.querySelector<T>(selector);
  const queryAll = <T extends HTMLElement = HTMLElement>(selector: string) =>
    Array.from(element.querySelectorAll<T>(selector));
  const links = () => queryAll(".tedi-top-nav__link");
  const familyButton = () => links()[1] as HTMLButtonElement;
  const workButton = () => links()[2] as HTMLButtonElement;
  const submenu = () => query(".tedi-top-nav__submenu");
  const click = (el: HTMLElement) => {
    el.click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    isMobile = signal(false);

    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        provideRouter([{ path: "**", children: [] }]),
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        {
          provide: BreakpointService,
          useValue: { isBelowBreakpoint: () => isMobile },
        },
      ],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  describe("desktop bar", () => {
    it("renders a labelled nav landmark", () => {
      const nav = query("nav");

      expect(nav?.classList).toContain("tedi-top-nav__nav");
      expect(nav?.getAttribute("aria-label")).toBe("Peamenüü");
    });

    it("renders items and separators in the order they are written", () => {
      const entries = queryAll(".tedi-top-nav__list > li").map((li) =>
        li.classList.contains("tedi-top-nav__separator")
          ? "|"
          : li.querySelector(".tedi-top-nav__label")?.textContent?.trim(),
      );

      expect(entries).toEqual([
        "Avaleht",
        "Perekond",
        "Töö",
        "|",
        "Seaded",
        "Haridus anchor.new-tab",
      ]);
      expect(
        query(".tedi-top-nav__separator")?.getAttribute("aria-hidden"),
      ).toBe("true");
      expect(query('[role="separator"]')).toBeNull();
    });

    it("tells screen readers that a link opens in a new tab", () => {
      const links = queryAll(".tedi-top-nav__list a.tedi-top-nav__link");
      const hint = (link: Element) =>
        link.querySelector(".sr-only")?.textContent?.trim();

      expect(hint(links[0])).toBeUndefined();
      expect(hint(links[links.length - 1])).toBe("anchor.new-tab");

      click(familyButton());

      const sublinks = queryAll(".tedi-top-nav__subitem-link");

      expect(hint(sublinks[0])).toBeUndefined();
      expect(hint(sublinks[sublinks.length - 1])).toBe("anchor.new-tab");
    });

    it("renders a link for an item without groups", () => {
      const [home, , , settings, education] = links();

      expect(home.tagName).toBe("A");
      expect(home.getAttribute("href")).toBe("/avaleht");
      expect(settings.getAttribute("href")).toBe("/seaded");
      expect(education.getAttribute("target")).toBe("_blank");
      expect(education.getAttribute("rel")).toBe("noopener noreferrer");
    });

    it("marks the selected link as the current page", () => {
      const [home, , , settings] = links();

      expect(home.getAttribute("aria-current")).toBe("page");
      expect(home.classList).toContain("tedi-top-nav__link--selected");
      expect(settings.getAttribute("aria-current")).toBeNull();

      host.homeSelected.set(false);
      fixture.detectChanges();

      expect(home.getAttribute("aria-current")).toBeNull();
      expect(home.classList).not.toContain("tedi-top-nav__link--selected");
    });

    it("marks a selected button item as the current section, and an open one not", () => {
      host.familySelected.set(false);
      fixture.detectChanges();
      click(familyButton());

      expect(familyButton().getAttribute("aria-expanded")).toBe("true");
      expect(familyButton().hasAttribute("aria-current")).toBe(false);

      host.familySelected.set(true);
      fixture.detectChanges();

      expect(familyButton().getAttribute("aria-current")).toBe("true");
    });

    it("renders the icons and slots around the label in order", () => {
      const [home, family, , , education] = links();

      expect(Array.from(home.children).map((child) => child.className)).toEqual(
        [
          "start",
          expect.stringContaining("tedi-top-nav__icon"),
          "tedi-top-nav__label",
          "end",
        ],
      );
      expect(home.querySelectorAll("tedi-icon").length).toBe(1);
      expect(education.querySelectorAll("tedi-icon").length).toBe(1);
      expect(
        education.lastElementChild?.classList.contains("tedi-top-nav__icon"),
      ).toBe(true);
      expect(family.querySelector(".tedi-top-nav__chevron")).not.toBeNull();
      expect(home.querySelector(".tedi-top-nav__chevron")).toBeNull();
    });

    it("emits clicked from a link item", () => {
      links()[0].addEventListener("click", (event) => event.preventDefault());
      click(links()[0]);

      expect(host.clicks).toEqual(["home"]);
    });

    it("marks the small text sizes on the host", () => {
      const nav = query<HTMLElement>("tedi-top-nav")!;

      expect(nav.classList).not.toContain("tedi-top-nav--text-small");
      expect(nav.classList).not.toContain("tedi-top-nav--submenu-text-small");

      host.textSize.set("small");
      fixture.detectChanges();
      expect(nav.classList).toContain("tedi-top-nav--text-small");
      expect(nav.classList).not.toContain("tedi-top-nav--submenu-text-small");

      host.submenuTextSize.set("small");
      fixture.detectChanges();
      expect(nav.classList).toContain("tedi-top-nav--submenu-text-small");
    });

    it("applies maxWidth to the list", () => {
      const list = query(".tedi-top-nav__list")!;

      expect(list.style.maxWidth).toBe("87.5rem");

      host.maxWidth.set("lg");
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("62rem");

      host.maxWidth.set(1200);
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("1200px");

      host.maxWidth.set("90rem");
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("90rem");

      host.maxWidth.set("1200");
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("1200px");

      host.maxWidth.set("xs");
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("");

      host.maxWidth.set("none");
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("");

      host.maxWidth.set(0);
      fixture.detectChanges();
      expect(list.style.maxWidth).toBe("");
    });
  });

  describe("submenu", () => {
    it("renders a button for an item with groups", () => {
      expect(familyButton().tagName).toBe("BUTTON");
      expect(familyButton().getAttribute("type")).toBe("button");
      expect(familyButton().getAttribute("aria-expanded")).toBe("false");
      expect(familyButton().getAttribute("aria-controls")).toBeNull();
      expect(submenu()).toBeNull();
    });

    it("opens and closes on click", () => {
      click(familyButton());

      expect(host.clicks).toEqual(["family"]);
      expect(familyButton().getAttribute("aria-expanded")).toBe("true");
      expect(familyButton().getAttribute("aria-controls")).toBe(submenu()?.id);
      expect(familyButton().classList).toContain(
        "tedi-top-nav__link--selected",
      );
      expect(
        familyButton().querySelector(".tedi-top-nav__chevron--open"),
      ).not.toBeNull();

      click(familyButton());

      expect(submenu()).toBeNull();
      expect(familyButton().getAttribute("aria-expanded")).toBe("false");
    });

    it("shows one submenu at a time", () => {
      click(familyButton());
      click(workButton());

      expect(queryAll(".tedi-top-nav__submenu").length).toBe(1);
      expect(familyButton().getAttribute("aria-expanded")).toBe("false");
      expect(workButton().getAttribute("aria-expanded")).toBe("true");
      expect(submenu()?.textContent).toContain("Tööleping");
    });

    it("renders groups with their title, icon and links", () => {
      click(familyButton());

      const groups = queryAll(".tedi-top-nav__group");
      const title = groups[0].querySelector(".tedi-top-nav__group-title")!;
      const list = groups[0].querySelector("ul")!;

      expect(groups.length).toBe(2);
      expect(title.textContent).toContain("Abielu");
      expect(title.querySelector("tedi-icon")).not.toBeNull();
      expect(list.getAttribute("aria-labelledby")).toBe(title.id);
      expect(groups[1].querySelector(".tedi-top-nav__group-title")).toBeNull();
      expect(
        groups[1].querySelector("ul")?.getAttribute("aria-labelledby"),
      ).toBeNull();
    });

    it("renders subitem links", () => {
      click(familyButton());

      const [married, divorce, other] = queryAll(".tedi-top-nav__subitem-link");

      expect(married.getAttribute("href")).toBe("/abiellumine");
      expect(married.getAttribute("aria-current")).toBe("page");
      expect(married.classList).toContain(
        "tedi-top-nav__subitem-link--selected",
      );
      expect(divorce.getAttribute("href")).toBe("/lahutus");
      expect(divorce.getAttribute("aria-current")).toBeNull();
      expect(other.getAttribute("target")).toBe("_blank");
      expect(other.getAttribute("rel")).toBe("noopener noreferrer");
    });

    it("closes when a subitem is clicked", () => {
      click(familyButton());

      const divorce = queryAll(".tedi-top-nav__subitem-link")[1];
      divorce.addEventListener("click", (event) => event.preventDefault());
      click(divorce);

      expect(host.clicks).toEqual(["family", "subitem"]);
      expect(submenu()).toBeNull();
    });

    it("closes when a link of the bar is followed", () => {
      click(familyButton());
      expect(submenu()).not.toBeNull();

      const home = links()[0];
      home.addEventListener("click", (event) => event.preventDefault());
      click(home);

      expect(submenu()).toBeNull();
    });

    it("closes on Escape and returns focus to its button", () => {
      click(familyButton());
      queryAll(".tedi-top-nav__subitem-link")[0].focus();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(submenu()).toBeNull();
      expect(document.activeElement).toBe(familyButton());
    });

    it("ignores Escape while focus is outside the navigation", () => {
      click(familyButton());
      query<HTMLButtonElement>(".outside")?.focus();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(submenu()).not.toBeNull();
      expect(document.activeElement).toBe(query(".outside"));
    });

    it("closes on Escape while nothing is focused", () => {
      click(familyButton());
      (document.activeElement as HTMLElement | null)?.blur();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(submenu()).toBeNull();
    });

    it("ignores an Escape that was already handled", () => {
      click(familyButton());
      familyButton().focus();

      const event = new KeyboardEvent("keydown", {
        key: "Escape",
        cancelable: true,
      });
      event.preventDefault();
      document.dispatchEvent(event);
      fixture.detectChanges();

      expect(submenu()).not.toBeNull();
    });

    it("does not reopen after the user closed it and its item gets selected", () => {
      click(familyButton());
      click(queryAll(".tedi-top-nav__subitem-link")[0]);
      expect(submenu()).toBeNull();

      host.familySelected.set(true);
      fixture.detectChanges();

      expect(submenu()).toBeNull();
    });

    it("leads Tab from its button into the full-width submenu and on to the next item", () => {
      const tab = (from: HTMLElement, shiftKey = false) => {
        const event = new KeyboardEvent("keydown", {
          key: "Tab",
          shiftKey,
          bubbles: true,
          cancelable: true,
        });

        from.focus();
        from.dispatchEvent(event);
        return event;
      };

      click(familyButton());

      const subitems = queryAll(".tedi-top-nav__subitem-link");
      const last = subitems[subitems.length - 1];
      const next = links()[2];

      expect(tab(familyButton()).defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(subitems[0]);

      tab(subitems[0], true);
      expect(document.activeElement).toBe(familyButton());

      tab(last);
      expect(document.activeElement).toBe(next);

      tab(next, true);
      expect(document.activeElement).toBe(last);

      expect(tab(subitems[0]).defaultPrevented).toBe(false);
    });

    it("lets Tab leave the navigation from the end of the bar without entering the submenu again", () => {
      click(familyButton());

      const subitems = queryAll(".tedi-top-nav__subitem-link");
      const lastInBar = links()[links().length - 1];
      const event = new KeyboardEvent("keydown", {
        key: "Tab",
        bubbles: true,
        cancelable: true,
      });

      lastInBar.focus();
      lastInBar.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(subitems[subitems.length - 1]);
    });

    it("sends Shift+Tab from after the navigation to the end of the bar", () => {
      click(familyButton());

      const subitems = queryAll(".tedi-top-nav__subitem-link");
      const last = subitems[subitems.length - 1];
      const lastInBar = links()[links().length - 1];
      const focusIn = (relatedTarget: Element | null) =>
        last.dispatchEvent(
          new FocusEvent("focusin", { bubbles: true, relatedTarget }),
        );

      focusIn(query(".outside"));
      expect(document.activeElement).toBe(lastInBar);

      last.focus();
      focusIn(subitems[0]);
      expect(document.activeElement).toBe(last);

      query(".tedi-top-nav__nav")?.dispatchEvent(
        new Event("pointerdown", { bubbles: true }),
      );
      focusIn(query(".outside"));
      expect(document.activeElement).toBe(last);
    });

    it("returns focus to its button when a focused subitem closes it", () => {
      click(familyButton());
      const subitem = queryAll(".tedi-top-nav__subitem-link")[0];

      subitem.focus();
      click(subitem);

      expect(submenu()).toBeNull();
      expect(document.activeElement).toBe(familyButton());
    });

    it("leaves focus where the clicked handler moved it", () => {
      click(familyButton());
      const subitem = queryAll(".tedi-top-nav__subitem-link")[0];

      subitem.focus();
      host.onSubitemClick = () => query<HTMLButtonElement>(".outside")?.focus();
      click(queryAll(".tedi-top-nav__subitem-link")[1]);

      expect(submenu()).toBeNull();
      expect(document.activeElement).toBe(query(".outside"));
    });

    it("leaves Tab alone in the content-width submenu", () => {
      host.submenuFit.set("content");
      click(familyButton());

      const event = new KeyboardEvent("keydown", {
        key: "Tab",
        bubbles: true,
        cancelable: true,
      });
      familyButton().focus();
      familyButton().dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(familyButton());
    });

    it("closes the content-width submenu when focus leaves its item", () => {
      host.submenuFit.set("content");
      click(familyButton());

      const links = queryAll<HTMLElement>(".tedi-top-nav__subitem-link");

      familyButton().focus();
      links[0].focus();
      links[links.length - 1].focus();
      fixture.detectChanges();
      expect(submenu()).not.toBeNull();

      query<HTMLElement>(".outside")!.focus();
      fixture.detectChanges();
      expect(submenu()).toBeNull();
      expect(familyButton().getAttribute("aria-expanded")).toBe("false");
    });

    it("keeps the content-width submenu in the viewport", () => {
      let rect = { left: 300, right: 1500 };
      const rectSpy = jest
        .spyOn(HTMLElement.prototype, "getBoundingClientRect")
        .mockImplementation(() => rect as DOMRect);
      const widthSpy = jest
        .spyOn(document.documentElement, "clientWidth", "get")
        .mockReturnValue(1280);

      host.submenuFit.set("content");
      click(familyButton());
      TestBed.tick();

      const panel = query<HTMLElement>(".tedi-top-nav__submenu--inline")!;
      const shift = () =>
        panel.style.getPropertyValue("--_top-nav-submenu-shift");

      expect(panel.style.maxWidth).toBe("1280px");
      expect(shift()).toBe("220px");

      rect = { left: 100, right: 1500 };
      window.dispatchEvent(new Event("resize"));
      expect(shift()).toBe("100px");

      rect = { left: 300, right: 900 };
      window.dispatchEvent(new Event("resize"));
      expect(shift()).toBe("0px");

      rectSpy.mockRestore();
      widthSpy.mockRestore();
    });

    it("keeps the full-width submenu open when focus leaves it", () => {
      click(familyButton());

      queryAll<HTMLElement>(".tedi-top-nav__subitem-link")[0].focus();
      query<HTMLElement>(".outside")!.focus();
      fixture.detectChanges();

      expect(submenu()).not.toBeNull();
    });

    it("stays open on other keys", () => {
      click(familyButton());

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      fixture.detectChanges();

      expect(submenu()).not.toBeNull();
    });

    it("closes on a press outside the nav only", () => {
      click(familyButton());

      submenu()!.dispatchEvent(
        new MouseEvent("mousedown", { bubbles: true, composed: true }),
      );
      fixture.detectChanges();
      expect(submenu()).not.toBeNull();

      query(".outside")!.dispatchEvent(
        new MouseEvent("mousedown", { bubbles: true, composed: true }),
      );
      fixture.detectChanges();
      expect(submenu()).toBeNull();
    });

    it("stops listening on the document once closed", () => {
      const remove = jest.spyOn(document, "removeEventListener");

      click(familyButton());
      click(familyButton());

      expect(remove).toHaveBeenCalledWith("mousedown", expect.any(Function));
      expect(remove).toHaveBeenCalledWith("keydown", expect.any(Function));
      remove.mockRestore();
    });

    it("opens the submenu of a selected item and follows the selection", () => {
      host.familySelected.set(true);
      fixture.detectChanges();

      expect(submenu()?.textContent).toContain("Abiellumine");

      click(familyButton());
      expect(submenu()).toBeNull();
      expect(familyButton().classList).toContain(
        "tedi-top-nav__link--selected",
      );

      host.familySelected.set(false);
      fixture.detectChanges();
      expect(familyButton().classList).not.toContain(
        "tedi-top-nav__link--selected",
      );
    });

    it("renders the full-width submenu below the bar with the max width", () => {
      click(familyButton());

      expect(submenu()?.parentElement?.tagName).toBe("NAV");
      expect(submenu()?.classList).not.toContain(
        "tedi-top-nav__submenu--inline",
      );
      expect(query(".tedi-top-nav__submenu-inner")?.style.maxWidth).toBe(
        "87.5rem",
      );
    });

    it("renders the content-width submenu inside its item", () => {
      host.submenuFit.set("content");
      fixture.detectChanges();
      click(familyButton());

      const item = familyButton().parentElement!;

      expect(queryAll(".tedi-top-nav__submenu").length).toBe(1);
      expect(submenu()?.parentElement).toBe(item);
      expect(submenu()?.classList).toContain("tedi-top-nav__submenu--inline");
      expect(item.classList).toContain(
        "tedi-top-nav__item--has-inline-submenu",
      );
      expect(familyButton().getAttribute("aria-controls")).toBe(submenu()?.id);
      expect(query(".tedi-top-nav__submenu-inner")?.style.maxWidth).toBe("");
    });
  });

  describe("mobile menu", () => {
    beforeEach(() => {
      isMobile.set(true);
      fixture.detectChanges();
    });

    it("renders the sidenav instead of the bar", () => {
      const nav = query("nav");

      expect(query(".tedi-top-nav__nav")).toBeNull();
      expect(nav?.classList).toContain("tedi-sidenav");
      expect(nav?.getAttribute("aria-label")).toBe("Peamenüü");
    });

    it("renders items without the separator", () => {
      const items = queryAll(".tedi-sidenav-list > .tedi-sidenav-item");

      expect(items.length).toBe(5);
      expect(query(".tedi-top-nav__separator")).toBeNull();
      expect(
        items[0]
          .querySelector("a.tedi-sidenav-item__title")
          ?.getAttribute("href"),
      ).toBe("/avaleht");
      expect(items[0].classList).toContain("tedi-sidenav-item--selected");
      expect(
        items[0]
          .querySelector(".tedi-sidenav-item__text")
          ?.textContent?.replace(/\s+/g, " ")
          .trim(),
      ).toBe("S Avaleht Uus");
      expect(items[0].querySelector(".tedi-sidenav-item__icon")).not.toBeNull();
    });

    it("renders the right icon after the label", () => {
      const icons = queryAll(".tedi-sidenav-list .tedi-top-nav__mobile-icon");

      expect(icons.length).toBe(1);
      expect(icons[0].textContent?.trim()).toBe("arrow_outward");
      expect(
        icons[0].closest(".tedi-sidenav-item__text")?.textContent,
      ).toContain("arrow_outward");
    });

    it("renders a titled group as a parent of its subitems", () => {
      const family = queryAll(".tedi-sidenav-list > .tedi-sidenav-item")[1];
      const dropdown = family.querySelector(".tedi-sidenav-dropdown")!;
      const text = (items: ArrayLike<Element>) =>
        Array.from(items).map((item) => item.textContent?.trim());

      expect(
        family.querySelector("button.tedi-sidenav-item__title"),
      ).not.toBeNull();

      const parent = dropdown.querySelector(
        ":scope > .tedi-sidenav-dropdown-parent",
      )!;

      expect(
        parent
          .querySelector("button.tedi-sidenav-dropdown-parent__row")
          ?.textContent?.trim(),
      ).toContain("Abielu");
      expect(
        text(
          parent.querySelectorAll(
            ".tedi-sidenav-dropdown-list .tedi-sidenav-dropdown-item",
          ),
        ),
      ).toEqual(["Abiellumine", "Abielu lahutamine"]);
      expect(
        text(dropdown.querySelectorAll(":scope > .tedi-sidenav-dropdown-item")),
      ).toEqual(["Muu anchor.new-tab"]);
    });

    it("leaves out a titled group without subitems", () => {
      const work = queryAll(".tedi-sidenav-list > .tedi-sidenav-item")[2];

      expect(
        work.querySelectorAll(".tedi-sidenav-dropdown-parent").length,
      ).toBe(1);
      expect(work.textContent).toContain("Töösuhted");
      expect(work.textContent).not.toContain("Tühi");
    });

    it("closes when a link is followed, not when a submenu row is pressed", () => {
      const service = TestBed.inject(SideNavService);
      const nav = query("nav") as HTMLElement;

      nav.addEventListener("click", (event) => event.preventDefault());
      service.isMobileOpen.set(true);

      click(query(".tedi-sidenav-item button") as HTMLElement);
      expect(service.isMobileOpen()).toBe(true);

      click(query(".tedi-sidenav-dropdown-wrapper a") as HTMLElement);
      expect(service.isMobileOpen()).toBe(false);

      service.isMobileOpen.set(true);
      click(query("a.tedi-sidenav-item__title") as HTMLElement);
      expect(service.isMobileOpen()).toBe(false);
    });

    it("renders the overlay unless turned off", () => {
      expect(query("tedi-sidenav-overlay")).not.toBeNull();

      host.showMobileOverlay.set(false);
      fixture.detectChanges();

      expect(query("tedi-sidenav-overlay")).toBeNull();
    });

    it("returns to the bar above the breakpoint", () => {
      isMobile.set(false);
      fixture.detectChanges();

      expect(query(".tedi-sidenav")).toBeNull();
      expect(links().length).toBe(5);
      expect(links()[0].textContent).toContain("Avaleht");
    });
  });

  it("shares its mobile breakpoint with the sidenav toggle", () => {
    expect(TestBed.inject(SideNavService).desktopBreakpoint()).toBe("md");
  });
});

describe("TopNavComponent on the server", () => {
  it("opens a submenu without listening to the document", () => {
    const add = jest.spyOn(document, "addEventListener");

    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        provideRouter([{ path: "**", children: [] }]),
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        {
          provide: BreakpointService,
          useValue: { isBelowBreakpoint: () => signal(false) },
        },
        { provide: PLATFORM_ID, useValue: "server" },
      ],
    });

    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.familySelected.set(true);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector(".tedi-top-nav__submenu")).not.toBeNull();
    expect(add).not.toHaveBeenCalledWith("mousedown", expect.any(Function));
    expect(add).not.toHaveBeenCalledWith("keydown", expect.any(Function));

    add.mockRestore();
  });
});

@Component({
  standalone: true,
  imports: [
    TopNavComponent,
    TopNavItemComponent,
    TopNavGroupComponent,
    TopNavSubitemComponent,
  ],
  template: `
    <tedi-top-nav ariaLabel="Peamenüü">
      <tedi-top-nav-item (clicked)="clicks.push('item')">
        Logi välja
      </tedi-top-nav-item>
      <tedi-top-nav-item
        iconRight="arrow_outward"
        (clicked)="clicks.push('parent')"
      >
        Perekond
        <tedi-top-nav-group>
          <tedi-top-nav-subitem (clicked)="clicks.push('subitem')">
            Abiellumine
          </tedi-top-nav-subitem>
        </tedi-top-nav-group>
      </tedi-top-nav-item>
    </tedi-top-nav>
  `,
})
class ActionHostComponent {
  clicks: string[] = [];
}

describe("TopNavComponent items without a link", () => {
  let fixture: ComponentFixture<ActionHostComponent>;
  let element: HTMLElement;
  let isMobile: ReturnType<typeof signal<boolean>>;

  beforeEach(() => {
    isMobile = signal(false);

    TestBed.configureTestingModule({
      imports: [ActionHostComponent],
      providers: [
        provideRouter([{ path: "**", children: [] }]),
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        {
          provide: BreakpointService,
          useValue: { isBelowBreakpoint: () => isMobile },
        },
      ],
    });

    fixture = TestBed.createComponent(ActionHostComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("renders them as buttons that emit clicked", () => {
    const [item, parent] = Array.from(
      element.querySelectorAll<HTMLElement>(".tedi-top-nav__link"),
    );

    expect(item.tagName).toBe("BUTTON");
    expect(item.getAttribute("type")).toBe("button");
    expect(item.hasAttribute("aria-expanded")).toBe(false);

    item.click();
    parent.click();
    fixture.detectChanges();

    const subitem = element.querySelector<HTMLElement>(
      ".tedi-top-nav__subitem-link",
    );

    expect(subitem?.tagName).toBe("BUTTON");

    subitem?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.clicks).toEqual([
      "item",
      "parent",
      "subitem",
    ]);
    expect(element.querySelector(".tedi-top-nav__submenu")).toBeNull();
  });

  it("emits clicked from the mobile menu", () => {
    isMobile.set(true);
    fixture.detectChanges();

    const rows = Array.from(
      element.querySelectorAll<HTMLElement>(
        ".tedi-sidenav-list > .tedi-sidenav-item",
      ),
    );

    rows[0].querySelector<HTMLElement>(".tedi-top-nav__mobile-label")?.click();
    expect(fixture.componentInstance.clicks).toEqual(["item"]);

    expect(rows[1].querySelector(".tedi-top-nav__mobile-icon")).toBeNull();

    rows[1].querySelector<HTMLElement>(".tedi-sidenav-dropdown-item")?.click();
    expect(fixture.componentInstance.clicks).toEqual(["item", "subitem"]);

    const action = rows[1].querySelector<HTMLElement>(
      ".tedi-sidenav-dropdown-item .tedi-top-nav__mobile-action",
    );

    expect(action?.tagName).toBe("BUTTON");
    action?.click();
    expect(fixture.componentInstance.clicks).toEqual([
      "item",
      "subitem",
      "subitem",
    ]);
  });
});
