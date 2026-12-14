/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApplicationRef, Component, ViewEncapsulation } from "@angular/core";
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { OverlayContainer, OverlayRef } from "@angular/cdk/overlay";
import {
  DropdownComponent,
  DropdownPosition,
  DropdownWidth,
} from "./dropdown.component";
import {
  DropdownTriggerAriaHasPopup,
  DropdownTriggerDirective,
} from "./dropdown-trigger/dropdown-trigger.directive";
import { DropdownContentComponent } from "./dropdown-content/dropdown-content.component";
import { DropdownRole, DropdownVariant } from "./dropdown.tokens";
import { DropdownItemComponent } from "./dropdown-item/dropdown-item.component";
import { OptionContentComponent } from "../../helpers/option-content/option-content.component";
import { getFocusableElements } from "../../../utils/elements.util";
import { CheckboxComponent } from "../../form/checkbox/checkbox.component";
import { HorizontalPushHandler } from "../overlay-position.util";

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [value]="value" [hideOnScroll]="hideOnScroll">
      <button tedi-dropdown-trigger [ariaHaspopup]="haspopup">Trigger</button>

      <tedi-dropdown-content [dropdownRole]="role">
        <li tedi-dropdown-item value="a">Item A</li>
        <li tedi-dropdown-item value="b">Item B</li>
        <li tedi-dropdown-item value="c" [disabled]="true">
          Item C (disabled)
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class TestHostComponent {
  value = "b";
  role: DropdownRole = "listbox";
  haspopup?: DropdownTriggerAriaHasPopup;
  hideOnScroll = false;
}

@Component({
  selector: "app-button",
  standalone: true,
  template: `<button><ng-content /></button>`,
  encapsulation: ViewEncapsulation.None,
})
class MockButtonComponent {}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <app-button tedi-dropdown-trigger>Trigger</app-button>

      <tedi-dropdown-content>
        <li tedi-dropdown-item value="a">Item A</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
    MockButtonComponent,
  ],
})
class WrappingButtonHostComponent {}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item [interactiveContent]="true">
          <a href="/a">Link A</a>
        </li>
        <li tedi-dropdown-item [interactiveContent]="true">
          <a href="/b">Link B</a>
        </li>
        <li tedi-dropdown-item [interactiveContent]="true" [disabled]="true">
          <a href="/c">Link C</a>
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class InteractiveContentHostComponent {}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown value="b">
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content dropdownRole="listbox">
        <li tedi-dropdown-item value="a" [interactiveContent]="true">
          <a href="/a">Link A</a>
        </li>
        <li tedi-dropdown-item value="b" [interactiveContent]="true">
          <a href="/b">Link B</a>
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class InteractiveListboxHostComponent {}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content dropdownRole="list">
        <li tedi-dropdown-item><a href="/a">Link A</a></li>
        <li tedi-dropdown-item><a href="/b">Link B</a></li>
        <li tedi-dropdown-item [disabled]="true"><a href="/c">Link C</a></li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class ListRoleHostComponent {}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <input
        data-testid="checkbox"
        tedi-checkbox
        tedi-dropdown-trigger
        type="checkbox"
        aria-label="Select rows"
        (click)="$event.preventDefault()"
      />
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Select page</li>
      </tedi-dropdown-content>
    </tedi-dropdown>

    <tedi-dropdown>
      <div data-testid="generic" tedi-dropdown-trigger>Trigger</div>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Item</li>
      </tedi-dropdown-content>
    </tedi-dropdown>

    <tedi-dropdown>
      <div
        data-testid="custom-role"
        tedi-dropdown-trigger
        role="checkbox"
        aria-checked="mixed"
        tabindex="-1"
      >
        Trigger
      </div>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Item</li>
      </tedi-dropdown-content>
    </tedi-dropdown>

    <tedi-dropdown>
      <input data-testid="text" tedi-dropdown-trigger type="text" />
      <tedi-dropdown-content dropdownRole="listbox">
        <li tedi-dropdown-item value="a">Item</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
    CheckboxComponent,
  ],
})
class NonButtonTriggerHostComponent {}

