import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { OverlayContainer } from "@angular/cdk/overlay";
import { OVERLAY_HOST_CLASS } from "../floating-overlay/floating-position-strategy";
import {
  PopoverComponent,
  PopoverDelay,
  PopoverOpenWith,
  PopoverPosition,
} from "./popover.component";
import { PopoverTriggerDirective } from "./popover-trigger/popover-trigger.directive";
import { PopoverContentComponent } from "./popover-content/popover-content.component";

@Component({
  standalone: true,
  imports: [PopoverComponent, PopoverTriggerDirective, PopoverContentComponent],
  template: `
    <tedi-popover
      [position]="position"
      [preventOverflow]="preventOverflow"
      [dismissible]="dismissible"
      [hideOnScroll]="hideOnScroll"
      [withBorder]="withBorder"
      [withArrow]="withArrow"
      [lockScroll]="lockScroll"
      [offset]="offset"
      [openWith]="openWith"
      [delay]="delay"
    >
      <button tedi-popover-trigger>Open Popover</button>
      <tedi-popover-content [title]="title">
        <p>Popover content</p>
      </tedi-popover-content>
    </tedi-popover>
  `,
})
class TestHostComponent {
  position: PopoverPosition = "top";
  preventOverflow = false;
  dismissible = true;
  hideOnScroll = false;
  withBorder = false;
  withArrow = true;
  lockScroll = false;
  offset = 8;
  title = "";
  openWith: PopoverOpenWith = "click";
  delay: PopoverDelay = 0;
}

type PopoverInternals = {
  updateArrowPosition: () => void;
  isInsideOverlay: (target: Node | null) => boolean;
  keydownListener?: () => void;
};

