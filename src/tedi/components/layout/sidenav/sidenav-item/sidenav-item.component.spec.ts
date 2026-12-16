import { ComponentFixture, TestBed } from "@angular/core/testing";
import { computed, signal } from "@angular/core";
import { By } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { SideNavItemComponent } from "./sidenav-item.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TooltipComponent } from "../../../overlay/tooltip/tooltip.component";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../../tokens/translation.token";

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

describe("SideNavItemComponent", () => {
  afterEach(() => {
    mockCallbackHolder.callback = null;
  });
  let fixture: ComponentFixture<SideNavItemComponent>;
  let itemElement: HTMLElement;
  const dropdownRef = signal<unknown>(undefined);
  const setDropdown = (dropdown: unknown) => {
    if (dropdown && !("showTitle" in (dropdown as object))) {
      Object.assign(dropdown as object, { showTitle: () => true });
    }
    dropdownRef.set(dropdown);
  };
  let sidenavService: {
    items: ReturnType<typeof signal>;
    isCollapsed: ReturnType<typeof signal>;
    isMobile: ReturnType<typeof signal>;
    isMobileItemOpen: ReturnType<typeof signal>;
    showMobileHeadingIcon: ReturnType<typeof signal>;
    tooltipDelay: ReturnType<typeof signal>;
    showSecondaryOverlay: ReturnType<typeof signal>;
    isMobileOpen: ReturnType<typeof signal>;
    tooltipEnabled: ReturnType<typeof signal>;
    secondaryPosition: ReturnType<typeof signal>;
    registerItem: jest.Mock;
    unregisterItem: jest.Mock;
    handleGoToMainMenu: jest.Mock;
    closeSecondary: jest.Mock;
    handleCollapse: jest.Mock;
    keepsSecondaryOpenOnClick: jest.Mock;
  };

  beforeEach(() => {
    sidenavService = {
      items: signal([]),
      isCollapsed: signal(false),
      isMobile: signal(false),
      isMobileItemOpen: signal(false),
      showMobileHeadingIcon: signal(false),
      tooltipDelay: signal(300),
      showSecondaryOverlay: signal(true),
      isMobileOpen: signal(false),
      tooltipEnabled: signal(false),
      secondaryPosition: signal<{ top: number; left: number } | null>(null),
      registerItem: jest.fn(),
      unregisterItem: jest.fn(),
      handleGoToMainMenu: jest.fn(),
      closeSecondary: jest.fn(),
      keepsSecondaryOpenOnClick: jest.fn(() => false),
      handleCollapse: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [SideNavItemComponent],
      providers: [
        provideRouter([]),
        { provide: SideNavService, useValue: sidenavService },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    fixture = TestBed.createComponent(SideNavItemComponent);
    dropdownRef.set(undefined);
    (
      fixture.componentInstance as unknown as { dropdownRef: unknown }
    ).dropdownRef = dropdownRef;
    fixture.detectChanges();
    itemElement = fixture.nativeElement;
  });

  it("should register on init and unregister on destroy", () => {
    expect(sidenavService.registerItem).toHaveBeenCalledWith(
      fixture.componentInstance,
    );
    fixture.destroy();
    expect(sidenavService.unregisterItem).toHaveBeenCalledWith(
      fixture.componentInstance,
    );
  });

  it("should always have base class on li element", () => {
    expect(itemElement.classList.contains("tedi-sidenav-item")).toBe(true);
  });

  it("should read textContent in ngAfterViewInit", () => {
    const textSpan = itemElement.querySelector(".tedi-sidenav-item__text");
    if (textSpan) {
      textSpan.textContent = "Item Text";
    }
    fixture.componentInstance.ngAfterViewInit();
    expect(fixture.componentInstance.textContent()).toBe("Item Text");
  });

  it("should add selected class when selected input is true", () => {
    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();
    itemElement = fixture.nativeElement;
    expect(itemElement.classList.contains("tedi-sidenav-item--selected")).toBe(
      true,
    );
  });

  it("prefers `route` over `href` when both are set", () => {
    fixture.componentRef.setInput("href", "/plain");
    fixture.componentRef.setInput("route", "/routed");
    fixture.detectChanges();

    expect(
      itemElement
        .querySelector("a.tedi-sidenav-item__title")
        ?.getAttribute("href"),
    ).toBe("/routed");
  });

  describe("target and rel", () => {
    const link = () =>
      itemElement.querySelector(
        "a.tedi-sidenav-item__title",
      ) as HTMLAnchorElement;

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
    const link = () => itemElement.querySelector("a.tedi-sidenav-item__title");
    expect(link()?.hasAttribute("aria-current")).toBe(false);

    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();
    expect(link()?.getAttribute("aria-current")).toBe("page");
  });

  it("should add hidden class when mobile item open and no dropdown open", () => {
    sidenavService.isMobileItemOpen.set(true);
    fixture.detectChanges();
    itemElement = fixture.nativeElement;
    expect(itemElement.classList.contains("tedi-sidenav-item--hidden")).toBe(
      true,
    );
  });

  it("lets a computed follow a dropdown that resolves after its first read", () => {
    const isOpen = computed(() => !!fixture.componentInstance.dropdown?.open());

    expect(isOpen()).toBe(false);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown({ open: signal(true) } as any);

    expect(isOpen()).toBe(true);
  });

  it("shows the item's icon in the heading of its drilled-in mobile view only when the nav asks for it", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown({ open: signal(true) } as any);
    fixture.componentRef.setInput("icon", "account_circle");
    sidenavService.isMobile.set(true);
    sidenavService.isMobileItemOpen.set(true);
    fixture.detectChanges();

    const headingIcon = () =>
      fixture.nativeElement.querySelector(
        ".tedi-sidenav-group-title__text > .tedi-sidenav-group-title__icon",
      );
    expect(headingIcon()).toBeNull();

    sidenavService.showMobileHeadingIcon.set(true);
    fixture.detectChanges();
    expect(headingIcon()?.textContent?.trim()).toBe("account_circle");
  });

  it("leads the drilled-in mobile view of a link item with its icon only when the nav asks for it", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown({ open: signal(true) } as any);
    fixture.componentRef.setInput("icon", "account_circle");
    fixture.componentRef.setInput("href", "#");
    sidenavService.isMobile.set(true);
    sidenavService.isMobileItemOpen.set(true);
    fixture.detectChanges();

    const linkIcon = () =>
      fixture.nativeElement.querySelector(
        "a.tedi-sidenav-item__link > .tedi-sidenav-item__icon",
      );
    expect(linkIcon()).toBeNull();

    sidenavService.showMobileHeadingIcon.set(true);
    fixture.detectChanges();
    expect(linkIcon()?.textContent?.trim()).toBe("account_circle");
  });

  it("should not add hidden class when dropdown open", () => {
    const dropdownStub = { open: signal(true) };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    sidenavService.isMobileItemOpen.set(true);
    fixture.detectChanges();
    itemElement = fixture.nativeElement;
    expect(itemElement.classList.contains("tedi-sidenav-item--hidden")).toBe(
      false,
    );
  });

  it("submenu toggle keeps a stable name and exposes state via aria-expanded", () => {
    const openSignal = signal(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown({ open: openSignal } as any);
    fixture.componentRef.setInput("href", "#");
    fixture.componentInstance.textContent.set("Ravimid");
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      ".tedi-sidenav-item__caret-button",
    ) as HTMLButtonElement;
    expect(button.querySelector(".sr-only")?.textContent?.trim()).toBe(
      "Ravimid alammenüü",
    );
    expect(button.getAttribute("aria-expanded")).toBe("false");

    openSignal.set(true);
    fixture.detectChanges();
    expect(button.querySelector(".sr-only")?.textContent?.trim()).toBe(
      "Ravimid alammenüü",
    );
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });

  it("toggleDropdown should flip dropdown.open signal", () => {
    const openSignal = signal(false);
    const dropdownStub = { open: openSignal, element: jest.fn() };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.detectChanges();
    expect(openSignal()).toBe(false);

    fixture.componentInstance.toggleDropdown();
    expect(openSignal()).toBe(true);

    fixture.componentInstance.toggleDropdown();
    expect(openSignal()).toBe(false);
  });

  it("click outside should close dropdown when collapsed", () => {
    const childEl = document.createElement("div");
    const dropdownStub = {
      open: signal(true),
      element: () => childEl,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentInstance.ngAfterViewInit();

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    document.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(dropdownStub.open()).toBe(false);
  });

  it("closes a dropdown that was added or swapped after the view was ready", () => {
    const stub = () => ({
      open: signal(true),
      element: () => document.createElement("div"),
    });
    const first = stub();
    const second = stub();

    sidenavService.isCollapsed.set(true);
    setDropdown(first);
    fixture.detectChanges();

    document.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(first.open()).toBe(false);

    first.open.set(true);
    setDropdown(second);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(second.open()).toBe(false);
    expect(first.open()).toBe(true);
  });

  it("click on the page should leave the dropdown open when the nav has no secondary overlay", () => {
    const dropdownStub = {
      open: signal(true),
      element: () => document.createElement("div"),
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentInstance.ngAfterViewInit();
    sidenavService.keepsSecondaryOpenOnClick.mockReturnValue(true);
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    document.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(dropdownStub.open()).toBe(true);
  });

  it("Escape key should close dropdown and focus trigger when collapsed", async () => {
    const dropdownStub = {
      open: signal(true),
      element: () => document.createElement("div"),
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentInstance.ngAfterViewInit();

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

    expect(dropdownStub.open()).toBe(false);
  });

  it("gives the collapsed item's tooltip the nav's delay", () => {
    sidenavService.tooltipDelay.set(100);
    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    const tooltip = fixture.debugElement.query(By.directive(TooltipComponent))
      .componentInstance as TooltipComponent;

    expect(tooltip.delay()).toBe(100);
  });

  it("keeps the collapsed item's tooltip shut after its panel closes", () => {
    const open = signal(false);
    setDropdown({ open, element: () => document.createElement("div") });
    sidenavService.isCollapsed.set(true);
    sidenavService.tooltipEnabled.set(true);
    fixture.detectChanges();

    const tooltip = fixture.debugElement.query(By.directive(TooltipComponent))
      .componentInstance as TooltipComponent;

    expect(tooltip.openWith()).toBe("hover");

    tooltip.showTooltip();
    fixture.componentInstance.toggleDropdown();
    sidenavService.tooltipEnabled.set(false);
    fixture.detectChanges();

    open.set(false);
    sidenavService.tooltipEnabled.set(true);
    fixture.detectChanges();

    expect(tooltip.isOpen()).toBe(false);
  });

  it("toggleDropdown should do nothing when no dropdown", () => {
    setDropdown(undefined);
    expect(() => fixture.componentInstance.toggleDropdown()).not.toThrow();
  });

  it("toggleDropdown should focus first dropdown item when opening in collapsed mode", () => {
    const openSignal = signal(false);
    const mockDropdownEl = document.createElement("div");
    const mockUl = document.createElement("ul");
    mockUl.className = "tedi-sidenav-dropdown";
    const mockTrigger = document.createElement("a");
    mockTrigger.className = "tedi-sidenav-dropdown-item__trigger";
    Object.defineProperty(mockTrigger, "offsetParent", {
      value: document.body,
      configurable: true,
    });
    const focusSpy = jest.spyOn(mockTrigger, "focus");
    mockUl.appendChild(mockTrigger);
    mockDropdownEl.appendChild(mockUl);
    document.body.appendChild(mockDropdownEl);

    const dropdownStub = {
      open: openSignal,
      element: () => mockDropdownEl,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    fixture.componentInstance.toggleDropdown();
    expect(openSignal()).toBe(true);

    // run afterNextRender
    if (mockCallbackHolder.callback) {
      mockCallbackHolder.callback();
    }

    expect(focusSpy).toHaveBeenCalled();
    document.body.removeChild(mockDropdownEl);
  });

  it("toggleDropdown should open a collapsed dropdown that has no element yet", () => {
    const openSignal = signal(false);
    const dropdownStub = { open: openSignal, element: () => undefined };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    fixture.componentInstance.toggleDropdown();

    expect(mockCallbackHolder.callback).not.toBeNull();
    expect(() => mockCallbackHolder.callback?.()).not.toThrow();
    expect(openSignal()).toBe(true);
  });

  it("toggleDropdown should focus trigger when closing in collapsed mode", () => {
    const openSignal = signal(true);
    const mockDropdownEl = document.createElement("div");

    const dropdownStub = {
      open: openSignal,
      element: () => mockDropdownEl,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    const actualTriggerBtn = fixture.nativeElement.querySelector(
      ".tedi-sidenav-item__title",
    ) as HTMLElement;
    const focusSpy = jest.spyOn(actualTriggerBtn, "focus");

    fixture.componentInstance.toggleDropdown();
    expect(openSignal()).toBe(false);

    if (mockCallbackHolder.callback) {
      mockCallbackHolder.callback();
    }

    expect(focusSpy).toHaveBeenCalled();
  });

  it("toggleDropdown should trigger focus management when mobile", () => {
    const openSignal = signal(false);
    const mockDropdownEl = document.createElement("div");

    const dropdownStub = {
      open: openSignal,
      element: () => mockDropdownEl,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);

    sidenavService.isMobile.set(true);
    fixture.detectChanges();

    fixture.componentInstance.toggleDropdown();

    expect(openSignal()).toBe(true);
    expect(mockCallbackHolder.callback).not.toBeNull();
  });

  it("should open the dropdown on content init when defaultOpen is true", () => {
    const openSignal = signal(false);
    const dropdownStub = { open: openSignal, element: jest.fn() };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentRef.setInput("defaultOpen", true);

    fixture.componentInstance.ngAfterContentInit();

    expect(openSignal()).toBe(true);
  });

  describe("opening for the selected page", () => {
    const withDropdown = () => {
      const open = signal(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setDropdown({ open, element: jest.fn() } as any);
      return open;
    };

    it("starts open when the item itself is selected", () => {
      const open = withDropdown();
      fixture.componentRef.setInput("selected", true);

      fixture.componentInstance.ngAfterContentInit();

      expect(open()).toBe(true);
    });

    it("starts open when one of its dropdown items is selected", () => {
      const open = withDropdown();
      fixture.componentInstance.registerDropdownItem({ selected: () => true });

      fixture.componentInstance.ngAfterContentInit();

      expect(open()).toBe(true);
    });

    it("stays closed when defaultOpen is explicitly false", () => {
      const open = withDropdown();
      fixture.componentRef.setInput("defaultOpen", false);
      fixture.componentInstance.registerDropdownItem({ selected: () => true });

      fixture.componentInstance.ngAfterContentInit();

      expect(open()).toBe(false);
    });

    it("opens when a dropdown item becomes selected later", () => {
      const open = withDropdown();
      const selected = signal(false);
      fixture.componentInstance.registerDropdownItem({ selected });
      fixture.componentInstance.ngAfterContentInit();
      fixture.detectChanges();
      expect(open()).toBe(false);

      selected.set(true);
      fixture.detectChanges();

      expect(open()).toBe(true);
    });

    it("opens a dropdown that renders after the item", () => {
      fixture.componentRef.setInput("selected", true);
      fixture.detectChanges();

      const open = withDropdown();
      fixture.detectChanges();

      expect(open()).toBe(true);
    });

    it("opens a later dropdown when defaultOpen is true", () => {
      fixture.componentRef.setInput("defaultOpen", true);
      fixture.detectChanges();

      const open = withDropdown();
      fixture.detectChanges();

      expect(open()).toBe(true);
    });

    it("forgets a dropdown item that is removed", () => {
      const open = withDropdown();
      const item = { selected: () => true };
      fixture.componentInstance.registerDropdownItem(item);
      fixture.componentInstance.unregisterDropdownItem(item);

      fixture.componentInstance.ngAfterContentInit();

      expect(open()).toBe(false);
    });
  });

  it("ignores defaultOpen on mobile", () => {
    const openSignal = signal(false);
    const dropdownStub = { open: openSignal, element: jest.fn() };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentRef.setInput("defaultOpen", true);
    sidenavService.isMobile.set(true);

    fixture.componentInstance.ngAfterContentInit();

    expect(openSignal()).toBe(false);
  });

  it("follows later changes of the projected text", async () => {
    const textSpan = itemElement.querySelector(
      ".tedi-sidenav-item__text",
    ) as HTMLElement;

    textSpan.textContent = "Updated text";
    await Promise.resolve();

    expect(fixture.componentInstance.textContent()).toBe("Updated text");
  });

  it("puts the collapsed label before the full text, so the name starts with what is visible", () => {
    fixture.componentRef.setInput("collapsedLabel", "Short");
    fixture.detectChanges();

    const label = itemElement.querySelector(
      ".tedi-sidenav-item__collapsed-label",
    );

    expect(label?.hasAttribute("aria-hidden")).toBe(false);
    expect(label?.nextElementSibling?.classList).toContain(
      "tedi-sidenav-item__text",
    );
  });

  it("leaves the collapsed label out of the name when the full text already says it", () => {
    fixture.componentInstance.textContent.set("Minu töölaud");
    fixture.componentRef.setInput("collapsedLabel", "Töölaud");
    fixture.detectChanges();

    expect(
      itemElement
        .querySelector(".tedi-sidenav-item__collapsed-label")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("keeps the collapsed label in the name when the full text has it only inside a word", () => {
    fixture.componentInstance.textContent.set("Tervisetõendid");
    fixture.componentRef.setInput("collapsedLabel", "Tõendid");
    fixture.detectChanges();

    expect(
      itemElement
        .querySelector(".tedi-sidenav-item__collapsed-label")
        ?.hasAttribute("aria-hidden"),
    ).toBe(false);
  });

  it("should not open the dropdown on content init when defaultOpen is false", () => {
    const openSignal = signal(false);
    const dropdownStub = { open: openSignal, element: jest.fn() };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);

    fixture.componentInstance.ngAfterContentInit();

    expect(openSignal()).toBe(false);
  });

  it("Escape key handler should focus trigger after closing", () => {
    jest.useFakeTimers();

    const openSignal = signal(true);
    const mockDropdownEl = document.createElement("div");

    const dropdownStub = {
      open: openSignal,
      element: () => mockDropdownEl,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setDropdown(dropdownStub as any);
    fixture.componentInstance.ngAfterViewInit();

    sidenavService.isCollapsed.set(true);
    fixture.detectChanges();

    const actualTriggerBtn = fixture.nativeElement.querySelector(
      ".tedi-sidenav-item__title",
    ) as HTMLElement;
    const focusSpy = jest.spyOn(actualTriggerBtn, "focus");

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

    expect(openSignal()).toBe(false);

    jest.runAllTimers();

    expect(focusSpy).toHaveBeenCalled();

    jest.useRealTimers();
  });

  describe("collapsed secondary sidenav", () => {
    let openSignal: ReturnType<typeof signal<boolean>>;
    const wrapper = () =>
      itemElement.querySelector(
        ".tedi-sidenav-dropdown-wrapper",
      ) as HTMLElement;

    beforeEach(() => {
      openSignal = signal(false);
      setDropdown({
        open: openSignal,
        element: () => null,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);
      fixture.componentInstance.textContent.set("Minu tervise ajalugu");
      sidenavService.isCollapsed.set(true);
      sidenavService.secondaryPosition.set({ top: 84, left: 96 });
      fixture.detectChanges();
    });

    it("renders the dropdown wrapper as a closed secondary sidenav titled with the item text", () => {
      expect(wrapper().classList).toContain(
        "tedi-sidenav-dropdown-wrapper--secondary",
      );
      expect(wrapper().classList).not.toContain(
        "tedi-sidenav-dropdown-wrapper--open",
      );
      expect(
        wrapper().querySelector(".tedi-sidenav-item__panel-title")?.textContent,
      ).toContain("Minu tervise ajalugu");
    });

    it("opens beside the nav and marks the item selected", () => {
      openSignal.set(true);
      fixture.detectChanges();

      expect(wrapper().classList).toContain(
        "tedi-sidenav-dropdown-wrapper--open",
      );
      expect(wrapper().style.top).toBe("84px");
      expect(wrapper().style.left).toBe("96px");
      expect(itemElement.classList).toContain("tedi-sidenav-item--selected");
    });

    it("closes from the closing button", () => {
      openSignal.set(true);
      fixture.detectChanges();

      (wrapper().querySelector(".tedi-closing-button") as HTMLElement).click();

      expect(openSignal()).toBe(false);
    });

    it("keeps the title when the item is itself a link", () => {
      fixture.componentRef.setInput("href", "/history");
      fixture.detectChanges();

      expect(
        wrapper().querySelector(".tedi-sidenav-item__panel-title")?.textContent,
      ).toContain("Minu tervise ajalugu");
    });

    it("closes when a link in the open panel is followed", () => {
      const link = document.createElement("a");
      const text = document.createElement("span");
      wrapper().append(link, text);

      link.click();
      expect(sidenavService.closeSecondary).not.toHaveBeenCalled();

      openSignal.set(true);
      fixture.detectChanges();

      text.click();
      expect(sidenavService.closeSecondary).not.toHaveBeenCalled();

      link.click();
      expect(sidenavService.closeSecondary).toHaveBeenCalledTimes(1);
    });

    it("is a named group only when the item has subitems", () => {
      expect(wrapper().getAttribute("role")).toBe("group");
      expect(wrapper().id).not.toBe("");

      setDropdown(undefined);
      fixture.detectChanges();

      expect(wrapper().hasAttribute("role")).toBe(false);
      expect(wrapper().hasAttribute("id")).toBe(false);
      expect(wrapper().hasAttribute("aria-label")).toBe(false);
      expect(wrapper().hasAttribute("aria-labelledby")).toBe(false);
    });

    it("names the panel by its title", () => {
      const title = wrapper().querySelector(
        ".tedi-sidenav-item__panel-title",
      ) as HTMLElement;

      expect(wrapper().getAttribute("aria-labelledby")).toBe(title.id);
      expect(wrapper().hasAttribute("aria-label")).toBe(false);
    });

    it("hides the title when the dropdown's showTitle is false, still naming the panel by it", () => {
      fixture.componentRef.setInput("href", "/history");
      setDropdown({
        open: openSignal,
        element: () => null,
        showTitle: () => false,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);
      fixture.detectChanges();

      const title = wrapper().querySelector(
        ".tedi-sidenav-item__panel-title",
      ) as HTMLElement;

      expect(title.hidden).toBe(true);
      expect(wrapper().getAttribute("aria-labelledby")).toBe(title.id);
      expect(wrapper().querySelector(".tedi-closing-button")).not.toBeNull();
    });

    it("is a plain inline wrapper on the expanded nav", () => {
      sidenavService.isCollapsed.set(false);
      fixture.detectChanges();

      expect(wrapper().classList).not.toContain(
        "tedi-sidenav-dropdown-wrapper--secondary",
      );
      expect(
        wrapper().querySelector(".tedi-sidenav-item__panel-header"),
      ).toBeNull();
    });

    it("ignores defaultOpen so the secondary sidenav never opens on load", () => {
      fixture.componentRef.setInput("defaultOpen", true);

      fixture.componentInstance.ngAfterContentInit();

      expect(openSignal()).toBe(false);
    });
  });

  it("openSelectedSection reopens the dropdown of a selected item", () => {
    const open = signal(false);
    setDropdown({ open, element: jest.fn() });
    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();
    open.set(false);

    fixture.componentInstance.openSelectedSection();

    expect(open()).toBe(true);
  });

  it("openSelectedSection leaves a section with defaultOpen false closed", () => {
    const open = signal(false);
    setDropdown({ open, element: jest.fn() });
    fixture.componentRef.setInput("selected", true);
    fixture.componentRef.setInput("defaultOpen", false);
    fixture.detectChanges();

    fixture.componentInstance.openSelectedSection();

    expect(open()).toBe(false);
  });

  it("openSelectedLevel opens the level that holds the current page, and the levels below it", () => {
    const open = signal(false);
    const openSelectedLevel = jest.fn();
    setDropdown({ open, element: jest.fn() });
    fixture.componentInstance.registerDropdownItem({
      selected: () => true,
      openSelectedLevel,
    });

    fixture.componentInstance.openSelectedLevel();

    expect(open()).toBe(true);
    expect(openSelectedLevel).toHaveBeenCalledTimes(1);
  });

  it("openSelectedLevel leaves a level without the current page closed", () => {
    const open = signal(false);
    setDropdown({ open, element: jest.fn() });
    fixture.componentRef.setInput("selected", true);
    fixture.componentInstance.registerDropdownItem({ selected: () => false });
    fixture.detectChanges();
    open.set(false);

    fixture.componentInstance.openSelectedLevel();

    expect(open()).toBe(false);
  });
});