describe("DropdownComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let hostEl: HTMLElement;
  let dropdown: DropdownComponent;
  let overlayContainerElement: HTMLElement;

  beforeAll(() => {
    (Element.prototype as any).scrollIntoView = jest.fn();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    hostEl = fixture.nativeElement;

    const overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();

    fixture.detectChanges();

    const dropdownDebug = fixture.debugElement.query(
      By.directive(DropdownComponent),
    );
    dropdown = dropdownDebug.componentInstance as DropdownComponent;
  });

  afterEach(() => {
    jest.useRealTimers();
    if (!fixture.componentRef.hostView.destroyed) dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });

  const getTrigger = () =>
    hostEl.querySelector("[tedi-dropdown-trigger]") as HTMLButtonElement;

  const getItems = () =>
    Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ) as HTMLLIElement[];

  const openDropdown = () => {
    dropdown.showDropdown();
    fixture.detectChanges();
  };

  it("should create host & dropdown", () => {
    expect(host).toBeTruthy();
    expect(dropdown).toBeTruthy();
  });

  it("showDropdown() should open dropdown and set active item", () => {
    expect(dropdown.isOpen()).toBe(false);

    openDropdown();

    expect(dropdown.isOpen()).toBe(true);

    const items = getItems();
    const activeItem = items.find((li) => li.getAttribute("tabindex") === "0");
    expect(activeItem).toBeDefined();
    expect(activeItem?.textContent).toContain("Item B");
  });

  it("hideDropdown() should close dropdown and reset tabindices", () => {
    openDropdown();
    expect(dropdown.isOpen()).toBe(true);

    dropdown.hideDropdown();
    fixture.detectChanges();

    expect(dropdown.isOpen()).toBe(false);
  });

  it("toggleDropdown() should open when closed and close when open", () => {
    expect(dropdown.isOpen()).toBe(false);

    dropdown.toggleDropdown();
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(true);

    dropdown.toggleDropdown();
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(false);
  });

  describe("hideOnScroll", () => {
    it("sets up a scroll listener when opened with hideOnScroll true", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();

      dropdown.showDropdown();

      expect((dropdown as any).scrollListener).toBeDefined();
    });

    it("does not set up a scroll listener when hideOnScroll is false", () => {
      host.hideOnScroll = false;
      fixture.detectChanges();

      dropdown.showDropdown();

      expect((dropdown as any).scrollListener).toBeUndefined();
    });

    it("hides the dropdown on scroll when hideOnScroll is true", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();
      dropdown.showDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      document.dispatchEvent(new Event("scroll"));

      expect(hideSpy).toHaveBeenCalled();
      expect((dropdown as any).scrollListener).toBeUndefined();
    });

    it("keeps the dropdown open when the panel itself is scrolled", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();
      dropdown.showDropdown();
      fixture.detectChanges();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const contentEl = dropdown.dropdownContent().host.nativeElement;
      contentEl.dispatchEvent(new Event("scroll", { bubbles: false }));

      expect(hideSpy).not.toHaveBeenCalled();
      expect(dropdown.isOpen()).toBe(true);
    });

    it("ignores a scroll that arrives after the dropdown has closed", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();
      dropdown.showDropdown();
      dropdown.isOpen.set(false);

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      document.dispatchEvent(new Event("scroll"));

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("cleans up the scroll listener on destroy", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();
      dropdown.showDropdown();

      fixture.destroy();

      expect((dropdown as any).scrollListener).toBeUndefined();
    });
  });

  it("focusFirstItem() should focus first enabled item", () => {
    openDropdown();
    dropdown.focusFirstItem();
    fixture.detectChanges();

    const items = getItems();
    const first = items[0];

    expect(document.activeElement).toBe(first);
    expect(first.getAttribute("tabindex")).toBe("0");
  });

  it("focusLastItem() should focus last enabled item (skipping disabled)", () => {
    openDropdown();
    dropdown.focusLastItem();
    fixture.detectChanges();

    const items = getItems();
    const expected = items[1];

    expect(document.activeElement).toBe(expected);
    expect(expected.getAttribute("tabindex")).toBe("0");
  });

  it("focusNextItem() should move focus to next enabled item", () => {
    openDropdown();
    const items = getItems();

    dropdown.focusNextItem(items[0]);
    fixture.detectChanges();
    expect(document.activeElement).toBe(items[1]);
  });

  it("focusNextItem() keeps focus when only disabled items follow", () => {
    openDropdown();
    const items = getItems();
    items[1].focus();

    dropdown.focusNextItem(items[1]);
    fixture.detectChanges();
    expect(document.activeElement).toBe(items[1]);
  });

  it("focusPrevItem() should move focus to previous enabled item", () => {
    openDropdown();
    const items = getItems();

    dropdown.focusPrevItem(items[1]);
    fixture.detectChanges();
    expect(document.activeElement).toBe(items[0]);
  });

  it("showDropdown() does nothing when already open", () => {
    openDropdown();
    (dropdown as any).activeIndex.set(0);

    dropdown.showDropdown();

    expect((dropdown as any).activeIndex()).toBe(0);
  });

  it("focusActiveItem() does nothing without a usable active item", () => {
    openDropdown();
    const trigger = getTrigger();
    trigger.focus();

    (dropdown as any).activeIndex.set(null);
    dropdown.focusActiveItem();
    expect(document.activeElement).toBe(trigger);

    (dropdown as any).activeIndex.set(99);
    dropdown.focusActiveItem();
    expect(document.activeElement).toBe(trigger);
  });

  it("focusNextItem() and focusPrevItem() ignore an element that is not an item", () => {
    openDropdown();
    const trigger = getTrigger();
    trigger.focus();
    const stranger = document.createElement("li");

    dropdown.focusNextItem(stranger);
    dropdown.focusPrevItem(stranger);

    expect(document.activeElement).toBe(trigger);
  });

  it("DropdownTrigger: ArrowDown should open dropdown and focus first item", () => {
    jest.useFakeTimers();
    const trigger = getTrigger();

    const event = new KeyboardEvent("keydown", { key: "ArrowDown" });
    trigger.dispatchEvent(event);
    fixture.detectChanges();
    jest.runAllTimers();
    jest.useRealTimers();

    expect(dropdown.isOpen()).toBe(true);
    const items = getItems();
    const first = items[0];
    expect(document.activeElement).toBe(first);
  });

  it("DropdownTrigger: Escape should hide dropdown and keep focus on trigger", () => {
    openDropdown();
    const trigger = getTrigger();
    const focusSpy = jest.spyOn(trigger, "focus");

    const event = new KeyboardEvent("keydown", { key: "Escape" });
    trigger.dispatchEvent(event);
    fixture.detectChanges();

    expect(dropdown.isOpen()).toBe(false);
    expect(focusSpy).toHaveBeenCalled();
  });

  it("DropdownItem: Enter selects value and hides dropdown in listbox mode", () => {
    host.role = "listbox";
    fixture.detectChanges();
    openDropdown();

    const items = getItems();
    const second = items[1];

    const event = new KeyboardEvent("keydown", { key: "Enter" });
    second.dispatchEvent(event);
    fixture.detectChanges();

    expect(dropdown.value()).toBe("b");
    expect(dropdown.isOpen()).toBe(false);
  });

  it("DropdownItem: disabled item should ignore click and keyboard", () => {
    openDropdown();
    const items = getItems();
    const disabledItem = items[2];

    disabledItem.click();
    const event = new KeyboardEvent("keydown", { key: "Enter" });
    disabledItem.dispatchEvent(event);
    fixture.detectChanges();

    expect(dropdown.value()).toBe("b");
    expect(dropdown.isOpen()).toBe(true);
  });

  describe("onOutsideClick()", () => {
    it("should hide dropdown without refocusing trigger", () => {
      openDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const triggerEl = dropdown.dropdownTrigger()!.host.nativeElement;
      const focusSpy = jest.spyOn(triggerEl, "focus");

      dropdown.onOutsideClick();

      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).not.toHaveBeenCalled();
    });

    it("should close on a plain left click outside", () => {
      openDropdown();
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.onOutsideClick(new MouseEvent("click"));

      expect(hideSpy).toHaveBeenCalled();
    });

    it("should ignore the auxclick that ends the right-click gesture that opened it", () => {
      openDropdown();
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      // The mouseup ending the opening right-click arrives as an outside `auxclick`.
      dropdown.onOutsideClick(new MouseEvent("auxclick"));

      expect(hideSpy).not.toHaveBeenCalled();
      expect(dropdown.isOpen()).toBe(true);

      // A subsequent outside interaction still closes it.
      dropdown.onOutsideClick(new MouseEvent("auxclick"));
      expect(hideSpy).toHaveBeenCalled();
    });

    it("should ignore the ctrl+click that ends a macOS ctrl-click gesture", () => {
      openDropdown();
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.onOutsideClick(new MouseEvent("click", { ctrlKey: true }));

      expect(hideSpy).not.toHaveBeenCalled();
      expect(dropdown.isOpen()).toBe(true);
    });
  });

  describe("handleFocusOut()", () => {
    it("should return early when dropdown is closed", () => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.handleFocusOut({
        target: document.createElement("div"),
      } as unknown as FocusEvent);

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("should do nothing when focus moves inside the trigger element", () => {
      openDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.handleFocusOut({
        target: dropdown.dropdownTrigger()!.host.nativeElement,
      } as unknown as FocusEvent);

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("should do nothing when focus moves inside the content element", () => {
      openDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.handleFocusOut({
        target: dropdown.dropdownContent().host.nativeElement,
      } as unknown as FocusEvent);

      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("should hide dropdown without refocusing trigger when focus leaves (e.g. Tab)", () => {
      openDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const focusSpy = jest.spyOn(
        dropdown.dropdownTrigger()!.host.nativeElement,
        "focus",
      );

      dropdown.handleFocusOut({
        target: document.createElement("div"),
      } as unknown as FocusEvent);

      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).not.toHaveBeenCalled();
    });
  });

  describe("tabOutOfDropdown()", () => {
    let before: HTMLButtonElement;
    let after: HTMLButtonElement;

    beforeEach(() => {
      document.body.appendChild(fixture.nativeElement);
      before = document.createElement("button");
      after = document.createElement("button");
      document.body.insertBefore(before, fixture.nativeElement);
      document.body.appendChild(after);
      openDropdown();
    });

    afterEach(() => {
      before.remove();
      after.remove();
      fixture.nativeElement.remove();
    });

    it("Tab closes the dropdown and focuses the element after the trigger", fakeAsync(() => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.tabOutOfDropdown(false);
      tick();

      expect(hideSpy).toHaveBeenCalled();
      expect(document.activeElement).toBe(after);
    }));

    it("Shift+Tab closes the dropdown and focuses the element before the trigger", fakeAsync(() => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");

      dropdown.tabOutOfDropdown(true);
      tick();

      expect(hideSpy).toHaveBeenCalled();
      expect(document.activeElement).toBe(before);
    }));

    it("excludes dropdown content from the tab target so focus never re-enters the menu", fakeAsync(() => {
      after.remove();

      dropdown.tabOutOfDropdown(false);
      tick();

      const items = getItems();
      expect(items).not.toContain(document.activeElement);
    }));

    it("focuses the next element synchronously, so focus never lands on body in between", () => {
      // No tick(): deferring the focus leaves the detached panel item focused,
      // so focus falls to body and a screen reader reads the container before
      // it reaches the next element.
      dropdown.tabOutOfDropdown(false);

      expect(document.activeElement).toBe(after);
    });

    it("falls back to the trigger when nothing follows it in the tab order", () => {
      after.remove();

      dropdown.tabOutOfDropdown(false);

      expect(document.activeElement).toBe(
        dropdown.dropdownTrigger().focusableElement,
      );
    });
  });

  describe("setActiveToSelectedOrFirst()", () => {
    it("should activate the selected item when it exists and is enabled", () => {
      host.value = "b";
      fixture.detectChanges();

      const updateSpy = jest.spyOn(dropdown, "updateTabindexes");

      dropdown.setActiveToSelectedOrFirst();
      fixture.detectChanges();

      expect((dropdown as any).activeIndex()).toBe(1);
      expect(updateSpy).toHaveBeenCalled();
    });

    it("should fall back to first enabled item when selected item is disabled", () => {
      host.value = "c";
      fixture.detectChanges();

      const updateSpy = jest.spyOn(dropdown, "updateTabindexes");

      dropdown.setActiveToSelectedOrFirst();
      fixture.detectChanges();

      expect((dropdown as any).activeIndex()).toBe(0);
      expect(updateSpy).toHaveBeenCalled();
    });

    it("should activate the first enabled item when selected value does not exist", () => {
      host.value = "x";
      fixture.detectChanges();

      dropdown.setActiveToSelectedOrFirst();
      fixture.detectChanges();

      expect((dropdown as any).activeIndex()).toBe(0);
    });
  });

  describe("DropdownItemComponent (unit behaviors)", () => {
    let items: HTMLLIElement[];
    let itemA: HTMLLIElement;
    let itemB: HTMLLIElement;
    let itemC: HTMLLIElement;

    beforeEach(() => {
      openDropdown();
      items = getItems();
      itemA = items[0];
      itemB = items[1];
      itemC = items[2];
    });

    it("onClick() does nothing on a disabled item", () => {
      const disabledItem = fixture.debugElement
        .queryAll(By.directive(DropdownItemComponent))
        .map((de) => de.componentInstance as DropdownItemComponent)
        .find((item) => item.disabled()) as DropdownItemComponent;
      const emitSpy = jest.spyOn(disabledItem.itemSelect, "emit");
      const setSpy = jest.spyOn(dropdown.value, "set");

      disabledItem.onClick();

      expect(emitSpy).not.toHaveBeenCalled();
      expect(setSpy).not.toHaveBeenCalled();
    });

    it("onClick: enabled item should call onItemSelect()", () => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const focusSpy = jest.spyOn(getTrigger(), "focus");
      const setSpy = jest.spyOn(dropdown.value, "set");

      itemA.click();
      fixture.detectChanges();

      expect(setSpy).toHaveBeenCalledWith("a");
      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("onClick: disabled item should NOT select or hide dropdown", () => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const setSpy = jest.spyOn(dropdown.value, "set");

      itemC.click();
      fixture.detectChanges();

      expect(setSpy).not.toHaveBeenCalled();
      expect(hideSpy).not.toHaveBeenCalled();
    });

    it("mousedown: disabled item prevents focus", () => {
      const event = new MouseEvent("mousedown", { cancelable: true });
      itemC.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
    });

    it("mousedown: enabled item keeps the default behaviour", () => {
      const event = new MouseEvent("mousedown", { cancelable: true });
      itemA.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
    });

    it("keydown: ArrowDown should call dropdown.focusNextItem()", () => {
      const spy = jest.spyOn(dropdown, "focusNextItem");

      itemA.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalledWith(itemA);
    });

    it("keydown: ArrowUp should call dropdown.focusPrevItem()", () => {
      const spy = jest.spyOn(dropdown, "focusPrevItem");

      itemB.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalledWith(itemB);
    });

    it("keydown: Home should call dropdown.focusFirstItem()", () => {
      const spy = jest.spyOn(dropdown, "focusFirstItem");

      itemB.dispatchEvent(new KeyboardEvent("keydown", { key: "Home" }));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalled();
    });

    it("keydown: End should call dropdown.focusLastItem()", () => {
      const spy = jest.spyOn(dropdown, "focusLastItem");

      itemA.dispatchEvent(new KeyboardEvent("keydown", { key: "End" }));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalled();
    });

    it("keydown: Enter should select the item & hide dropdown", () => {
      const setSpy = jest.spyOn(dropdown.value, "set");
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const focusSpy = jest.spyOn(getTrigger(), "focus");

      itemA.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      fixture.detectChanges();

      expect(setSpy).toHaveBeenCalledWith("a");
      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("keydown: Space should select the item & hide dropdown", () => {
      const setSpy = jest.spyOn(dropdown.value, "set");

      itemB.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
      fixture.detectChanges();

      expect(setSpy).toHaveBeenCalledWith("b");
    });

    it("keydown: Escape should hide dropdown & return focus to trigger", () => {
      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const focusSpy = jest.spyOn(getTrigger(), "focus");

      itemB.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      fixture.detectChanges();

      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("keydown: Tab calls dropdown.tabOutOfDropdown(false)", () => {
      const spy = jest.spyOn(dropdown, "tabOutOfDropdown");

      itemA.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalledWith(false);
    });

    it("keydown: Shift+Tab calls dropdown.tabOutOfDropdown(true)", () => {
      const spy = jest.spyOn(dropdown, "tabOutOfDropdown");

      itemA.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", shiftKey: true }),
      );
      fixture.detectChanges();

      expect(spy).toHaveBeenCalledWith(true);
    });

    it("keydown: disabled item should preventDefault and NOT process", () => {
      const event = new KeyboardEvent("keydown", { key: "Enter" });
      const preventSpy = jest.spyOn(event, "preventDefault");

      itemC.dispatchEvent(event);
      fixture.detectChanges();

      const setSpy = jest.spyOn(dropdown.value, "set");

      expect(preventSpy).toHaveBeenCalled();
      expect(setSpy).not.toHaveBeenCalled();
    });
  });

  describe("DropdownTriggerDirective", () => {
    let trigger: HTMLButtonElement;

    beforeEach(() => {
      trigger = getTrigger();
    });

    it("falls back to the host before the trigger element resolves", () => {
      const directive = fixture.debugElement
        .query(By.directive(DropdownTriggerDirective))
        .injector.get(DropdownTriggerDirective);
      (directive as any).triggerElement.set(null);

      expect(directive.focusableElement).toBe(trigger);
    });

    it("click should call dropdown.toggleDropdown()", () => {
      const spy = jest.spyOn(dropdown, "toggleDropdown");

      trigger.click();
      fixture.detectChanges();

      expect(spy).toHaveBeenCalled();
    });

    it("ArrowDown should open dropdown (if closed) and focus first item", () => {
      jest.useFakeTimers();
      const showSpy = jest.spyOn(dropdown, "showDropdown");
      const focusSpy = jest.spyOn(dropdown, "focusFirstItem");

      expect(dropdown.isOpen()).toBe(false);

      const event = new KeyboardEvent("keydown", { key: "ArrowDown" });
      trigger.dispatchEvent(event);
      fixture.detectChanges();
      jest.runAllTimers();
      jest.useRealTimers();

      expect(showSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("ArrowDown should only focus first item when dropdown already open", () => {
      jest.useFakeTimers();
      openDropdown();

      const showSpy = jest.spyOn(dropdown, "showDropdown");
      const focusSpy = jest.spyOn(dropdown, "focusFirstItem");

      const event = new KeyboardEvent("keydown", { key: "ArrowDown" });
      trigger.dispatchEvent(event);
      fixture.detectChanges();
      jest.runAllTimers();
      jest.useRealTimers();

      expect(showSpy).not.toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("ArrowUp should open dropdown (if closed) and focus last item", () => {
      jest.useFakeTimers();
      const showSpy = jest.spyOn(dropdown, "showDropdown");
      const focusSpy = jest.spyOn(dropdown, "focusLastItem");

      expect(dropdown.isOpen()).toBe(false);

      const event = new KeyboardEvent("keydown", { key: "ArrowUp" });
      trigger.dispatchEvent(event);
      fixture.detectChanges();
      jest.runAllTimers();
      jest.useRealTimers();

      expect(showSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("ArrowUp should only focus last item when dropdown already open", () => {
      jest.useFakeTimers();
      openDropdown();

      const showSpy = jest.spyOn(dropdown, "showDropdown");
      const focusSpy = jest.spyOn(dropdown, "focusLastItem");

      const event = new KeyboardEvent("keydown", { key: "ArrowUp" });
      trigger.dispatchEvent(event);
      fixture.detectChanges();
      jest.runAllTimers();
      jest.useRealTimers();

      expect(showSpy).not.toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("does not synthesize keyboard clicks for a native button", () => {
      const spy = jest.spyOn(dropdown, "toggleDropdown");

      for (const key of ["Enter", " "]) {
        const event = new KeyboardEvent("keydown", { key, cancelable: true });
        trigger.dispatchEvent(event);
        trigger.dispatchEvent(new KeyboardEvent("keyup", { key }));
        expect(event.defaultPrevented).toBe(false);
      }

      expect(spy).not.toHaveBeenCalled();
    });

    it("Escape should hide dropdown and return focus to trigger", () => {
      openDropdown();

      const hideSpy = jest.spyOn(dropdown, "hideDropdown");
      const focusSpy = jest.spyOn(trigger, "focus");

      const event = new KeyboardEvent("keydown", { key: "Escape" });
      trigger.dispatchEvent(event);
      fixture.detectChanges();

      expect(hideSpy).toHaveBeenCalled();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("should set correct ARIA attributes", () => {
      expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(trigger.getAttribute("role")).toBeNull();
      expect(trigger.getAttribute("tabindex")).toBeNull();
    });

    it("takes aria-haspopup from the content role, and an explicit value wins", () => {
      host.role = "menu";
      fixture.detectChanges();

      expect(trigger.getAttribute("aria-haspopup")).toBe("menu");

      fixture.componentInstance.haspopup = "dialog";
      fixture.detectChanges();

      expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    });

    it("only points aria-controls at the panel while it exists", () => {
      expect(trigger.getAttribute("aria-controls")).toBeNull();

      openDropdown();

      expect(trigger.getAttribute("aria-controls")).toBe(
        dropdown.containerId(),
      );
      expect(overlayContainerElement.querySelector("ul")?.id).toBe(
        dropdown.containerId(),
      );

      dropdown.hideDropdown();
      fixture.detectChanges();

      expect(trigger.getAttribute("aria-controls")).toBeNull();
    });
  });

  describe("DropdownTriggerDirective on a wrapping button component", () => {
    let wrappedFixture: ComponentFixture<WrappingButtonHostComponent>;
    let wrappedDropdown: DropdownComponent;
    let wrapperEl: HTMLElement;
    let innerButton: HTMLButtonElement;

    beforeEach(() => {
      wrappedFixture = TestBed.createComponent(WrappingButtonHostComponent);
      wrappedFixture.detectChanges();

      wrappedDropdown = wrappedFixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      wrapperEl = wrappedFixture.nativeElement.querySelector(
        "[tedi-dropdown-trigger]",
      ) as HTMLElement;
      innerButton = wrapperEl.querySelector("button") as HTMLButtonElement;
    });

    it("applies ARIA/role/tabindex to the inner button, not the wrapper", () => {
      expect(wrapperEl.tagName).toBe("APP-BUTTON");

      expect(innerButton.getAttribute("aria-haspopup")).toBe("menu");
      expect(innerButton.getAttribute("aria-expanded")).toBe("false");
      expect(innerButton.getAttribute("id")).toBe(
        `${wrappedDropdown.containerId()}_trigger`,
      );

      expect(innerButton.getAttribute("role")).toBeNull();
      expect(innerButton.getAttribute("tabindex")).toBeNull();
    });

    it("leaves Enter from an element other than the inner button alone", () => {
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
      });
      wrapperEl.dispatchEvent(event);
      wrappedFixture.detectChanges();

      expect(event.defaultPrevented).toBe(false);
      expect(wrappedDropdown.isOpen()).toBe(false);
    });

    it("does not turn the wrapper into a second tab stop", () => {
      expect(wrapperEl.getAttribute("role")).toBeNull();
      expect(wrapperEl.getAttribute("tabindex")).toBeNull();
      expect(wrapperEl.getAttribute("aria-expanded")).toBeNull();
    });

    it("keeps aria-expanded in sync on the inner button", () => {
      wrappedDropdown.showDropdown();
      wrappedFixture.detectChanges();
      expect(innerButton.getAttribute("aria-expanded")).toBe("true");

      wrappedDropdown.hideDropdown();
      wrappedFixture.detectChanges();
      expect(innerButton.getAttribute("aria-expanded")).toBe("false");
    });

    it("focus() targets the inner button", () => {
      const focusSpy = jest.spyOn(innerButton, "focus");

      wrappedDropdown.dropdownTrigger().focus();

      expect(focusSpy).toHaveBeenCalled();
    });
  });

  describe("DropdownTriggerDirective on a non-button host", () => {
    let nbFixture: ComponentFixture<NonButtonTriggerHostComponent>;

    beforeEach(() => {
      nbFixture = TestBed.createComponent(NonButtonTriggerHostComponent);
      nbFixture.detectChanges();
    });

    const el = (id: string) =>
      nbFixture.nativeElement.querySelector(
        `[data-testid="${id}"]`,
      ) as HTMLElement;

    const dropdownOf = (id: string) =>
      nbFixture.debugElement
        .queryAll(By.directive(DropdownComponent))
        .map((d) => d.componentInstance as DropdownComponent)
        .find((d) => d.dropdownTrigger().host.nativeElement === el(id))!;

    const press = (target: HTMLElement, type: string, key: string) => {
      const event = new KeyboardEvent(type, {
        key,
        bubbles: true,
        cancelable: true,
      });
      target.dispatchEvent(event);
      nbFixture.detectChanges();
      return event;
    };

    afterEach(() => {
      nbFixture.debugElement
        .queryAll(By.directive(DropdownComponent))
        .forEach((d) =>
          (d.componentInstance as DropdownComponent).hideDropdown(),
        );
    });

    describe("checkbox", () => {
      it("keeps its native checkbox semantics", () => {
        const checkbox = el("checkbox");

        expect(checkbox.getAttribute("role")).toBeNull();
        expect(checkbox.getAttribute("tabindex")).toBeNull();
        expect(checkbox.getAttribute("aria-haspopup")).toBe("menu");
        expect(checkbox.getAttribute("aria-expanded")).toBe("false");
      });

      it("handles Enter and prevents its native action", () => {
        const checkbox = el("checkbox");
        const dropdown = dropdownOf("checkbox");

        const event = press(checkbox, "keydown", "Enter");

        expect(event.defaultPrevented).toBe(true);
        expect(dropdown.isOpen()).toBe(true);
        expect(checkbox.getAttribute("aria-expanded")).toBe("true");

        press(checkbox, "keydown", "Enter");
        expect(dropdown.isOpen()).toBe(false);
      });

      it("leaves Space to the checkbox and opens on click", () => {
        const checkbox = el("checkbox") as HTMLInputElement;
        const dropdown = dropdownOf("checkbox");

        const event = press(checkbox, "keydown", " ");
        press(checkbox, "keyup", " ");

        expect(event.defaultPrevented).toBe(false);
        expect(dropdown.isOpen()).toBe(false);

        checkbox.click();
        nbFixture.detectChanges();

        expect(dropdown.isOpen()).toBe(true);
        expect(checkbox.checked).toBe(false);
      });
    });

    describe("generic element", () => {
      it("gets button semantics", () => {
        expect(el("generic").getAttribute("role")).toBe("button");
        expect(el("generic").getAttribute("tabindex")).toBe("0");
      });

      it("Enter toggles the dropdown", () => {
        const dropdown = dropdownOf("generic");

        press(el("generic"), "keydown", "Enter");
        expect(dropdown.isOpen()).toBe(true);

        press(el("generic"), "keydown", "Enter");
        expect(dropdown.isOpen()).toBe(false);
      });

      it("Space toggles the dropdown on keyup, like a native button", () => {
        const dropdown = dropdownOf("generic");

        const event = press(el("generic"), "keydown", " ");
        expect(event.defaultPrevented).toBe(true);
        expect(dropdown.isOpen()).toBe(false);

        press(el("generic"), "keyup", " ");
        expect(dropdown.isOpen()).toBe(true);
      });

      it("ignores the keyup of a Space press that started elsewhere", () => {
        const dropdown = dropdownOf("generic");

        press(el("generic"), "keyup", " ");

        expect(dropdown.isOpen()).toBe(false);
      });

      it("does not activate when Space is released on a child", () => {
        const trigger = el("generic");
        const child = document.createElement("span");
        trigger.append(child);

        press(trigger, "keydown", " ");
        press(child, "keyup", " ");

        expect(dropdownOf("generic").isOpen()).toBe(false);
      });

      it("forgets a Space press when focus leaves the trigger", () => {
        const trigger = el("generic");

        press(trigger, "keydown", " ");
        trigger.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
        press(trigger, "keyup", " ");

        expect(dropdownOf("generic").isOpen()).toBe(false);
      });
    });

    it("keeps a role and tabindex the consumer set", () => {
      expect(el("custom-role").getAttribute("role")).toBe("checkbox");
      expect(el("custom-role").getAttribute("tabindex")).toBe("-1");
    });

    it("leaves Enter and Space to a text field", () => {
      const input = el("text");
      const dropdown = dropdownOf("text");

      expect(input.getAttribute("role")).toBeNull();

      const enter = press(input, "keydown", "Enter");
      const space = press(input, "keydown", " ");
      press(input, "keyup", " ");

      expect(enter.defaultPrevented).toBe(false);
      expect(space.defaultPrevented).toBe(false);
      expect(dropdown.isOpen()).toBe(false);
    });
  });

  describe("interactiveContent items", () => {
    let interactiveFixture: ComponentFixture<InteractiveContentHostComponent>;
    let interactiveDropdown: DropdownComponent;
    let links: HTMLAnchorElement[];
    let itemEls: HTMLLIElement[];

    beforeEach(() => {
      interactiveFixture = TestBed.createComponent(
        InteractiveContentHostComponent,
      );
      interactiveFixture.detectChanges();

      interactiveDropdown = interactiveFixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      interactiveDropdown.showDropdown();
      interactiveFixture.detectChanges();

      itemEls = Array.from(
        overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
      ) as HTMLLIElement[];
      links = itemEls.map((el) => el.querySelector("a") as HTMLAnchorElement);
    });

    afterEach(() => {
      interactiveDropdown.hideDropdown();
    });

    it("exposes the item role on the link and leaves the li presentational", () => {
      itemEls.forEach((el) => {
        expect(el.getAttribute("role")).toBe("none");
        expect(el.getAttribute("tabindex")).toBeNull();
      });

      links.forEach((link) =>
        expect(link.getAttribute("role")).toBe("menuitem"),
      );
      expect(links[2].getAttribute("aria-disabled")).toBe("true");
      expect(links[0].getAttribute("aria-disabled")).toBeNull();
    });

    it("keeps the roving tabindex on the links", () => {
      expect(links.map((link) => link.getAttribute("tabindex"))).toEqual([
        "0",
        "-1",
        "-1",
      ]);

      interactiveDropdown.focusNextItem(itemEls[0]);
      interactiveFixture.detectChanges();

      expect(links.map((link) => link.getAttribute("tabindex"))).toEqual([
        "-1",
        "0",
        "-1",
      ]);
      expect(document.activeElement).toBe(links[1]);
    });

    it("keydown: Enter is left to the link so it navigates", () => {
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
      });
      links[0].dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
    });

    it("keydown: Space activates the link", () => {
      const clickSpy = jest.spyOn(links[0], "click");
      const event = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
        cancelable: true,
      });
      links[0].dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(clickSpy).toHaveBeenCalled();
    });

    it("prevents activation of a disabled item's link", () => {
      const event = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      });
      links[2].dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(interactiveDropdown.isOpen()).toBe(true);
    });

    it("stops a disabled item's click before target-level handlers run", () => {
      const targetHandler = jest.fn();
      links[2].addEventListener("click", targetHandler);

      links[2].dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );

      expect(targetHandler).not.toHaveBeenCalled();

      links[2].removeEventListener("click", targetHandler);
    });

    it("leaves an enabled item's target-level handler alone", () => {
      const targetHandler = jest.fn();
      links[0].addEventListener("click", targetHandler);

      links[0].dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );

      expect(targetHandler).toHaveBeenCalled();

      links[0].removeEventListener("click", targetHandler);
    });
  });

  describe("interactiveContent items in a listbox", () => {
    let listboxFixture: ComponentFixture<InteractiveListboxHostComponent>;
    let listboxDropdown: DropdownComponent;

    beforeEach(() => {
      listboxFixture = TestBed.createComponent(InteractiveListboxHostComponent);
      listboxFixture.detectChanges();

      listboxDropdown = listboxFixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      listboxDropdown.showDropdown();
      listboxFixture.detectChanges();
    });

    afterEach(() => {
      listboxDropdown.hideDropdown();
    });

    it("moves the option selection contract onto the control", () => {
      const itemEls = Array.from(
        overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
      ) as HTMLLIElement[];
      const optionLinks = itemEls.map(
        (el) => el.querySelector("a") as HTMLAnchorElement,
      );

      itemEls.forEach((el) => {
        expect(el.getAttribute("role")).toBe("none");
        expect(el.getAttribute("aria-selected")).toBeNull();
      });

      optionLinks.forEach((link) =>
        expect(link.getAttribute("role")).toBe("option"),
      );
      expect(optionLinks[0].getAttribute("aria-selected")).toBe("false");
      expect(optionLinks[1].getAttribute("aria-selected")).toBe("true");
    });
  });

  describe('dropdownRole="list"', () => {
    let listFixture: ComponentFixture<ListRoleHostComponent>;
    let listDropdown: DropdownComponent;
    let listTrigger: HTMLButtonElement;
    let listEl: HTMLUListElement;
    let links: HTMLAnchorElement[];
    let itemEls: HTMLLIElement[];
    let after: HTMLButtonElement;

    const open = () => {
      listDropdown.showDropdown();
      listFixture.detectChanges();

      itemEls = Array.from(
        listFixture.nativeElement.querySelectorAll("li[tedi-dropdown-item]"),
      ) as HTMLLIElement[];
      links = itemEls.map((el) => el.querySelector("a") as HTMLAnchorElement);
      listEl = listFixture.nativeElement.querySelector(
        "ul",
      ) as HTMLUListElement;
    };

    const keydown = (el: HTMLElement, init: KeyboardEventInit) =>
      el.dispatchEvent(
        new KeyboardEvent("keydown", {
          bubbles: true,
          cancelable: true,
          ...init,
        }),
      );

    beforeEach(() => {
      listFixture = TestBed.createComponent(ListRoleHostComponent);
      listFixture.detectChanges();
      document.body.appendChild(listFixture.nativeElement);

      after = document.createElement("button");
      document.body.appendChild(after);

      listDropdown = listFixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;
      listTrigger = listFixture.nativeElement.querySelector(
        "[tedi-dropdown-trigger]",
      ) as HTMLButtonElement;
    });

    afterEach(() => {
      listDropdown.hideDropdown();
      after.remove();
      listFixture.nativeElement.remove();
    });

    it.each(["ArrowDown", "ArrowUp"])(
      "leaves %s on the trigger to the browser",
      (key) => {
        const event = new KeyboardEvent("keydown", {
          key,
          bubbles: true,
          cancelable: true,
        });
        listTrigger.dispatchEvent(event);

        expect(event.defaultPrevented).toBe(false);
        expect(listDropdown.isOpen()).toBe(false);
      },
    );

    it("exposes the panel as a plain list that the trigger points at", () => {
      expect(listTrigger.getAttribute("aria-haspopup")).toBeNull();
      expect(listTrigger.getAttribute("aria-controls")).toBeNull();

      open();

      expect(listEl.getAttribute("role")).toBe("list");
      expect(listEl.id).toBe(listDropdown.containerId());
      expect(listEl.getAttribute("aria-labelledby")).toBe(listTrigger.id);
      expect(listTrigger.getAttribute("aria-controls")).toBe(listEl.id);
      expect(listTrigger.getAttribute("aria-expanded")).toBe("true");
    });

    it("leaves the items and their links free of widget semantics", () => {
      open();

      itemEls.forEach((el) => {
        expect(el.getAttribute("role")).toBeNull();
        expect(el.getAttribute("tabindex")).toBeNull();
        expect(el.getAttribute("aria-selected")).toBeNull();
        expect(el.getAttribute("aria-disabled")).toBeNull();
      });

      links.forEach((link) => {
        expect(link.getAttribute("role")).toBeNull();
        expect(link.getAttribute("tabindex")).toBeNull();
        expect(link.getAttribute("aria-selected")).toBeNull();
      });

      expect(links[2].getAttribute("aria-disabled")).toBe("true");
      expect(links[0].getAttribute("aria-disabled")).toBeNull();
    });

    it("moves focus to the first link when it opens", fakeAsync(() => {
      listTrigger.focus();
      open();
      tick();

      expect(document.activeElement).toBe(links[0]);
      expect(listDropdown.isOpen()).toBe(true);
    }));

    it("leaves the arrow keys alone instead of opening and navigating items", () => {
      listTrigger.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowDown",
        bubbles: true,
        cancelable: true,
      });
      listTrigger.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(listDropdown.isOpen()).toBe(false);
      expect(document.activeElement).toBe(listTrigger);
    });

    // A mobile screen reader walks the page in DOM order and sends no Tab key,
    // so a panel at the end of the body is reached after the whole page rather
    // than after the trigger.
    it("renders the panel where the dropdown sits in the DOM", () => {
      open();

      expect(listFixture.nativeElement.contains(listEl)).toBe(true);
      expect(overlayContainerElement.contains(listEl)).toBe(false);
    });

    it("places the links between the trigger and the rest of the page", () => {
      open();

      const focusable = getFocusableElements(document.body);
      const from = focusable.indexOf(listTrigger);

      expect(focusable.slice(from, from + 5)).toEqual([
        listTrigger,
        links[0],
        links[1],
        links[2],
        after,
      ]);
    });

    it("leaves Tab to the browser at both ends of the list", () => {
      open();
      links[0].focus();
      expect(keydown(links[0], { key: "Tab", shiftKey: true })).toBe(true);

      links[2].focus();
      expect(keydown(links[2], { key: "Tab" })).toBe(true);
      expect(listDropdown.isOpen()).toBe(true);
    });

    it("closes once focus lands past the panel", () => {
      open();
      links[2].focus();

      after.focus();

      expect(listDropdown.isOpen()).toBe(false);
    });

    it("Escape closes the list and returns focus to the trigger", () => {
      open();
      links[1].focus();

      expect(keydown(links[1], { key: "Escape" })).toBe(false);

      expect(listDropdown.isOpen()).toBe(false);
      expect(document.activeElement).toBe(listTrigger);
    });

    it("leaves Enter and Space to the link", () => {
      open();
      links[0].focus();

      expect(keydown(links[0], { key: "Enter" })).toBe(true);
      expect(keydown(links[0], { key: " " })).toBe(true);
    });

    it("closes when a link is activated", () => {
      open();

      links[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));

      expect(listDropdown.isOpen()).toBe(false);
    });

    it("blocks activation of a disabled item's link", () => {
      open();

      const event = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      });
      links[2].dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(listDropdown.isOpen()).toBe(true);
    });
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [width]="width" [maxHeight]="maxHeight">
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content>
        <li tedi-dropdown-item>Parent</li>
        <li tedi-dropdown-item [indent]="indent">Child</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class SizingHostComponent {
  width: DropdownWidth = "auto";
  maxHeight?: number | string;
  indent?: number = 1;
}

describe("DropdownComponent sizing", () => {
  let fixture: ComponentFixture<SizingHostComponent>;
  let dropdown: DropdownComponent;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [SizingHostComponent] });
    fixture = TestBed.createComponent(SizingHostComponent);
    overlayContainerElement =
      TestBed.inject(OverlayContainer).getContainerElement();
    fixture.detectChanges();
    dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
  });

  afterEach(() => {
    dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });

  const open = () => {
    dropdown.showDropdown();
    fixture.detectChanges();
  };

  const getPanel = () =>
    overlayContainerElement.querySelector(
      ".tedi-dropdown__panel",
    ) as HTMLElement;

  const getItems = () =>
    Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ) as HTMLLIElement[];

  it("leaves the panel sized by content when width is auto", () => {
    open();

    expect(getPanel().style.width).toBe("");
    expect(
      getPanel().classList.contains("tedi-dropdown__panel--fixed-width"),
    ).toBe(false);
  });

  it.each([
    [320, "320px"],
    ["320", "320px"],
    ["20rem", "20rem"],
  ])("sets an explicit panel width for %p", (width, expected) => {
    fixture.componentInstance.width = width;
    fixture.detectChanges();
    open();

    expect(getPanel().style.width).toBe(expected);
    expect(
      getPanel().classList.contains("tedi-dropdown__panel--fixed-width"),
    ).toBe(true);
  });

  it("matches the trigger width when width is trigger", () => {
    fixture.componentInstance.width = "trigger";
    fixture.detectChanges();
    const trigger = fixture.nativeElement.querySelector(
      "[tedi-dropdown-trigger]",
    ) as HTMLElement;
    Object.defineProperty(trigger, "offsetWidth", { value: 150 });
    open();

    expect(getPanel().style.width).toBe("150px");
  });

  it("treats an unset bound width as auto", () => {
    fixture.componentInstance.width = undefined as unknown as DropdownWidth;
    fixture.detectChanges();

    expect(() => open()).not.toThrow();
    expect(getPanel().style.width).toBe("");
  });

  it("leaves the panel height unrestricted by default", () => {
    open();

    expect(
      getPanel().classList.contains("tedi-dropdown__panel--max-height"),
    ).toBe(false);
    expect(
      getPanel().style.getPropertyValue("--_tedi-dropdown-max-height"),
    ).toBe("");
  });

  it.each([
    [240, "240px"],
    ["240", "240px"],
    ["20rem", "20rem"],
  ])("limits the items' height for %p", (maxHeight, expected) => {
    fixture.componentInstance.maxHeight = maxHeight;
    fixture.detectChanges();
    open();

    expect(
      getPanel().classList.contains("tedi-dropdown__panel--max-height"),
    ).toBe(true);
    expect(
      getPanel().style.getPropertyValue("--_tedi-dropdown-max-height"),
    ).toBe(expected);
  });

  it("indents an item by its level", () => {
    open();
    const [parent, child] = getItems();

    expect(child.classList.contains("tedi-dropdown-item--indent")).toBe(true);
    expect(child.style.getPropertyValue("--_tedi-dropdown-item-indent")).toBe(
      "calc(1 * var(--_tedi-dropdown-indent-step))",
    );
    expect(parent.classList.contains("tedi-dropdown-item--indent")).toBe(false);
  });

  it.each([0, undefined])("does not indent for %p", (indent) => {
    fixture.componentInstance.indent = indent;
    fixture.detectChanges();
    open();

    expect(getItems()[1].classList.contains("tedi-dropdown-item--indent")).toBe(
      false,
    );
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content [variant]="variant">
        <li tedi-dropdown-item>Parent</li>
        <li tedi-dropdown-item [indent]="1">Child</li>
        <li tedi-dropdown-item>Plain</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class TreeHostComponent {
  variant: DropdownVariant = "tree";
}

describe("DropdownComponent tree variant", () => {
  let fixture: ComponentFixture<TreeHostComponent>;
  let dropdown: DropdownComponent;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TreeHostComponent] });
    fixture = TestBed.createComponent(TreeHostComponent);
    overlayContainerElement =
      TestBed.inject(OverlayContainer).getContainerElement();
    fixture.detectChanges();
    dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
  });

  afterEach(() => {
    dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });

  const openAndGetItems = () => {
    dropdown.showDropdown();
    fixture.detectChanges();
    return Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ) as HTMLLIElement[];
  };

  it("marks only indented items as tree items", () => {
    const [parent, child, plain] = openAndGetItems();

    expect(parent.classList).not.toContain("tedi-dropdown-item--tree-item");
    expect(child.classList).toContain("tedi-dropdown-item--tree-item");
    expect(plain.classList).not.toContain("tedi-dropdown-item--tree-item");
  });

  it("adds no tree classes outside the tree variant", () => {
    fixture.componentInstance.variant = "default";
    fixture.detectChanges();
    const [, child] = openAndGetItems();

    expect(child.classList).not.toContain("tedi-dropdown-item--tree-item");
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [value]="value">
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content dropdownRole="listbox">
        <li tedi-dropdown-item>No value</li>
        <li tedi-dropdown-item value="a">Item A</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class SelectionHostComponent {
  value?: string;
}

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content dropdownRole="listbox">
        <li tedi-dropdown-item value="a">Item A</li>
        <li tedi-dropdown-item>No value</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class UnsetValueHostComponent {}

describe("DropdownItemComponent selection", () => {
  let fixture: ComponentFixture<SelectionHostComponent>;
  let dropdown: DropdownComponent;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [SelectionHostComponent] });
    fixture = TestBed.createComponent(SelectionHostComponent);
    overlayContainerElement =
      TestBed.inject(OverlayContainer).getContainerElement();
    fixture.detectChanges();
    dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
  });

  afterEach(() => {
    dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });

  const openAndGetSelected = () => {
    dropdown.showDropdown();
    fixture.detectChanges();
    return Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ).map((li) => li.getAttribute("aria-selected"));
  };

  it("selects nothing when neither the dropdown nor the items have a value", () => {
    expect(openAndGetSelected()).toEqual(["false", "false"]);
  });

  it("never selects an item without a value", () => {
    fixture.componentInstance.value = "a";
    fixture.detectChanges();

    expect(openAndGetSelected()).toEqual(["false", "true"]);
  });

  it("starts on the first item, not a value-less one, when no value is set", () => {
    const unsetFixture = TestBed.createComponent(UnsetValueHostComponent);
    unsetFixture.detectChanges();
    const unsetDropdown = unsetFixture.debugElement.query(
      By.directive(DropdownComponent),
    ).componentInstance as DropdownComponent;

    unsetDropdown.showDropdown();
    unsetFixture.detectChanges();

    const tabindexes = Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ).map((li) => li.getAttribute("tabindex"));
    unsetDropdown.hideDropdown();

    expect(tabindexes).toEqual(["0", "-1"]);
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>

      <tedi-dropdown-content [dropdownRole]="role">
        <li tedi-dropdown-item>
          <tedi-option-content type="checkbox" [selected]="true">
            Checked
          </tedi-option-content>
        </li>
        <li tedi-dropdown-item>
          <tedi-option-content type="checkbox">Unchecked</tedi-option-content>
        </li>
        <li tedi-dropdown-item>
          <tedi-option-content type="checkbox" [indeterminate]="true">
            Mixed
          </tedi-option-content>
        </li>
        <li tedi-dropdown-item>
          <tedi-option-content type="radio" [selected]="true">
            Radio
          </tedi-option-content>
        </li>
        <li tedi-dropdown-item>Plain</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
    OptionContentComponent,
  ],
})
class CheckableHostComponent {
  role: DropdownRole = "menu";
}

