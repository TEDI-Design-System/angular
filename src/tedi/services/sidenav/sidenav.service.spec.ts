import { TestBed } from "@angular/core/testing";
import { signal } from "@angular/core";
import { SideNavService } from "./sidenav.service";
import { BreakpointService } from "../breakpoint/breakpoint.service";
import { SideNavItemComponent } from "../../components/layout/sidenav/sidenav-item/sidenav-item.component";

describe("SideNavService", () => {
  let service: SideNavService;
  let isBelowBreakpointSignal: ReturnType<typeof signal<boolean>>;

  beforeEach(() => {
    isBelowBreakpointSignal = signal(false);

    const breakpointServiceMock = {
      isBelowBreakpoint: jest.fn().mockReturnValue(isBelowBreakpointSignal),
    };

    TestBed.configureTestingModule({
      providers: [
        SideNavService,
        { provide: BreakpointService, useValue: breakpointServiceMock },
      ],
    });

    service = TestBed.inject(SideNavService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  describe("registerItem", () => {
    it("should add item to items array", () => {
      const item = {} as SideNavItemComponent;
      expect(service.items().length).toBe(0);

      service.registerItem(item);

      expect(service.items().length).toBe(1);
      expect(service.items()[0]).toBe(item);
    });
  });

  describe("unregisterItem", () => {
    it("should remove item from items array", () => {
      const item1 = { id: 1 } as unknown as SideNavItemComponent;
      const item2 = { id: 2 } as unknown as SideNavItemComponent;

      service.registerItem(item1);
      service.registerItem(item2);
      expect(service.items().length).toBe(2);

      service.unregisterItem(item1);

      expect(service.items().length).toBe(1);
      expect(service.items()[0]).toBe(item2);
    });
  });

  describe("handleGoToMainMenu", () => {
    it("should close all open dropdowns", () => {
      const openSignal1 = signal(true);
      const openSignal2 = signal(true);
      const item1 = {
        dropdown: { open: openSignal1 },
      } as unknown as SideNavItemComponent;
      const item2 = {
        dropdown: { open: openSignal2 },
      } as unknown as SideNavItemComponent;

      service.registerItem(item1);
      service.registerItem(item2);

      service.handleGoToMainMenu();

      expect(openSignal1()).toBe(false);
      expect(openSignal2()).toBe(false);
    });

    it("should handle items without dropdowns", () => {
      const item = { dropdown: undefined } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(() => service.handleGoToMainMenu()).not.toThrow();
    });
  });

  describe("closeMobileDrawer", () => {
    it("should close the drawer and focus the toggle", () => {
      const toggle = document.createElement("button");
      document.body.appendChild(toggle);
      service.registerToggle(toggle);
      const open = signal(true);
      service.registerItem({
        dropdown: { open },
      } as unknown as SideNavItemComponent);
      service.isMobileOpen.set(true);

      service.closeMobileDrawer();

      expect(service.isMobileOpen()).toBe(false);
      expect(document.activeElement).toBe(toggle);
      toggle.remove();
    });

    it("should not throw without a registered toggle", () => {
      service.isMobileOpen.set(true);

      expect(() => service.closeMobileDrawer()).not.toThrow();
      expect(service.isMobileOpen()).toBe(false);
    });
  });

  describe("handleCollapse", () => {
    it("should toggle isCollapsed state", () => {
      expect(service.isCollapsed()).toBe(false);

      service.handleCollapse();
      expect(service.isCollapsed()).toBe(true);

      service.handleCollapse();
      expect(service.isCollapsed()).toBe(false);
    });
  });

  it("opens the mobile drawer on the level of the current page, or on the main menu", () => {
    const open = signal(true);
    const openSelectedLevel = jest.fn();
    service.registerItem({
      dropdown: { open },
      openSelectedLevel,
    } as unknown as SideNavItemComponent);
    isBelowBreakpointSignal.set(true);
    TestBed.tick();

    service.isMobileOpen.set(true);
    TestBed.tick();

    expect(open()).toBe(false);
    expect(openSelectedLevel).toHaveBeenCalledTimes(1);

    open.set(true);
    service.isMobileOpen.set(false);
    TestBed.tick();
    expect(open()).toBe(false);
    expect(openSelectedLevel).toHaveBeenCalledTimes(1);
  });

  it("reopens the current page's section when the nav goes from mobile to desktop", () => {
    const openSelectedSection = jest.fn();
    service.registerItem({
      openSelectedSection,
    } as unknown as SideNavItemComponent);

    isBelowBreakpointSignal.set(true);
    TestBed.tick();
    expect(openSelectedSection).not.toHaveBeenCalled();

    isBelowBreakpointSignal.set(false);
    TestBed.tick();
    expect(openSelectedSection).toHaveBeenCalledTimes(1);
  });

  describe("isMobileItemOpen", () => {
    it("should return false when not mobile", () => {
      isBelowBreakpointSignal.set(false);
      const openSignal = signal(true);
      const item = {
        dropdown: { open: openSignal },
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.isMobileItemOpen()).toBe(false);
    });

    it("should return false when mobile but no dropdown open", () => {
      isBelowBreakpointSignal.set(true);
      const openSignal = signal(false);
      const item = {
        dropdown: { open: openSignal },
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.isMobileItemOpen()).toBe(false);
    });

    it("should return true when mobile and dropdown is open", () => {
      isBelowBreakpointSignal.set(true);
      const openSignal = signal(true);
      const item = {
        dropdown: { open: openSignal },
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.isMobileItemOpen()).toBe(true);
    });
  });

  describe("group drill (3rd-level mobile)", () => {
    const makeGroup = () =>
      ({ open: signal(false) }) as unknown as Parameters<
        SideNavService["setOpenDropdownItem"]
      >[0];

    it("isMobileDropdownItemOpen is false until a group is opened", () => {
      isBelowBreakpointSignal.set(true);
      expect(service.isMobileDropdownItemOpen()).toBe(false);

      service.setOpenDropdownItem(makeGroup());
      expect(service.isMobileDropdownItemOpen()).toBe(true);
    });

    it("isMobileDropdownItemOpen is false on desktop even with an open group", () => {
      isBelowBreakpointSignal.set(false);
      service.setOpenDropdownItem(makeGroup());
      expect(service.isMobileDropdownItemOpen()).toBe(false);
    });

    it("setOpenDropdownItem closes a previously open group (one panel deep)", () => {
      const first = makeGroup();
      const second = makeGroup();
      first.open.set(true);

      service.setOpenDropdownItem(first);
      service.setOpenDropdownItem(second);

      expect(first.open()).toBe(false);
      expect(service.openDropdownItem()).toBe(second);
    });

    it("closeOpenDropdownItem closes the group and clears the pointer", () => {
      isBelowBreakpointSignal.set(true);
      const group = makeGroup();
      group.open.set(true);
      service.setOpenDropdownItem(group);

      service.closeOpenDropdownItem();

      expect(group.open()).toBe(false);
      expect(service.openDropdownItem()).toBeNull();
      expect(service.isMobileDropdownItemOpen()).toBe(false);
    });

    it("handleGoToMainMenu also closes any open group", () => {
      const group = makeGroup();
      group.open.set(true);
      service.setOpenDropdownItem(group);

      service.handleGoToMainMenu();

      expect(group.open()).toBe(false);
      expect(service.openDropdownItem()).toBeNull();
    });

    it("isDesktopDropdownItemOpen is true only on desktop with an open group", () => {
      expect(service.isDesktopDropdownItemOpen()).toBe(false);

      service.setOpenDropdownItem(makeGroup());
      expect(service.isDesktopDropdownItemOpen()).toBe(true);

      isBelowBreakpointSignal.set(true);
      expect(service.isDesktopDropdownItemOpen()).toBe(false);
    });

    it("isDesktopDropdownItemOpen is false on the collapsed nav", () => {
      service.isCollapsed.set(true);
      service.setOpenDropdownItem(makeGroup());

      expect(service.isDesktopDropdownItemOpen()).toBe(false);
    });

    it("closeOpenDropdownItem closes the group and clears the pointer", () => {
      const group = makeGroup();
      group.open.set(true);
      service.setOpenDropdownItem(group);

      service.closeOpenDropdownItem();

      expect(group.open()).toBe(false);
      expect(service.openDropdownItem()).toBeNull();
    });

    it("openItemText reflects the open item that owns the drilled menu", () => {
      const item = {
        dropdown: { open: signal(true) },
        textContent: signal("Parent 1"),
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.openItemText()).toBe("Parent 1");
    });

    it("openItemText names the item that owns the drilled menu when several are open", () => {
      const first = {
        dropdown: { open: signal(true) },
        textContent: signal("Parent 1"),
      } as unknown as SideNavItemComponent;
      const second = {
        dropdown: { open: signal(true) },
        textContent: signal("Parent 2"),
      } as unknown as SideNavItemComponent;
      service.registerItem(first);
      service.registerItem(second);

      service.setOpenDropdownItem({
        open: signal(true),
        item: second,
      } as unknown as Parameters<SideNavService["setOpenDropdownItem"]>[0]);

      expect(service.openItemText()).toBe("Parent 2");
    });
  });

  describe("tooltipEnabled", () => {
    it("should return false when not collapsed", () => {
      service.isCollapsed.set(false);
      expect(service.tooltipEnabled()).toBe(false);
    });

    it("should return true when collapsed and no dropdown open", () => {
      service.isCollapsed.set(true);
      const openSignal = signal(false);
      const item = {
        dropdown: { open: openSignal },
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.tooltipEnabled()).toBe(true);
    });

    it("should return false when collapsed but dropdown is open", () => {
      service.isCollapsed.set(true);
      const openSignal = signal(true);
      const item = {
        dropdown: { open: openSignal },
      } as unknown as SideNavItemComponent;
      service.registerItem(item);

      expect(service.tooltipEnabled()).toBe(false);
    });
  });

  describe("effect: reset collapsed on mobile", () => {
    it("should reset isCollapsed to false when switching to mobile while collapsed", () => {
      service.isCollapsed.set(true);
      expect(service.isCollapsed()).toBe(true);

      isBelowBreakpointSignal.set(true);
      TestBed.tick();

      expect(service.isCollapsed()).toBe(false);
    });
  });

  describe("drawerTop", () => {
    let header: HTMLElement;
    let toggle: HTMLElement;

    const openDrawer = () => {
      isBelowBreakpointSignal.set(true);
      service.isMobileOpen.set(true);
      TestBed.tick();
    };

    beforeEach(() => {
      header = document.createElement("header");
      toggle = document.createElement("button");
      header.appendChild(toggle);
      document.body.appendChild(header);
    });

    afterEach(() => {
      header.remove();
    });

    it("should be null while the mobile navigation is closed", () => {
      service.registerToggle(toggle);
      isBelowBreakpointSignal.set(true);
      TestBed.tick();

      expect(service.drawerTop()).toBeNull();
    });

    it("should measure the bottom of the header holding the toggle", () => {
      jest
        .spyOn(header, "getBoundingClientRect")
        .mockReturnValue({ bottom: 56 } as DOMRect);
      service.registerToggle(toggle);

      openDrawer();

      expect(service.drawerTop()).toBe(56);
    });

    it("should fall back to the toggle when it is not inside a header", () => {
      const standaloneToggle = document.createElement("button");
      document.body.appendChild(standaloneToggle);
      jest
        .spyOn(standaloneToggle, "getBoundingClientRect")
        .mockReturnValue({ bottom: 40 } as DOMRect);
      service.registerToggle(standaloneToggle);

      openDrawer();

      expect(service.drawerTop()).toBe(40);
      standaloneToggle.remove();
    });

    it("should clamp a header scrolled above the viewport to zero", () => {
      jest
        .spyOn(header, "getBoundingClientRect")
        .mockReturnValue({ bottom: -20 } as DOMRect);
      service.registerToggle(toggle);

      openDrawer();

      expect(service.drawerTop()).toBe(0);
    });

    it("should be 0 when no toggle is registered", () => {
      openDrawer();

      expect(service.drawerTop()).toBe(0);
    });

    it("should stop measuring the toggle once it is unregistered", () => {
      jest
        .spyOn(header, "getBoundingClientRect")
        .mockReturnValue({ bottom: 56 } as DOMRect);
      service.registerToggle(toggle);
      service.unregisterToggle(toggle);

      openDrawer();

      expect(service.drawerTop()).toBe(0);
    });

    it("should re-resolve the anchor when the toggle changes while open", () => {
      jest
        .spyOn(header, "getBoundingClientRect")
        .mockReturnValue({ bottom: 56 } as DOMRect);
      service.registerToggle(toggle);
      openDrawer();
      expect(service.drawerTop()).toBe(56);

      const otherHeader = document.createElement("header");
      const otherToggle = document.createElement("button");
      otherHeader.appendChild(otherToggle);
      document.body.appendChild(otherHeader);
      jest
        .spyOn(otherHeader, "getBoundingClientRect")
        .mockReturnValue({ bottom: 120 } as DOMRect);

      service.registerToggle(otherToggle);
      TestBed.tick();

      expect(service.drawerTop()).toBe(120);
      otherHeader.remove();
    });

    it("should disconnect the observer and reset the offset when the toggle unregisters while open", () => {
      const observers: { observe: jest.Mock; disconnect: jest.Mock }[] = [];
      const originalResizeObserver = global.ResizeObserver;

      global.ResizeObserver = class {
        observe = jest.fn();
        unobserve = jest.fn();
        disconnect = jest.fn();

        constructor() {
          observers.push(this as unknown as (typeof observers)[number]);
        }
      } as unknown as typeof ResizeObserver;

      try {
        jest
          .spyOn(header, "getBoundingClientRect")
          .mockReturnValue({ bottom: 56 } as DOMRect);
        service.registerToggle(toggle);
        openDrawer();

        expect(observers).toHaveLength(1);
        expect(observers[0].observe).toHaveBeenCalledWith(header);
        expect(observers[0].disconnect).not.toHaveBeenCalled();

        service.unregisterToggle(toggle);
        TestBed.tick();

        expect(observers[0].disconnect).toHaveBeenCalled();
        expect(service.drawerTop()).toBe(0);
      } finally {
        global.ResizeObserver = originalResizeObserver;
      }
    });
  });

  describe("collapsed secondary sidenav", () => {
    const makeItem = (open = false) =>
      ({
        dropdown: { open: signal(open) },
      }) as unknown as SideNavItemComponent;

    it("isCollapsedItemOpen is true only on the collapsed desktop nav with an open dropdown", () => {
      const item = makeItem(true);
      service.registerItem(item);
      expect(service.isCollapsedItemOpen()).toBe(false);

      service.isCollapsed.set(true);
      expect(service.isCollapsedItemOpen()).toBe(true);
      expect(service.isSecondaryOpen()).toBe(true);

      item.dropdown!.open.set(false);
      expect(service.isCollapsedItemOpen()).toBe(false);
      expect(service.isSecondaryOpen()).toBe(false);
    });

    it("keeps the secondary sidenav open on a page click only without its overlay", () => {
      const nav = document.createElement("nav");
      const inNav = nav.appendChild(document.createElement("button"));
      const onPage = document.createElement("main");
      service.registerNav(nav);

      expect(service.keepsSecondaryOpenOnClick(onPage)).toBe(false);

      service.showSecondaryOverlay.set(false);

      expect(service.keepsSecondaryOpenOnClick(onPage)).toBe(true);
      expect(service.keepsSecondaryOpenOnClick(inNav)).toBe(false);
    });

    it("closeSecondary closes the collapsed item's dropdown", () => {
      const item = makeItem(true);
      service.registerItem(item);
      service.isCollapsed.set(true);

      service.closeSecondary();

      expect(item.dropdown!.open()).toBe(false);
    });

    it("closeSecondary closes the open group on the expanded nav", () => {
      const item = makeItem(true);
      const group = { open: signal(true) } as unknown as Parameters<
        SideNavService["setOpenDropdownItem"]
      >[0];
      service.registerItem(item);
      service.setOpenDropdownItem(group);

      service.closeSecondary();

      expect(group.open()).toBe(false);
      expect(item.dropdown!.open()).toBe(true);
    });

    it("handleCollapse closes open dropdowns and groups", () => {
      const item = makeItem(true);
      const group = { open: signal(true) } as unknown as Parameters<
        SideNavService["setOpenDropdownItem"]
      >[0];
      service.registerItem(item);
      service.setOpenDropdownItem(group);

      service.handleCollapse();

      expect(service.isCollapsed()).toBe(true);
      expect(item.dropdown!.open()).toBe(false);
      expect(group.open()).toBe(false);
    });

    it("handleCollapse reopens the current page's section when expanding", () => {
      const item = {
        ...makeItem(),
        openSelectedSection: jest.fn(),
      } as unknown as SideNavItemComponent;
      service.registerItem(item);
      service.isCollapsed.set(true);

      service.handleCollapse();

      expect(service.isCollapsed()).toBe(false);
      expect(item.openSelectedSection).toHaveBeenCalled();
    });
  });

  describe("keepCollapseTooltipForKeyboard", () => {
    const focusIn = (focusVisible: boolean) => {
      const target = document.createElement("button");
      jest.spyOn(target, "matches").mockReturnValue(focusVisible);
      const event = new FocusEvent("focusin", { bubbles: true });
      Object.defineProperty(event, "target", { value: target });
      jest.spyOn(event, "stopPropagation");
      service.keepCollapseTooltipForKeyboard(event);
      return event.stopPropagation;
    };

    it("stops focus that is not keyboard focus from reaching the tooltip trigger", () => {
      expect(focusIn(false)).toHaveBeenCalled();
    });

    it("lets keyboard focus through", () => {
      expect(focusIn(true)).not.toHaveBeenCalled();
    });
  });

  describe("toggleCollapse", () => {
    it("collapses and focuses the collapse toggle that is shown after the swap", () => {
      const nav = document.createElement("nav");
      const floating = document.createElement("button");
      floating.className = "tedi-sidenav__collapse";
      nav.appendChild(floating);
      document.body.appendChild(nav);
      service.registerNav(nav);

      service.toggleCollapse();
      TestBed.tick();

      expect(service.isCollapsed()).toBe(true);
      expect(document.activeElement).toBe(floating);
      nav.remove();
    });

    it("does not throw without a registered nav", () => {
      service.toggleCollapse();

      expect(() => TestBed.tick()).not.toThrow();
      expect(service.isCollapsed()).toBe(true);
    });
  });

  describe("secondaryPosition", () => {
    let nav: HTMLElement;
    const openDropdownItem = () => {
      service.setOpenDropdownItem({
        open: signal(true),
      } as unknown as Parameters<SideNavService["setOpenDropdownItem"]>[0]);
      TestBed.tick();
    };

    beforeEach(() => {
      nav = document.createElement("nav");
      document.body.appendChild(nav);
      jest
        .spyOn(document.documentElement, "clientHeight", "get")
        .mockReturnValue(800);
    });

    afterEach(() => {
      nav.remove();
      jest.restoreAllMocks();
    });

    it("should be null while no group is open", () => {
      service.registerNav(nav);
      TestBed.tick();

      expect(service.secondaryPosition()).toBeNull();
    });

    it("should start beside the registered nav and end at the viewport bottom", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 84, right: 240, bottom: 1200 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 84,
        left: 240,
        height: 716,
      });
    });

    it("should end with a nav that is shorter than the viewport", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 84, right: 240, bottom: 500 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 84,
        left: 240,
        height: 416,
      });
    });

    it("should clamp a nav scrolled above the viewport to zero", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: -50, right: 240, bottom: 700 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 0,
        left: 240,
        height: 700,
      });
    });

    it("should move left over the nav when there is no room beside it", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 0, right: 240, bottom: 800 } as DOMRect);
      jest
        .spyOn(document.documentElement, "clientWidth", "get")
        .mockReturnValue(320);
      const probeRect = jest
        .spyOn(HTMLDivElement.prototype, "getBoundingClientRect")
        .mockReturnValue({ top: 0, left: 0, width: 240 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()?.left).toBe(80);
      probeRect.mockRestore();
    });

    it("should re-measure on scroll, once per frame, and stop once the group closes", () => {
      const frames: FrameRequestCallback[] = [];
      const raf = jest
        .spyOn(window, "requestAnimationFrame")
        .mockImplementation((callback) => frames.push(callback));
      const runFrames = () => frames.splice(0).forEach((frame) => frame(0));
      const rect = jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 84, right: 240, bottom: 800 } as DOMRect);
      service.registerNav(nav);
      openDropdownItem();

      rect.mockReturnValue({ top: 20, right: 240, bottom: 736 } as DOMRect);
      rect.mockClear();
      window.dispatchEvent(new Event("scroll"));
      window.dispatchEvent(new Event("scroll"));
      runFrames();
      expect(rect).toHaveBeenCalledTimes(1);
      expect(service.secondaryPosition()).toEqual({
        top: 20,
        left: 240,
        height: 716,
      });

      service.closeOpenDropdownItem();
      TestBed.tick();
      rect.mockClear();
      window.dispatchEvent(new Event("scroll"));
      runFrames();
      raf.mockRestore();

      expect(rect).not.toHaveBeenCalled();
      expect(service.secondaryPosition()).toBeNull();
    });

    it("should offset by a transformed ancestor that contains fixed elements", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 300, right: 340, bottom: 900 } as DOMRect);
      const probeRect = jest
        .spyOn(HTMLDivElement.prototype, "getBoundingClientRect")
        .mockReturnValue({ top: 200, left: 40 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 100,
        left: 300,
        height: 500,
      });
      expect(nav.children).toHaveLength(1);
      service.closeOpenDropdownItem();
      TestBed.tick();
      expect(nav.children).toHaveLength(0);
      probeRect.mockRestore();
    });

    it("should start at the viewport top when the nav is scrolled above it inside a transformed ancestor", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: -150, right: 340, bottom: 600 } as DOMRect);
      const probeRect = jest
        .spyOn(HTMLDivElement.prototype, "getBoundingClientRect")
        .mockReturnValue({ top: -250, left: 40 } as DOMRect);
      service.registerNav(nav);

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 250,
        left: 300,
        height: 600,
      });
      probeRect.mockRestore();
    });

    it("should ignore unregistering a nav that is not the registered one", () => {
      jest
        .spyOn(nav, "getBoundingClientRect")
        .mockReturnValue({ top: 84, right: 240, bottom: 800 } as DOMRect);
      service.registerNav(nav);
      service.unregisterNav(document.createElement("nav"));

      openDropdownItem();

      expect(service.secondaryPosition()).toEqual({
        top: 84,
        left: 240,
        height: 716,
      });
    });
  });
});