describe("PopoverComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let hostComponent: TestHostComponent;
  let component: PopoverComponent;
  let hostEl: HTMLElement;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    hostComponent = fixture.componentInstance;
    hostEl = fixture.nativeElement;
    fixture.detectChanges();

    const popoverDebugEl = fixture.debugElement.children.find(
      (el) => el.componentInstance instanceof PopoverComponent,
    );
    component = popoverDebugEl?.componentInstance as PopoverComponent;

    const overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();
  });

  afterEach(() => {
    component.hidePopover();
  });

  it("should create component", () => {
    expect(component).toBeTruthy();
  });

  it("should have default inputs", () => {
    expect(component.position()).toBe("top");
    expect(component.preventOverflow()).toBe(false);
    expect(component.dismissible()).toBe(true);
    expect(component.hideOnScroll()).toBe(false);
    expect(component.withBorder()).toBe(false);
  });

  it("should update preventOverflow when input changes", () => {
    hostComponent.preventOverflow = true;
    fixture.detectChanges();
    expect(component.preventOverflow()).toBe(true);
  });

  it("should have isOpen default to false", () => {
    expect(component.isOpen()).toBe(false);
  });

  it("should render trigger button", () => {
    const trigger = hostEl.querySelector("[tedi-popover-trigger]");
    expect(trigger).toBeTruthy();
    expect(trigger?.textContent?.trim()).toBe("Open Popover");
  });

  it('should render trigger with aria-haspopup="dialog"', () => {
    const trigger = hostEl.querySelector("[tedi-popover-trigger]");
    expect(trigger?.getAttribute("aria-haspopup")).toBe("dialog");
  });

  it("should only set aria-controls on the trigger while the popover is open", () => {
    const trigger = hostEl.querySelector("[tedi-popover-trigger]");
    expect(trigger?.getAttribute("aria-controls")).toBeNull();

    component.showPopover();
    fixture.detectChanges();

    const containerId = component.containerId();
    expect(trigger?.getAttribute("aria-controls")).toBe(containerId);
    expect(document.querySelector(`#${containerId}`)).toBeTruthy();

    component.hidePopover();
    fixture.detectChanges();

    expect(trigger?.getAttribute("aria-controls")).toBeNull();
  });

  it("should not include the border class by default", () => {
    expect(component.panelClasses()).not.toContain("border");
  });

  it("should apply the border class when withBorder is true", () => {
    hostComponent.withBorder = true;
    fixture.detectChanges();

    expect(component.panelClasses()).toContain(
      "tedi-popover__container--border",
    );
  });

  it("should include arrow class when withArrow is true", () => {
    expect(component.panelClasses()).toContain(
      "tedi-popover__container--arrow",
    );
  });

  it("should not include arrow class when withArrow is false", () => {
    hostComponent.withArrow = false;
    fixture.detectChanges();

    expect(component.panelClasses()).not.toContain("arrow");
  });

  it("should place the popover 8px plus the arrow gap from the trigger by default", () => {
    hostComponent.position = "bottom";
    fixture.detectChanges();

    expect(component.overlayPositions()[0].offsetY).toBe(20);
  });

  it("should use the offset as the gap when there is no arrow", () => {
    hostComponent.position = "bottom-start";
    hostComponent.preventOverflow = true;
    hostComponent.withArrow = false;
    hostComponent.offset = 4;
    fixture.detectChanges();

    const offsets = component.overlayPositions().map((pos) => pos.offsetY);
    expect(offsets).toContain(4);
    expect(offsets).toContain(-4);
    expect(offsets.every((offset) => Math.abs(offset ?? 0) === 4)).toBe(true);
  });

  it("should add the arrow gap on top of a custom offset", () => {
    hostComponent.position = "right";
    hostComponent.offset = 4;
    fixture.detectChanges();

    expect(component.overlayPositions()[0].offsetX).toBe(16);
  });

  it("should update position when input changes", () => {
    const POSITIONS: PopoverPosition[] = [
      "top",
      "top-start",
      "top-end",
      "bottom",
      "bottom-start",
      "bottom-end",
      "right",
      "right-start",
      "right-end",
      "left",
      "left-start",
      "left-end",
    ];

    for (const pos of POSITIONS) {
      hostComponent.position = pos;
      fixture.detectChanges();
      expect(component.position()).toBe(pos);
    }
  });

  it("should update dismissible when input changes", () => {
    hostComponent.dismissible = false;
    fixture.detectChanges();
    expect(component.dismissible()).toBe(false);
  });

  it("should update hideOnScroll when input changes", () => {
    hostComponent.hideOnScroll = true;
    fixture.detectChanges();
    expect(component.hideOnScroll()).toBe(true);
  });

  describe("showPopover()", () => {
    it("should not show popover if already open", () => {
      component.isOpen.set(true);

      const previousState = component.isOpen();
      component.showPopover();

      expect(component.isOpen()).toBe(previousState);
    });

    it("should set isOpen to true when closed", () => {
      expect(component.isOpen()).toBe(false);

      component.showPopover();

      expect(component.isOpen()).toBe(true);
    });

    it("should set body overflow:hidden when lockScroll is true", () => {
      hostComponent.dismissible = false;
      hostComponent.hideOnScroll = false;
      hostComponent.lockScroll = true;
      fixture.detectChanges();

      const renderer = component["renderer"];
      const setStyleSpy = jest.spyOn(renderer, "setStyle");

      component.showPopover();

      expect(setStyleSpy).toHaveBeenCalledWith(
        document.body,
        "overflow",
        "hidden",
      );

      component.hidePopover();
    });

    it("should setup scroll listener when hideOnScroll is true", () => {
      hostComponent.hideOnScroll = true;
      hostComponent.dismissible = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();

      // Trigger attach manually since CDK overlay may not render in unit tests
      component.onOverlayAttach();

      expect(component["scrollListener"]).toBeDefined();

      component.hidePopover();
    });

    it("should setup dismiss listeners when dismissible is true", () => {
      hostComponent.dismissible = true;
      hostComponent.hideOnScroll = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();

      component.onOverlayAttach();

      expect(component["focusinListener"]).toBeDefined();
      expect(component["mousedownListener"]).toBeDefined();

      component.hidePopover();
    });
  });

  describe("hidePopover()", () => {
    beforeEach(() => {
      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
    });

    it("should not hide popover if already closed", () => {
      component.isOpen.set(false);

      component.hidePopover();

      // It was called but returned early
      expect(component.isOpen()).toBe(false);
    });

    it("should set isOpen to false when open", () => {
      expect(component.isOpen()).toBe(true);

      component.hidePopover();

      expect(component.isOpen()).toBe(false);
    });

    it("should remove body overflow style when lockScroll was set at open", () => {
      hostComponent.lockScroll = true;
      fixture.detectChanges();

      // Reopen so the scroll lock is captured at open time
      component.hidePopover();
      component.showPopover();
      fixture.detectChanges();

      const renderer = component["renderer"];
      const removeStyleSpy = jest.spyOn(renderer, "removeStyle");

      component.hidePopover();

      expect(removeStyleSpy).toHaveBeenCalledWith(document.body, "overflow");
    });

    it("should not remove body overflow when lockScroll was false at open", () => {
      // Opened in beforeEach with lockScroll=false; flipping it mid-open
      // must not clobber a body overflow style the popover never set
      hostComponent.lockScroll = true;
      fixture.detectChanges();

      const renderer = component["renderer"];
      const removeStyleSpy = jest.spyOn(renderer, "removeStyle");

      component.hidePopover();

      expect(removeStyleSpy).not.toHaveBeenCalledWith(
        document.body,
        "overflow",
      );
    });

    it("should focus trigger when focusTrigger is true", () => {
      const trigger = component.popoverTrigger().host.nativeElement;
      const focusSpy = jest.spyOn(trigger, "focus");

      component.hidePopover(true);

      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
    });

    it("should not focus trigger when focusTrigger is false", () => {
      const trigger = component.popoverTrigger().host.nativeElement;
      const focusSpy = jest.spyOn(trigger, "focus");

      component.hidePopover(false);

      expect(focusSpy).not.toHaveBeenCalled();
    });

    it("should cleanup all listeners", () => {
      component.hidePopover();

      expect(component["keydownListener"]).toBeUndefined();
      expect(component["scrollListener"]).toBeUndefined();
      expect(component["focusinListener"]).toBeUndefined();
      expect(component["mousedownListener"]).toBeUndefined();
    });
  });

  describe("togglePopover()", () => {
    it("should call hidePopover(true) when popover is open", () => {
      component.isOpen.set(true);
      const hideSpy = jest.spyOn(component, "hidePopover");

      component.togglePopover();

      expect(hideSpy).toHaveBeenCalledWith(true);
    });

    it("should call showPopover() when popover is closed", () => {
      component.isOpen.set(false);
      const showSpy = jest.spyOn(component, "showPopover");

      component.togglePopover();

      expect(showSpy).toHaveBeenCalled();
    });
  });

  describe("Keyboard navigation", () => {
    beforeEach(() => {
      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
    });

    it("should close popover and focus trigger on Escape key", () => {
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;
      const trigger = component.popoverTrigger().host.nativeElement;
      const focusSpy = jest.spyOn(trigger, "focus");

      const event = new KeyboardEvent("keydown", { key: "Escape" });
      const preventDefaultSpy = jest.spyOn(event, "preventDefault");

      container?.dispatchEvent(event);

      expect(preventDefaultSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
    });

    it("should handle Tab key when at last focusable element", () => {
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;

      if (container) {
        const button = document.createElement("button");
        button.textContent = "Test";
        container.appendChild(button);
        button.focus();

        const event = new KeyboardEvent("keydown", { key: "Tab" });
        const preventDefaultSpy = jest.spyOn(event, "preventDefault");

        container.dispatchEvent(event);

        expect(preventDefaultSpy).toHaveBeenCalled();

        button.remove();
      }
    });

    it("should handle Shift+Tab when at first focusable element", () => {
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;

      if (container) {
        const button = document.createElement("button");
        button.textContent = "Test";
        container.appendChild(button);
        button.focus();

        const event = new KeyboardEvent("keydown", {
          key: "Tab",
          shiftKey: true,
        });
        const preventDefaultSpy = jest.spyOn(event, "preventDefault");

        container.dispatchEvent(event);

        expect(preventDefaultSpy).toHaveBeenCalled();

        button.remove();
      }
    });
  });

  describe("Tab out of the popover", () => {
    let before: HTMLButtonElement;
    let after: HTMLButtonElement;
    let container: HTMLElement;

    beforeEach(() => {
      jest.useFakeTimers();
      const trigger = component.popoverTrigger().host.nativeElement;
      before = document.createElement("button");
      after = document.createElement("button");
      trigger.before(before);
      trigger.after(after);

      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
      container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;
      container.focus();
    });

    afterEach(() => {
      before.remove();
      after.remove();
      jest.useRealTimers();
    });

    it("closes and focuses the element after the trigger on Tab", () => {
      container.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      jest.runOnlyPendingTimers();

      expect(component.isOpen()).toBe(false);
      expect(document.activeElement).toBe(after);
    });

    it("closes and focuses the element before the trigger on Shift+Tab", () => {
      container.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", shiftKey: true }),
      );
      jest.runOnlyPendingTimers();

      expect(component.isOpen()).toBe(false);
      expect(document.activeElement).toBe(before);
    });
  });

  it("updates the arrow position after a window resize", () => {
    jest.useFakeTimers();
    component.showPopover();
    fixture.detectChanges();
    component.onOverlayAttach();
    const updateArrow = jest.spyOn(
      component as unknown as { updateArrowPosition: () => void },
      "updateArrowPosition",
    );

    window.dispatchEvent(new Event("resize"));
    jest.runOnlyPendingTimers();

    expect(updateArrow).toHaveBeenCalled();
    jest.useRealTimers();
  });

  describe("Edge cases", () => {
    const internals = () => component as unknown as PopoverInternals;

    const open = () => {
      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
    };

    it("labels the popover by its title when it has one", () => {
      hostComponent.title = "Pealkiri";
      fixture.detectChanges();

      expect(component.ariaLabelledBy()).toMatch(/^popover-title-/);
    });

    it("focuses the container on attach", () => {
      jest.useFakeTimers();
      open();
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;
      const focusSpy = jest.spyOn(container, "focus");

      jest.runOnlyPendingTimers();

      expect(focusSpy).toHaveBeenCalled();
      jest.useRealTimers();
      component.hidePopover();
    });

    it("keeps focus that the content already moved inside the container", () => {
      jest.useFakeTimers();
      open();
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;
      const inner = document.createElement("button");
      container.appendChild(inner);
      inner.focus();
      const focusSpy = jest.spyOn(container, "focus");

      jest.runOnlyPendingTimers();

      expect(focusSpy).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(inner);
      jest.useRealTimers();
      component.hidePopover();
    });

    it("does nothing on overlay attach when the overlay isn't rendered", () => {
      component.onOverlayAttach();

      expect(internals().keydownListener).toBeUndefined();
    });

    it("skips the arrow position without an arrow", () => {
      hostComponent.withArrow = false;
      fixture.detectChanges();
      open();

      expect(component.arrowLeft()).toBeNull();
      expect(component.arrowTop()).toBeNull();
    });

    it("skips the arrow position while closed", () => {
      internals().updateArrowPosition();

      expect(component.arrowLeft()).toBeNull();
    });

    it("skips the arrow position when the arrow isn't rendered yet", () => {
      open();
      expect(component.arrowLeft()).not.toBeNull();

      component.arrowLeft.set(null);
      document.querySelector(".tedi-popover__arrow")?.remove();
      internals().updateArrowPosition();

      expect(component.arrowLeft()).toBeNull();
    });

    it("ignores scroll events after the popover has closed", () => {
      hostComponent.hideOnScroll = true;
      fixture.detectChanges();
      open();
      component.isOpen.set(false);
      const hideSpy = jest.spyOn(component, "hidePopover");

      document.dispatchEvent(new Event("scroll"));

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("treats nothing as inside the overlay while closed", () => {
      expect(internals().isInsideOverlay(document.body)).toBe(false);
    });
  });

  describe("Scroll listener", () => {
    it("should hide popover on scroll when hideOnScroll is true", () => {
      hostComponent.hideOnScroll = true;
      hostComponent.dismissible = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();

      const hideSpy = jest.spyOn(component, "hidePopover");

      const scrollEvent = new Event("scroll");
      document.dispatchEvent(scrollEvent);

      expect(hideSpy).toHaveBeenCalledWith(false);
    });

    it("should keep popover open when content inside it is scrolled", () => {
      hostComponent.hideOnScroll = true;
      hostComponent.dismissible = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();

      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;
      expect(container).toBeTruthy();

      const hideSpy = jest.spyOn(component, "hidePopover");
      container.dispatchEvent(new Event("scroll", { bubbles: false }));

      expect(hideSpy).not.toHaveBeenCalled();
      expect(component.isOpen()).toBe(true);
    });

    it("should keep popover open when a nested overlay is scrolled", () => {
      hostComponent.hideOnScroll = true;
      hostComponent.dismissible = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();

      const nestedOverlayItem = document.createElement("div");
      nestedOverlayItem.classList.add(OVERLAY_HOST_CLASS);
      document.body.appendChild(nestedOverlayItem);

      const hideSpy = jest.spyOn(component, "hidePopover");
      nestedOverlayItem.dispatchEvent(new Event("scroll", { bubbles: false }));

      expect(hideSpy).not.toHaveBeenCalled();
      expect(component.isOpen()).toBe(true);

      nestedOverlayItem.remove();
    });
  });

  describe("Dismissible (click/focus outside)", () => {
    beforeEach(() => {
      hostComponent.dismissible = true;
      hostComponent.hideOnScroll = false;
      fixture.detectChanges();

      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
    });

    it("should close popover on mousedown outside", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      const outsideElement = document.createElement("div");
      document.body.appendChild(outsideElement);

      const event = new MouseEvent("mousedown", { bubbles: true });
      outsideElement.dispatchEvent(event);

      expect(hideSpy).toHaveBeenCalledWith(true);

      outsideElement.remove();
    });

    it("should NOT close popover on mousedown inside trigger", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      const trigger = component.popoverTrigger().host.nativeElement;

      const event = new MouseEvent("mousedown", { bubbles: true });
      trigger.dispatchEvent(event);

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("should NOT close popover on mousedown inside container", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;

      const event = new MouseEvent("mousedown", { bubbles: true });
      container?.dispatchEvent(event);

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("should NOT close popover on mousedown in a nested overlay (e.g. a dropdown opened inside the popover)", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      // A child overlay (dropdown/select/tooltip) renders in its own host
      // after this popover's, not inside this popover's overlay element. Interacting with it must not dismiss the popover.
      const nestedOverlayItem = document.createElement("div");
      nestedOverlayItem.classList.add(OVERLAY_HOST_CLASS);
      document.body.appendChild(nestedOverlayItem);

      const event = new MouseEvent("mousedown", { bubbles: true });
      nestedOverlayItem.dispatchEvent(event);

      expect(hideSpy).not.toHaveBeenCalled();

      nestedOverlayItem.remove();
    });

    it("should close popover on mousedown in a parent overlay hosting it (e.g. inside a modal)", () => {
      // A popover inside a modal has a fixed ancestor, so it stays in the CDK
      // overlay container with the modal, whose pane precedes the popover's
      // and is stacked BELOW it. Clicking it must dismiss the popover.
      fixture.nativeElement.style.position = "fixed";
      component.hidePopover();
      fixture.detectChanges();
      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();
      expect(
        overlayContainerElement.querySelector(".tedi-popover__container"),
      ).toBeTruthy();

      const hideSpy = jest.spyOn(component, "hidePopover");
      const parentOverlayItem = document.createElement("div");
      overlayContainerElement.insertBefore(
        parentOverlayItem,
        overlayContainerElement.firstChild,
      );

      const event = new MouseEvent("mousedown", { bubbles: true });
      parentOverlayItem.dispatchEvent(event);

      expect(hideSpy).toHaveBeenCalledWith(true);

      parentOverlayItem.remove();
    });

    it("should close a popover under a fixed ancestor on mousedown in a floating panel on the page", () => {
      // A popover in a fixed header stays in the CDK container, which is
      // stacked above floating panels although they follow it in the DOM.
      fixture.nativeElement.style.position = "fixed";
      component.hidePopover();
      fixture.detectChanges();
      component.showPopover();
      fixture.detectChanges();
      component.onOverlayAttach();

      const hideSpy = jest.spyOn(component, "hidePopover");
      const floatingHost = document.createElement("div");
      floatingHost.classList.add(OVERLAY_HOST_CLASS);
      document.body.appendChild(floatingHost);

      floatingHost.dispatchEvent(
        new MouseEvent("mousedown", { bubbles: true }),
      );

      expect(hideSpy).toHaveBeenCalledWith(true);

      floatingHost.remove();
    });

    it("should NOT close popover on focusin in a modal opened from it", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      // The modal renders in the CDK container, which precedes this floating
      // popover in the DOM but is stacked above it.
      const modalItem = document.createElement("button");
      overlayContainerElement.appendChild(modalItem);

      const event = new FocusEvent("focusin", { bubbles: true });
      Object.defineProperty(event, "target", {
        value: modalItem,
        enumerable: true,
      });
      document.dispatchEvent(event);

      expect(hideSpy).not.toHaveBeenCalled();

      modalItem.remove();
    });

    it("should NOT close popover on focusin from a nested overlay", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      const nestedOverlayHost = document.createElement("div");
      nestedOverlayHost.classList.add(OVERLAY_HOST_CLASS);
      const nestedOverlayItem = document.createElement("button");
      nestedOverlayHost.appendChild(nestedOverlayItem);
      document.body.appendChild(nestedOverlayHost);

      const event = new FocusEvent("focusin", { bubbles: true });
      Object.defineProperty(event, "target", {
        value: nestedOverlayItem,
        enumerable: true,
      });
      document.dispatchEvent(event);

      expect(hideSpy).not.toHaveBeenCalled();

      nestedOverlayHost.remove();
    });

    it("should close popover on focusin outside", () => {
      const hideSpy = jest.spyOn(component, "hidePopover");
      const outsideElement = document.createElement("button");
      document.body.appendChild(outsideElement);

      const event = new FocusEvent("focusin", { bubbles: true });
      Object.defineProperty(event, "target", {
        value: outsideElement,
        enumerable: true,
      });
      document.dispatchEvent(event);

      expect(hideSpy).toHaveBeenCalledWith(true);

      outsideElement.remove();
    });
  });

  it("should default to opening with click and no delay", () => {
    expect(component.openWith()).toBe("click");
    expect(component.delay()).toBe(0);
  });

  describe("openWith hover", () => {
    let trigger: HTMLElement;

    beforeEach(() => {
      jest.useFakeTimers();
      hostComponent.openWith = "hover";
      fixture.detectChanges();
      trigger = hostEl.querySelector("[tedi-popover-trigger]") as HTMLElement;
    });

    afterEach(() => jest.useRealTimers());

    it("should not open on hover when opening with click", () => {
      hostComponent.openWith = "click";
      fixture.detectChanges();

      trigger.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(500);

      expect(component.isOpen()).toBe(false);
    });

    it("should open on hover right away without a delay", () => {
      trigger.dispatchEvent(new Event("mouseenter"));

      expect(component.isOpen()).toBe(true);
    });

    it("should open on hover only after the delay has passed", () => {
      hostComponent.delay = 200;
      fixture.detectChanges();

      trigger.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(199);
      expect(component.isOpen()).toBe(false);

      jest.advanceTimersByTime(1);
      expect(component.isOpen()).toBe(true);
    });

    it("should not open when the pointer leaves before the delay has passed", () => {
      hostComponent.delay = 300;
      fixture.detectChanges();

      trigger.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(100);
      trigger.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(500);

      expect(component.isOpen()).toBe(false);
    });

    it("should open on focus right away", () => {
      hostComponent.delay = 300;
      fixture.detectChanges();

      trigger.dispatchEvent(new Event("focusin"));

      expect(component.isOpen()).toBe(true);
    });

    it("should not toggle on click", () => {
      trigger.click();

      expect(component.isOpen()).toBe(false);
    });

    it("should close after timeoutDelay when the pointer leaves", () => {
      hostComponent.delay = 300;
      fixture.detectChanges();
      component.showPopover();

      trigger.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(99);
      expect(component.isOpen()).toBe(true);

      jest.advanceTimersByTime(1);
      expect(component.isOpen()).toBe(false);
    });

    it("should stay open while the pointer moves onto the content", () => {
      component.showPopover();
      fixture.detectChanges();
      const content = document.querySelector(
        "tedi-popover-content",
      ) as HTMLElement;

      trigger.dispatchEvent(new Event("mouseleave"));
      content.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(500);
      expect(component.isOpen()).toBe(true);

      content.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(100);
      expect(component.isOpen()).toBe(false);
    });

    it("should close on focusout and Escape", () => {
      component.showPopover();
      trigger.dispatchEvent(new Event("focusout"));
      expect(component.isOpen()).toBe(false);

      component.showPopover();
      trigger.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      expect(component.isOpen()).toBe(false);
    });

    it("should not reopen when focus is handed back to the trigger on close", () => {
      component.showPopover();
      fixture.detectChanges();

      component.hidePopover(true);
      fixture.detectChanges();

      expect(document.activeElement).toBe(trigger);
      expect(component.isOpen()).toBe(false);
    });

    it("should stay open when the pointer leaves and comes back before timeoutDelay", () => {
      component.showPopover();

      trigger.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(50);
      trigger.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(500);

      expect(component.isOpen()).toBe(true);
    });

    it("should stay open when the pointer comes back with a delay set", () => {
      hostComponent.delay = 200;
      fixture.detectChanges();
      component.showPopover();

      trigger.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(50);
      trigger.dispatchEvent(new Event("mouseenter"));
      jest.advanceTimersByTime(500);

      expect(component.isOpen()).toBe(true);
    });

    it("should stay open when focus moves from the trigger into the content", () => {
      component.showPopover();
      fixture.detectChanges();
      const content = document.querySelector(
        "tedi-popover-content",
      ) as HTMLElement;

      trigger.dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: content }),
      );

      expect(component.isOpen()).toBe(true);
    });

    it("should not close on pointer leave while focus is inside the content", () => {
      component.showPopover();
      fixture.detectChanges();
      const content = document.querySelector(
        "tedi-popover-content",
      ) as HTMLElement;
      const input = document.createElement("input");
      content.appendChild(input);
      input.focus();

      content.dispatchEvent(new Event("mouseleave"));
      jest.advanceTimersByTime(500);

      expect(component.isOpen()).toBe(true);
    });

    it("should close when focus leaves the content for the page", () => {
      component.showPopover();
      fixture.detectChanges();
      const content = document.querySelector(
        "tedi-popover-content",
      ) as HTMLElement;

      content.dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: null }),
      );

      expect(component.isOpen()).toBe(false);
    });

    it("should not move focus into the content", () => {
      component.showPopover();
      fixture.detectChanges();
      jest.advanceTimersByTime(10);

      const container = document.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement;

      expect(container).toBeTruthy();
      expect(container.contains(document.activeElement)).toBe(false);
    });
  });
});