describe("DropdownItemComponent checkable state", () => {
  let fixture: ComponentFixture<CheckableHostComponent>;
  let dropdown: DropdownComponent;
  let overlayContainerElement: HTMLElement;

  const open = (role: DropdownRole) => {
    fixture = TestBed.createComponent(CheckableHostComponent);
    fixture.componentInstance.role = role;
    fixture.detectChanges();
    overlayContainerElement =
      TestBed.inject(OverlayContainer).getContainerElement();
    dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
    dropdown.showDropdown();
    fixture.detectChanges();
  };

  const getItems = () =>
    Array.from(
      overlayContainerElement.querySelectorAll("li[tedi-dropdown-item]"),
    ) as HTMLLIElement[];

  afterEach(() => {
    dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });

  it("announces checkbox and radio items in a menu as checkable", () => {
    open("menu");
    const [checked, unchecked, mixed, radio, plain] = getItems();

    expect(checked.getAttribute("role")).toBe("menuitemcheckbox");
    expect(checked.getAttribute("aria-checked")).toBe("true");
    expect(unchecked.getAttribute("aria-checked")).toBe("false");
    expect(mixed.getAttribute("aria-checked")).toBe("mixed");
    expect(radio.getAttribute("role")).toBe("menuitemradio");
    expect(radio.getAttribute("aria-checked")).toBe("true");
    expect(plain.getAttribute("role")).toBe("menuitem");
    expect(plain.getAttribute("aria-checked")).toBeNull();
  });

  it("uses the checkbox state for options in a multiselectable listbox", () => {
    open("listbox");
    const [checked, unchecked] = getItems();

    expect(
      overlayContainerElement
        .querySelector('[role="listbox"]')
        ?.getAttribute("aria-multiselectable"),
    ).toBe("true");
    expect(checked.getAttribute("role")).toBe("option");
    expect(checked.getAttribute("aria-selected")).toBe("true");
    expect(checked.getAttribute("aria-checked")).toBeNull();
    expect(unchecked.getAttribute("aria-selected")).toBe("false");
  });

  it("adds no state in a plain list", () => {
    open("list");
    const host = fixture.nativeElement as HTMLElement;
    const checked = host.querySelector("li[tedi-dropdown-item]") as HTMLElement;

    expect(checked.getAttribute("role")).toBeNull();
    expect(checked.getAttribute("aria-checked")).toBeNull();
    expect(
      host
        .querySelector(".tedi-dropdown-content__list")
        ?.getAttribute("aria-multiselectable"),
    ).toBeNull();
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [position]="position" [preventOverflow]="preventOverflow">
      <button tedi-dropdown-trigger>Trigger</button>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Item</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class PositionHostComponent {
  preventOverflow = true;
  position: DropdownPosition = "bottom-start";
}

describe("DropdownComponent overlay positions", () => {
  it.each([
    [true, true],
    [false, false],
  ])(
    "uses fallback positions only when preventOverflow is %p",
    (preventOverflow, hasFallbacks) => {
      TestBed.configureTestingModule({ imports: [PositionHostComponent] });
      const fixture = TestBed.createComponent(PositionHostComponent);
      fixture.componentInstance.position = "right";
      fixture.componentInstance.preventOverflow = preventOverflow;
      fixture.detectChanges();
      const dropdown = fixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      expect(dropdown.overlayPositions().length > 1).toBe(hasFallbacks);
    },
  );

  it.each([
    ["bottom-start", undefined, 4],
    ["top-start", undefined, -4],
    ["right", 4, undefined],
    ["left", -4, undefined],
  ] as const)(
    "offsets %p by the gap on its own axis only",
    (position, offsetX, offsetY) => {
      TestBed.configureTestingModule({ imports: [PositionHostComponent] });
      const fixture = TestBed.createComponent(PositionHostComponent);
      fixture.componentInstance.position = position;
      fixture.detectChanges();
      const dropdown = fixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      const [primary] = dropdown.overlayPositions();

      expect(primary.offsetX || undefined).toBe(offsetX);
      expect(primary.offsetY || undefined).toBe(offsetY);
    },
  );

  it.each([
    [true, 1],
    [false, 0],
  ])(
    "keeps the panel inside the visible width when preventOverflow is %p",
    (preventOverflow, calls) => {
      const attach = jest.spyOn(HorizontalPushHandler.prototype, "attach");
      TestBed.configureTestingModule({ imports: [PositionHostComponent] });
      const fixture = TestBed.createComponent(PositionHostComponent);
      fixture.componentInstance.preventOverflow = preventOverflow;
      fixture.detectChanges();
      const dropdown = fixture.debugElement.query(
        By.directive(DropdownComponent),
      ).componentInstance as DropdownComponent;

      dropdown.showDropdown();
      fixture.detectChanges();

      expect(attach).toHaveBeenCalledTimes(calls);
      dropdown.hideDropdown();
      attach.mockRestore();
    },
  );

  it("reads the gap from the gutter token on open", () => {
    TestBed.configureTestingModule({ imports: [PositionHostComponent] });
    const fixture = TestBed.createComponent(PositionHostComponent);
    fixture.detectChanges();
    const debugEl = fixture.debugElement.query(By.directive(DropdownComponent));
    const dropdown = debugEl.componentInstance as DropdownComponent;
    const realGetComputedStyle = window.getComputedStyle.bind(window);
    const spy = jest
      .spyOn(window, "getComputedStyle")
      .mockImplementation((el, pseudo) => {
        const style = realGetComputedStyle(el, pseudo);
        if (el !== debugEl.nativeElement) return style;
        return {
          ...style,
          getPropertyValue: (name: string) =>
            name === "--_tedi-dropdown-gutter" ? " 0.5rem" : "",
        } as CSSStyleDeclaration;
      });

    expect(dropdown.overlayPositions()[0].offsetY).toBe(4);

    dropdown.showDropdown();
    fixture.detectChanges();

    expect(dropdown.overlayPositions()[0].offsetY).toBe(8);
    dropdown.hideDropdown();
    spy.mockRestore();
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown>
      <button tedi-dropdown-trigger>Trigger</button>
      <tedi-dropdown-content dropdownRole="menu">
        <li
          tedi-dropdown-item
          [closeOnSelect]="false"
          (itemSelect)="selected = selected + 1"
        >
          Keep open
        </li>
      </tedi-dropdown-content>
    </tedi-dropdown>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class KeepOpenHostComponent {
  selected = 0;
}

describe("DropdownItemComponent closeOnSelect", () => {
  it("emits itemSelect and keeps the dropdown open when closeOnSelect is false", () => {
    TestBed.configureTestingModule({ imports: [KeepOpenHostComponent] });
    const fixture = TestBed.createComponent(KeepOpenHostComponent);
    fixture.detectChanges();
    const dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
    const overlayContainerElement =
      TestBed.inject(OverlayContainer).getContainerElement();

    dropdown.showDropdown();
    fixture.detectChanges();
    (
      overlayContainerElement.querySelector(
        "li[tedi-dropdown-item]",
      ) as HTMLLIElement
    ).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selected).toBe(1);
    expect(dropdown.isOpen()).toBe(true);

    dropdown.hideDropdown();
    overlayContainerElement.innerHTML = "";
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [open]="open" (openChange)="changes.push($event)">
      <button tedi-dropdown-trigger>Trigger</button>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Item A</li>
        <li tedi-dropdown-item>Item B</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
    <button class="outside">Outside</button>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class ControlledHostComponent {
  open?: boolean = true;
  changes: boolean[] = [];
}

describe("DropdownComponent controlled open", () => {
  let fixture: ComponentFixture<ControlledHostComponent>;
  let host: ControlledHostComponent;
  let dropdown: DropdownComponent;

  const getTrigger = () =>
    fixture.nativeElement.querySelector(
      "[tedi-dropdown-trigger]",
    ) as HTMLButtonElement;

  beforeEach(() => {
    jest.useFakeTimers();
    TestBed.configureTestingModule({ imports: [ControlledHostComponent] });
    fixture = TestBed.createComponent(ControlledHostComponent);
    host = fixture.componentInstance;
  });

  afterEach(() => {
    host.open = undefined;
    fixture.detectChanges();
    dropdown?.hideDropdown();
    jest.useRealTimers();
    TestBed.inject(OverlayContainer).getContainerElement().innerHTML = "";
  });

  const init = () => {
    fixture.detectChanges();
    dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;
  };

  it("opens from the open input without taking focus", () => {
    const outside = fixture.nativeElement.querySelector(
      ".outside",
    ) as HTMLButtonElement;
    outside.focus();

    init();
    jest.runAllTimers();

    expect(dropdown.isOpen()).toBe(true);
    expect(document.activeElement).toBe(outside);
    expect(host.changes).toEqual([]);
  });

  it("stays open on close requests and emits openChange(false)", () => {
    init();

    dropdown.onOutsideClick(new MouseEvent("click"));
    fixture.nativeElement.querySelector(".outside").focus();
    dropdown.hideDropdown();
    fixture.detectChanges();

    expect(dropdown.isOpen()).toBe(true);
    // Outside click, focus leaving and hideDropdown() each request a close.
    expect(host.changes).toEqual([false, false, false]);
  });

  it("requests a close once when Tab moves focus out", () => {
    init();

    dropdown.tabOutOfDropdown(false);

    expect(document.activeElement).toBe(
      fixture.nativeElement.querySelector(".outside"),
    );
    expect(host.changes).toEqual([false]);
  });

  it("closes and reopens when the open input changes", () => {
    init();

    host.open = false;
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(false);

    host.open = true;
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(true);
  });

  it("only requests opening on a trigger click, then focuses once opened", () => {
    host.open = false;
    init();

    getTrigger().click();
    fixture.detectChanges();

    expect(host.changes).toEqual([true]);
    expect(dropdown.isOpen()).toBe(false);

    host.open = true;
    fixture.detectChanges();
    jest.runAllTimers();

    const items = TestBed.inject(OverlayContainer)
      .getContainerElement()
      .querySelectorAll("li[tedi-dropdown-item]");
    expect(dropdown.isOpen()).toBe(true);
    expect(document.activeElement).toBe(items[0]);
  });

  it("repositions a panel opened through the open input once fonts load", async () => {
    let fontsLoaded!: () => void;
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: new Promise<void>((resolve) => (fontsLoaded = resolve)) },
    });
    const update = jest.spyOn(OverlayRef.prototype, "updatePosition");
    init();
    TestBed.inject(ApplicationRef).tick();
    const calls = update.mock.calls.length;

    fontsLoaded();
    await Promise.resolve();

    expect(update).toHaveBeenCalledTimes(calls + 1);
    update.mockRestore();
    delete (document as { fonts?: unknown }).fonts;
  });

  it("measures the trigger again once fonts load", async () => {
    let fontsLoaded!: () => void;
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: new Promise<void>((resolve) => (fontsLoaded = resolve)) },
    });
    init();
    TestBed.inject(ApplicationRef).tick();
    Object.defineProperty(getTrigger(), "offsetWidth", { value: 192 });

    fontsLoaded();
    await Promise.resolve();

    expect(dropdown.triggerWidth()).toBe(192);
    delete (document as { fonts?: unknown }).fonts;
  });

  it("emits openChange in uncontrolled use", () => {
    host.open = undefined;
    init();

    dropdown.showDropdown();
    fixture.detectChanges();
    dropdown.hideDropdown();
    fixture.detectChanges();

    expect(dropdown.isOpen()).toBe(false);
    expect(host.changes).toEqual([true, false]);
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-dropdown [defaultOpen]="true" (openChange)="changes.push($event)">
      <button tedi-dropdown-trigger>Trigger</button>
      <tedi-dropdown-content dropdownRole="menu">
        <li tedi-dropdown-item>Item A</li>
      </tedi-dropdown-content>
    </tedi-dropdown>
    <button class="outside">Outside</button>
  `,
  imports: [
    DropdownComponent,
    DropdownTriggerDirective,
    DropdownContentComponent,
    DropdownItemComponent,
  ],
})
class DefaultOpenHostComponent {
  changes: boolean[] = [];
}

describe("DropdownComponent defaultOpen", () => {
  afterEach(() => {
    jest.useRealTimers();
    TestBed.inject(OverlayContainer).getContainerElement().innerHTML = "";
  });

  it("starts open without taking focus, then closes and reopens as usual", () => {
    jest.useFakeTimers();
    TestBed.configureTestingModule({ imports: [DefaultOpenHostComponent] });
    const fixture = TestBed.createComponent(DefaultOpenHostComponent);
    const outside = fixture.nativeElement.querySelector(
      ".outside",
    ) as HTMLButtonElement;
    outside.focus();
    fixture.detectChanges();
    jest.runAllTimers();
    const dropdown = fixture.debugElement.query(By.directive(DropdownComponent))
      .componentInstance as DropdownComponent;

    expect(dropdown.isOpen()).toBe(true);
    expect(document.activeElement).toBe(outside);
    expect(fixture.componentInstance.changes).toEqual([]);

    dropdown.hideDropdown();
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(false);

    dropdown.showDropdown();
    fixture.detectChanges();
    expect(dropdown.isOpen()).toBe(true);
    expect(fixture.componentInstance.changes).toEqual([false, true]);
    dropdown.hideDropdown();
  });
});
