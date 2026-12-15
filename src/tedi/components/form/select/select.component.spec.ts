/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, computed } from "@angular/core";
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { FormControl, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { By } from "@angular/platform-browser";
import {
  CdkConnectedOverlay,
  FlexibleConnectedPositionStrategy,
  OverlayContainer,
} from "@angular/cdk/overlay";
import {
  SelectComponent,
  SelectInputSize,
  SelectOption,
  SpecialOptionControls,
} from "./select.component";
import {
  SelectOptionTemplateDirective,
  SelectValueTemplateDirective,
  SelectTooltipTemplateDirective,
} from "./select-templates.directive";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { COUNTER_TAG_WIDTH, TAG_GAP } from "../../../utils/tag-overflow.util";
import { InputState } from "../form-field/form-field.component";
import {
  FieldContext,
  TEDI_FIELD_CONTEXT,
} from "../form-field/field-context.token";

@Component({
  standalone: true,
  template: `
    <tedi-select
      [inputId]="inputId"
      [name]="name"
      [label]="label"
      [tooltip]="tooltip"
      [ariaLabelledby]="ariaLabelledby"
      [ariaLabel]="ariaLabel"
      [options]="items"
      [allowMultiple]="allowMultiple"
      [searchable]="searchable"
      [clearable]="clearable"
      [showClearOnInteraction]="showClearOnInteraction"
      [showSelectAll]="showSelectAll"
      [selectableGroups]="selectableGroups"
      [groupBy]="groupBy"
      [virtualScroll]="virtualScroll"
      [virtualItemSize]="virtualItemSize"
      [bindLabel]="bindLabel"
      [bindValue]="bindValue"
      [placeholder]="placeholder"
      [state]="state"
      [feedbackText]="feedbackText"
      [size]="size"
      [required]="required"
      [isTagRemovable]="clearableTags"
      [multiRow]="multiRow"
      [tagEllipsis]="tagEllipsis"
      [dropdownWidthRef]="dropdownWidthRef"
      [dropdownAlign]="dropdownAlign"
      [maxDropdownHeight]="maxDropdownHeight"
      [dropdownType]="dropdownType"
      [hideOnScroll]="hideOnScroll"
      [searchFn]="searchFn"
      [clearSearchOnSelect]="clearSearchOnSelect"
      [formControl]="control"
    >
      @if (useOptionTemplate) {
        <ng-template tediSelectOption let-item let-selected="selected">
          <span class="custom-option"
            >{{ item.name }} -
            {{ selected ? "selected" : "not selected" }}</span
          >
        </ng-template>
      }
      @if (useValueTemplate) {
        <ng-template tediSelectValue let-item>
          <span class="custom-value">{{ item.name }}</span>
        </ng-template>
      }
      @if (useTooltipTemplate) {
        <ng-template tediSelectTooltip>
          <span class="custom-tooltip">Formatted <b>tooltip</b></span>
        </ng-template>
      }
    </tedi-select>
  `,
  imports: [
    SelectComponent,
    SelectOptionTemplateDirective,
    SelectValueTemplateDirective,
    SelectTooltipTemplateDirective,
    ReactiveFormsModule,
  ],
})
class TestHostComponent {
  inputId = "test-select";
  name: string | undefined = undefined;
  label = "Test Label";
  tooltip: string | undefined = undefined;
  ariaLabelledby: string | undefined = undefined;
  ariaLabel: string | undefined = undefined;
  items: unknown[] = ["Option 1", "Option 2", "Option 3"];
  allowMultiple = false;
  searchable = false;
  clearable = true;
  showClearOnInteraction = false;
  showSelectAll = false;
  selectableGroups = false;
  groupBy: string | undefined = undefined;
  virtualScroll = false;
  virtualItemSize: number | undefined = undefined;
  bindLabel = "label";
  bindValue: string | undefined = undefined;
  placeholder = "Select an option...";
  state: InputState = "default";
  feedbackText:
    { text: string; type?: "hint" | "valid" | "error" } | undefined = undefined;
  size: SelectInputSize = "default";
  required = false;
  clearableTags = false;
  multiRow = false;
  tagEllipsis: "start" | "end" | false = false;
  dropdownWidthRef: any = undefined;
  dropdownAlign: "start" | "end" = "start";
  maxDropdownHeight: number | undefined = undefined;
  dropdownType: "menu" | "grid" = "menu";
  hideOnScroll = false;
  searchFn: ((term: string, item: unknown) => boolean) | undefined = undefined;
  clearSearchOnSelect = false;
  useOptionTemplate = false;
  useValueTemplate = false;
  useTooltipTemplate = false;
  control = new FormControl<unknown>(null);
}

describe("SelectComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let select: SelectComponent;
  let hostEl: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    hostEl = fixture.nativeElement;
    fixture.detectChanges();

    const selectDebug = fixture.debugElement.query(
      By.directive(SelectComponent),
    );
    select = selectDebug.componentInstance;
  });

  const getTrigger = () =>
    hostEl.querySelector(".tedi-select__trigger") as HTMLElement;
  const getCombobox = () =>
    hostEl.querySelector(
      '.tedi-select__trigger [role="combobox"]',
    ) as HTMLElement;
  const getSearchInput = () =>
    hostEl.querySelector(".tedi-select__search-input") as HTMLInputElement;
  const getLabel = () => hostEl.querySelector("[tedi-label]") as HTMLElement;
  const getClearButton = () =>
    hostEl.querySelector(".tedi-select__clear") as HTMLButtonElement;
  const getDropdown = () =>
    document.querySelector(".tedi-select__dropdown") as HTMLElement;
  const getOptions = () =>
    Array.from(
      document.querySelectorAll(
        ".tedi-dropdown-item:not(.tedi-select__group-name):not(.tedi-select__no-options)",
      ),
    ) as HTMLElement[];
  const getSelectAllOption = () => {
    const items = document.querySelectorAll(".tedi-dropdown-item");
    return items[0] as HTMLElement;
  };
  const getTags = () =>
    Array.from(hostEl.querySelectorAll("tedi-tag")) as HTMLElement[];

  describe("Initialization", () => {
    it("should create the component", () => {
      expect(select).toBeTruthy();
    });

    it("should apply tedi-select host class", () => {
      const selectEl = fixture.debugElement.query(
        By.directive(SelectComponent),
      ).nativeElement;
      expect(selectEl.classList).toContain("tedi-select");
    });

    it("should render label when provided", () => {
      const label = getLabel();
      expect(label).toBeTruthy();
      expect(label.textContent?.trim()).toBe("Test Label");
    });

    it("should not render label when not provided", () => {
      host.label = "";
      fixture.detectChanges();
      const label = getLabel();
      expect(label).toBeFalsy();
    });

    it("should show placeholder when no value selected", () => {
      const trigger = getTrigger();
      expect(trigger.textContent).toContain("Select an option...");
    });

    it("should show required indicator on label", () => {
      host.required = true;
      fixture.detectChanges();
      const requiredIndicator = hostEl.querySelector(".tedi-label--required");
      expect(requiredIndicator).toBeTruthy();
      expect(requiredIndicator?.textContent).toBe("*");
    });

    it("sets aria-required on the combobox only when required", () => {
      expect(getCombobox().hasAttribute("aria-required")).toBe(false);

      host.required = true;
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-required")).toBe("true");
    });

    it("moves aria-required to the search input when searchable", () => {
      host.required = true;
      host.searchable = true;
      fixture.detectChanges();

      expect(getTrigger().hasAttribute("aria-required")).toBe(false);
      expect(getSearchInput().getAttribute("aria-required")).toBe("true");
    });

    it("sets aria-required on the search input of a searchable multiselect", () => {
      host.required = true;
      host.searchable = true;
      host.allowMultiple = true;
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();

      expect(getSearchInput().getAttribute("aria-required")).toBe("true");
    });

    it("should apply small size class", () => {
      host.size = "small";
      fixture.detectChanges();
      const trigger = getTrigger();
      expect(trigger.classList).toContain("tedi-input--small");
    });

    it("should apply error state class", () => {
      host.state = "error";
      fixture.detectChanges();
      const trigger = getTrigger();
      expect(trigger.classList).toContain("tedi-input--error");
    });

    it("should apply valid state class", () => {
      host.state = "valid";
      fixture.detectChanges();
      const trigger = getTrigger();
      expect(trigger.classList).toContain("tedi-input--valid");
    });

    it("should apply multiselect class when multiple=true", () => {
      host.allowMultiple = true;
      fixture.detectChanges();
      const selectEl = fixture.debugElement.query(
        By.directive(SelectComponent),
      ).nativeElement;
      expect(selectEl.classList).toContain("tedi-select--multiselect");
    });
  });

  describe("ControlValueAccessor", () => {
    it("writeValue should set single value", () => {
      select.writeValue("Option 1");
      expect(select.selectedValues()).toEqual(["Option 1"]);
    });

    it("writeValue should set array of values for multiple", () => {
      host.allowMultiple = true;
      fixture.detectChanges();
      select.writeValue(["Option 1", "Option 2"]);
      expect(select.selectedValues()).toEqual(["Option 1", "Option 2"]);
    });

    it("writeValue should clear selection on null", () => {
      select.writeValue("Option 1");
      select.writeValue(null);
      expect(select.selectedValues()).toEqual([]);
    });

    it("writeValue should clear selection on empty array for multiple", () => {
      host.allowMultiple = true;
      fixture.detectChanges();
      select.writeValue(["Option 1"]);
      select.writeValue([]);
      expect(select.selectedValues()).toEqual([]);
    });

    it("registerOnChange should call onChange when value changes", () => {
      const spy = jest.fn();
      select.registerOnChange(spy);

      select.handleValueChange({ value: ["Option 1"] });

      expect(spy).toHaveBeenCalledWith("Option 1");
    });

    it("registerOnTouched should call onTouched on blur", () => {
      const spy = jest.fn();
      select.registerOnTouched(spy);

      const trigger = getCombobox();
      trigger.dispatchEvent(new Event("blur"));
      fixture.detectChanges();

      expect(spy).toHaveBeenCalled();
    });

    it("setDisabledState should disable component", () => {
      select.setDisabledState(true);
      fixture.detectChanges();

      expect(select.disabled()).toBe(true);
      const trigger = getTrigger();
      expect(trigger.classList).toContain("tedi-input--disabled");
    });

    it("should hide the clear button when disabled", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      expect(getClearButton()).toBeTruthy();

      host.control.disable();
      fixture.detectChanges();

      expect(getClearButton()).toBeNull();
    });

    it("should not open dropdown when disabled", () => {
      select.setDisabledState(true);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();

      expect(select.isOpen()).toBe(false);
    });

    it("should close dropdown when disabled via setDisabledState", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      select.setDisabledState(true);
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));

    it("should allow closing dropdown when disabled via toggleIsOpen", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      select.setDisabledState(true);
      fixture.detectChanges();
      tick();

      select.toggleIsOpen(true);
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));
  });

  describe("Single select", () => {
    it("should open dropdown on trigger click", () => {
      getTrigger().click();
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
      expect(getDropdown()).toBeTruthy();
    });

    it("should select option on click", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
    }));

    it("should close dropdown after selection", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));

    it("should display selected label in trigger", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      const trigger = getTrigger();
      expect(trigger.textContent).toContain("Option 1");
    }));

    it("should replace previous selection", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[1].click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 2"]);
    }));

    it("should show clear button when value selected and clearable=true", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      expect(getClearButton()).toBeTruthy();
    }));

    it("applies the interaction modifier only to a filled clearable select when opted in", fakeAsync(() => {
      const element = hostEl.querySelector("tedi-select") as HTMLElement;
      host.showClearOnInteraction = true;
      fixture.detectChanges();
      expect(
        element.classList.contains("tedi-select--clear-on-interaction"),
      ).toBe(false);

      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();
      expect(
        element.classList.contains("tedi-select--clear-on-interaction"),
      ).toBe(true);
      expect(getClearButton()).toBeTruthy();

      host.clearable = false;
      fixture.detectChanges();
      expect(
        element.classList.contains("tedi-select--clear-on-interaction"),
      ).toBe(false);

      host.clearable = true;
      host.showClearOnInteraction = false;
      fixture.detectChanges();
      expect(
        element.classList.contains("tedi-select--clear-on-interaction"),
      ).toBe(false);
    }));

    it("should not show clear button when clearable=false", fakeAsync(() => {
      host.clearable = false;
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      expect(getClearButton()).toBeFalsy();
    }));

    it("should clear selection on clear button click", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      const clearBtn = getClearButton();
      clearBtn.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([]);
      expect(host.control.value).toBeNull();
    }));
  });

  describe("Multiple select", () => {
    beforeEach(() => {
      host.allowMultiple = true;
      fixture.detectChanges();
    });

    it("should select multiple options", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      options[1].click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1", "Option 2"]);
    }));

    it("should keep dropdown open after selection", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);
    }));

    it("should display selected values as tags", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      const tags = getTags();
      expect(tags.length).toBe(2);
    }));

    it("should let the tags row shrink only when tagEllipsis is set", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      const container = () =>
        hostEl.querySelector(
          ".tedi-select__multiselect-container",
        ) as HTMLElement;

      expect(container().classList).not.toContain(
        "tedi-select__multiselect-container--ellipsis",
      );

      host.tagEllipsis = "end";
      fixture.detectChanges();
      tick();

      expect(container().classList).toContain(
        "tedi-select__multiselect-container--ellipsis",
      );
    }));

    it("forwards tagEllipsis to the rendered tags", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();
      expect(
        getTags().every((t) => !t.classList.contains("tedi-tag--ellipsis")),
      ).toBe(true);

      host.tagEllipsis = "end";
      fixture.detectChanges();
      tick();
      const tags = getTags();
      expect(tags.length).toBeGreaterThan(0);
      expect(
        tags.every((t) => t.classList.contains("tedi-tag--ellipsis")),
      ).toBe(true);
    }));

    it("should deselect via tag close button when clearableTags=true", fakeAsync(() => {
      host.clearableTags = true;
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      const tags = getTags();
      const closeBtn = tags[0].querySelector(
        "[tedi-closing-button]",
      ) as HTMLElement;
      closeBtn?.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 2"]);
    }));

    it("should clear all selections on clear button click", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      getClearButton().click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([]);
      expect(host.control.value).toEqual([]);
    }));

    it("should deselect option when clicking selected option", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 2"]);
    }));

    it("should toggle the option when its checkbox is clicked, keeping the checkbox in sync", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const getCheckbox = () =>
        getOptions()[0].querySelector(
          "input[type=checkbox]",
        ) as HTMLInputElement;

      getCheckbox().click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
      expect(getCheckbox().checked).toBe(true);
      expect(getOptions()[0].getAttribute("aria-selected")).toBe("true");

      getCheckbox().click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([]);
      expect(getCheckbox().checked).toBe(false);
      expect(getOptions()[0].getAttribute("aria-selected")).toBe("false");
    }));
  });

  describe("Searchable select", () => {
    beforeEach(() => {
      host.searchable = true;
      fixture.detectChanges();
    });

    it("should render search input when searchable=true", () => {
      expect(getSearchInput()).toBeTruthy();
    });

    it("should filter options when typing", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      expect(options.length).toBe(1);
      expect(options[0].textContent).toContain("Option 1");
    }));

    it("should use custom searchFn when provided", fakeAsync(() => {
      host.items = [
        { label: "Apple", code: "APL" },
        { label: "Banana", code: "BNA" },
        { label: "Cherry", code: "CHR" },
      ];
      host.bindValue = "code";
      host.searchFn = (term: string, item: unknown) => {
        const record = item as Record<string, string>;
        return record["code"].toLowerCase().includes(term);
      };
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "bna";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      expect(options.length).toBe(1);
      expect(options[0].textContent).toContain("Banana");
    }));

    it("should show no options message when filter matches nothing", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "xyz";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const noOptions = document.querySelector(".tedi-select__no-options");
      expect(noOptions).toBeTruthy();
    }));

    it("should clear search term after selection", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.searchTerm()).toBe("");
    }));

    it("should not show placeholder on search input after a value is selected", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      expect(input.getAttribute("placeholder")).toBe("");
    }));

    it("should open dropdown when typing", fakeAsync(() => {
      const input = getSearchInput();
      input.value = "O";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);
    }));

    it("should have combobox role on search input", () => {
      const input = getSearchInput();
      expect(input.getAttribute("role")).toBe("combobox");
    });
  });

  describe("Grouped options", () => {
    beforeEach(() => {
      host.items = [
        { id: 1, name: "Apple", category: "Fruits" },
        { id: 2, name: "Banana", category: "Fruits" },
        { id: 3, name: "Carrot", category: "Vegetables" },
        { id: 4, name: "Broccoli", category: "Vegetables" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "category";
      fixture.detectChanges();
    });

    it("should render group headers", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const groupHeaders = document.querySelectorAll(
        ".tedi-select__group-name",
      );
      expect(groupHeaders.length).toBe(2);
      expect(groupHeaders[0].textContent).toContain("Fruits");
      expect(groupHeaders[1].textContent).toContain("Vegetables");
    }));

    it("should render options under their groups", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      expect(options.length).toBe(4);
    }));

    const expectOptionsGroupedByLabel = () => {
      const groups = Array.from(
        document.querySelectorAll<HTMLElement>(
          '[role="listbox"] [role="group"]',
        ),
      );
      expect(groups.length).toBe(2);

      const groupNames = groups.map((group) =>
        document
          .getElementById(group.getAttribute("aria-labelledby")!)!
          .textContent!.trim(),
      );
      expect(groupNames).toEqual(["Fruits", "Vegetables"]);

      const optionsPerGroup = groups.map((group) =>
        Array.from(
          group.querySelectorAll(
            '[role="option"]:not(.tedi-select__group-name)',
          ),
        ).map((option) => option.textContent!.trim()),
      );
      expect(optionsPerGroup).toEqual([
        ["Apple", "Banana"],
        ["Carrot", "Broccoli"],
      ]);
    };

    it("should expose each group as a named group of the listbox", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expectOptionsGroupedByLabel();
    }));

    it("should name selectable groups by their heading option", fakeAsync(() => {
      host.allowMultiple = true;
      host.selectableGroups = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expectOptionsGroupedByLabel();
      document
        .querySelectorAll('[role="listbox"] [role="group"]')
        .forEach((group) => {
          const heading = document.getElementById(
            group.getAttribute("aria-labelledby")!,
          )!;
          expect(heading.closest('[role="option"]')).toBeTruthy();
          expect(group.contains(heading)).toBe(true);
        });
    }));

    it("should mark a partially selected group heading for screen readers", fakeAsync(() => {
      host.allowMultiple = true;
      host.selectableGroups = true;
      fixture.detectChanges();
      host.control.setValue([1, 3, 4]);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const [fruits, vegetables] = Array.from(
        document.querySelectorAll(".tedi-select__group-name--selectable"),
      );
      expect(fruits.textContent).toContain("osaliselt valitud");
      expect(vegetables.textContent).not.toContain("osaliselt valitud");
      expectOptionsGroupedByLabel();
    }));

    it("should not wrap ungrouped options in a group", fakeAsync(() => {
      host.groupBy = undefined;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(
        document.querySelectorAll('[role="listbox"] [role="group"]').length,
      ).toBe(0);
      expect(getOptions().length).toBe(4);
    }));

    it("should navigate across groups with the arrow keys", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const listbox = document.querySelector<HTMLElement>('[role="listbox"]')!;
      const press = (key: string, keyCode: number) => {
        listbox.dispatchEvent(
          new KeyboardEvent("keydown", { key, keyCode, bubbles: true }),
        );
        fixture.detectChanges();
        tick();
      };
      const activeLabel = () =>
        document
          .getElementById(listbox.getAttribute("aria-activedescendant")!)
          ?.textContent?.trim();

      press("Home", 36);
      expect(activeLabel()).toBe("Apple");
      press("ArrowDown", 40);
      press("ArrowDown", 40);
      expect(activeLabel()).toBe("Carrot");
    }));

    it("should select group options when selectableGroups=true", fakeAsync(() => {
      host.allowMultiple = true;
      host.selectableGroups = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const groupHeaders = document.querySelectorAll(
        ".tedi-select__group-name--selectable",
      );
      expect(groupHeaders.length).toBe(2);

      (groupHeaders[0] as HTMLElement).click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([1, 2]);
    }));
  });

  describe("Select all", () => {
    beforeEach(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();
    });

    it("should show select all option", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const dropdown = getDropdown();
      expect(dropdown.textContent).toContain("Vali kõik");
    }));

    it("should select all options when clicking select all", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([
        "Option 1",
        "Option 2",
        "Option 3",
      ]);
    }));

    it.each([
      [[], false],
      [["Option 1"], true],
      [["Option 1", "Option 2", "Option 3"], false],
    ])(
      "should mark select all as partially selected for screen readers when %j is selected",
      fakeAsync((value: string[], partial: boolean) => {
        host.control.setValue(value);
        fixture.detectChanges();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        expect(
          getSelectAllOption().textContent!.includes("osaliselt valitud"),
        ).toBe(partial);
      }),
    );

    it("should deselect all when all are selected", fakeAsync(() => {
      host.control.setValue(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([]);
    }));

    it("allOptionsSelected should return true when all selected", () => {
      host.control.setValue(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();

      expect(select.allOptionsSelected()).toBe(true);
    });

    it("allOptionsSelected should return false when not all selected", () => {
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();

      expect(select.allOptionsSelected()).toBe(false);
    });

    it("someOptionsSelected should return true when some but not all selected", () => {
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();

      expect(select.someOptionsSelected()).toBe(true);
    });

    it("someOptionsSelected should return false when all selected", () => {
      host.control.setValue(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();

      expect(select.someOptionsSelected()).toBe(false);
    });

    it("someOptionsSelected should return false when none selected", () => {
      host.control.setValue([]);
      fixture.detectChanges();

      expect(select.someOptionsSelected()).toBe(false);
    });

    it("should select only filtered options when search is active", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
    }));

    it("should deselect only filtered options when search is active", fakeAsync(() => {
      host.searchable = true;
      host.control.setValue(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 2", "Option 3"]);
    }));

    it("allOptionsSelected should reflect only filtered options when searching", fakeAsync(() => {
      host.searchable = true;
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      expect(select.allOptionsSelected()).toBe(true);
    }));
  });

  describe("Keyboard navigation", () => {
    it("Enter on trigger should open dropdown", () => {
      const trigger = getCombobox();
      trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
    });

    it("Space on trigger should open dropdown", () => {
      const trigger = getCombobox();
      trigger.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
    });

    it("ArrowDown on trigger should open dropdown", () => {
      const trigger = getCombobox();
      trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
    });

    it("Escape should close dropdown", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);

      const listbox = document.querySelector("[cdkListbox]") as HTMLElement;
      listbox.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));

    describe("Searchable keyboard navigation", () => {
      beforeEach(() => {
        host.searchable = true;
        fixture.detectChanges();
      });

      it("ArrowDown should navigate to next option", fakeAsync(() => {
        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeTruthy();
      }));

      it("Enter should select focused option", fakeAsync(() => {
        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        fixture.detectChanges();
        tick();

        expect(select.selectedValues().length).toBeGreaterThan(0);
      }));

      it("Escape should close dropdown", fakeAsync(() => {
        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(false);
      }));

      it("Escape should not reach ancestors while it closes the dropdown", fakeAsync(() => {
        const onKeydown = jest.fn();
        fixture.nativeElement.addEventListener("keydown", onKeydown);
        getTrigger().click();
        fixture.detectChanges();
        tick();

        getSearchInput().dispatchEvent(
          new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );
        fixture.detectChanges();
        tick();

        expect(onKeydown).not.toHaveBeenCalled();
      }));

      it("Escape should reach ancestors when the dropdown is already closed", fakeAsync(() => {
        const onKeydown = jest.fn();
        fixture.nativeElement.addEventListener("keydown", onKeydown);

        getSearchInput().dispatchEvent(
          new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );

        expect(onKeydown).toHaveBeenCalledTimes(1);
      }));

      it("Tab should close dropdown", fakeAsync(() => {
        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(false);
      }));
    });
  });

  describe("aria-describedby", () => {
    it("is absent without feedback text or external ids", () => {
      expect(getCombobox().hasAttribute("aria-describedby")).toBe(false);
    });

    it("points to the feedback text", () => {
      host.feedbackText = { text: "Required", type: "error" };
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-describedby")).toBe(
        `${select.inputId()}-feedback`,
      );
    });

    it("includes ids passed to setDescribedBy on the non-searchable combobox", () => {
      select.setDescribedBy(["external-error"]);
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-describedby")).toBe(
        "external-error",
      );
    });

    it("lists external ids before the feedback text id", () => {
      host.feedbackText = { text: "Required", type: "error" };
      select.setDescribedBy(["external-error", "other"]);
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-describedby")).toBe(
        `external-error other ${select.inputId()}-feedback`,
      );
    });

    it.each([
      [false, "Option 1", "Option 1"],
      [true, ["Option 1", "Option 2"], "Option 1, Option 2"],
    ])(
      "describes the searchable combobox with the selection first (multiple: %s)",
      (allowMultiple, value, text) => {
        host.searchable = true;
        host.allowMultiple = allowMultiple;
        host.feedbackText = { text: "Required", type: "error" };
        fixture.detectChanges();
        host.control.setValue(value);
        fixture.detectChanges();

        const selectionId = `${select.inputId()}-selection`;
        expect(getSearchInput().getAttribute("aria-describedby")).toBe(
          `${selectionId} ${select.inputId()}-feedback`,
        );
        expect(document.getElementById(selectionId)!.textContent).toBe(text);
      },
    );

    it("leaves the selection out of the searchable combobox description when nothing is selected", () => {
      host.searchable = true;
      fixture.detectChanges();

      expect(getSearchInput().hasAttribute("aria-describedby")).toBe(false);
      expect(
        document.getElementById(`${select.inputId()}-selection`),
      ).toBeNull();
    });

    it("includes ids passed to setDescribedBy on the searchable combobox", () => {
      host.searchable = true;
      host.feedbackText = { text: "Required", type: "error" };
      fixture.detectChanges();
      select.setDescribedBy(["external-error"]);
      fixture.detectChanges();

      expect(getSearchInput().getAttribute("aria-describedby")).toBe(
        `external-error ${select.inputId()}-feedback`,
      );
      expect(getTrigger().hasAttribute("aria-describedby")).toBe(false);
    });

    it("removes the ids when cleared", () => {
      select.setDescribedBy(["external-error"]);
      fixture.detectChanges();
      select.setDescribedBy([]);
      fixture.detectChanges();

      expect(getCombobox().hasAttribute("aria-describedby")).toBe(false);
    });

    it("does not repeat an id that is also the feedback id", () => {
      host.feedbackText = { text: "Required", type: "error" };
      fixture.detectChanges();
      select.setDescribedBy([`${select.inputId()}-feedback`]);
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-describedby")).toBe(
        `${select.inputId()}-feedback`,
      );
    });
  });

  describe("Accessibility", () => {
    it("trigger should have combobox role when not searchable", () => {
      const trigger = getCombobox();
      expect(trigger.getAttribute("role")).toBe("combobox");
    });

    it("trigger should not have combobox role when searchable", () => {
      host.searchable = true;
      fixture.detectChanges();

      const trigger = getTrigger();
      expect(trigger.getAttribute("role")).toBeNull();
    });

    it("trigger should have aria-expanded", () => {
      const trigger = getCombobox();
      expect(trigger.getAttribute("aria-expanded")).toBe("false");

      trigger.click();
      fixture.detectChanges();

      expect(trigger.getAttribute("aria-expanded")).toBe("true");
    });

    it("trigger should not have aria-disabled when enabled", () => {
      expect(getCombobox().hasAttribute("aria-disabled")).toBe(false);
    });

    it("trigger should have aria-disabled when disabled", () => {
      select.setDisabledState(true);
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-disabled")).toBe("true");
    });

    it("trigger should follow the form control's disabled state in aria-disabled", () => {
      host.control.disable();
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-disabled")).toBe("true");

      host.control.enable();
      fixture.detectChanges();

      expect(getCombobox().hasAttribute("aria-disabled")).toBe(false);
    });

    it("trigger should have aria-haspopup", () => {
      const trigger = getCombobox();
      expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
    });

    it("trigger should not have aria-controls while closed", () => {
      // The listbox only exists inside the open overlay, so keeping the
      // reference while closed would point at a missing element.
      expect(getCombobox().getAttribute("aria-controls")).toBeNull();
    });

    it("trigger should have aria-controls referencing listbox", fakeAsync(() => {
      const trigger = getCombobox();
      trigger.click();
      fixture.detectChanges();
      tick();

      const ariaControls = trigger.getAttribute("aria-controls");
      expect(ariaControls).toBe("test-select-listbox");

      const listbox = document.getElementById(ariaControls!);
      expect(listbox).toBeTruthy();
    }));

    it("listbox should have aria-activedescendant", fakeAsync(() => {
      const trigger = getCombobox();
      trigger.click();
      fixture.detectChanges();
      tick();

      const listbox = document.querySelector("[cdkListbox]") as HTMLElement;
      expect(listbox).toBeTruthy();
      expect(listbox.getAttribute("role")).toBe("listbox");

      // Trigger keyboard navigation via CDK's internal handler to set aria-activedescendant
      (select as any).cdkListboxRef()._handleKeydown(
        new KeyboardEvent("keydown", {
          key: "ArrowDown",
          keyCode: 40,
          bubbles: true,
        }),
      );
      fixture.detectChanges();
      tick();

      const activeDescendantId = listbox.getAttribute("aria-activedescendant");
      expect(activeDescendantId).toBeTruthy();

      const activeElement = document.querySelector(
        `[id="${activeDescendantId}"]`,
      );
      expect(activeElement).toBeTruthy();
      expect(activeElement!.getAttribute("role")).toBe("option");
    }));

    it("search input should reference the listbox only while open", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      expect(getSearchInput().getAttribute("aria-controls")).toBeNull();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const ariaControls = getSearchInput().getAttribute("aria-controls");
      expect(ariaControls).toBe("test-select-listbox");
      expect(document.getElementById(ariaControls!)).toBeTruthy();
    }));

    it("multiselect search input should reference the listbox only while open", fakeAsync(() => {
      host.searchable = true;
      host.allowMultiple = true;
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();
      tick();

      expect(getSearchInput().getAttribute("aria-controls")).toBeNull();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const ariaControls = getSearchInput().getAttribute("aria-controls");
      expect(ariaControls).toBe("test-select-listbox");
      expect(document.getElementById(ariaControls!)).toBeTruthy();
    }));

    it("should mark active option on navigation", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();

      const activeOption = document.querySelector(".cdk-option-active");
      expect(activeOption).toBeTruthy();
    }));
  });

  describe("Custom templates", () => {
    beforeEach(() => {
      host.items = [
        { id: 1, name: "Item 1" },
        { id: 2, name: "Item 2" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();
    });

    it("should render custom option template", fakeAsync(() => {
      host.useOptionTemplate = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const customOption = document.querySelector(".custom-option");
      expect(customOption).toBeTruthy();
      expect(customOption?.textContent).toContain("Item 1 - not selected");
    }));

    it("should provide selected state in option template", fakeAsync(() => {
      host.useOptionTemplate = true;
      host.control.setValue(1);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const customOptions = document.querySelectorAll(".custom-option");
      expect(customOptions[0].textContent).toContain("Item 1 - selected");
      expect(customOptions[1].textContent).toContain("Item 2 - not selected");
    }));

    it("should render custom value template", fakeAsync(() => {
      host.useValueTemplate = true;
      host.control.setValue(1);
      fixture.detectChanges();
      tick();

      const customValue = hostEl.querySelector(".custom-value");
      expect(customValue).toBeTruthy();
      expect(customValue?.textContent).toContain("Item 1");
    }));

    it("getOptionContext should return correct context", () => {
      const option: SelectOption = { value: 1, label: "Test", disabled: false };
      const context = select.getOptionContext(
        option as SelectOption<unknown>,
        0,
      );

      expect(context.index).toBe(0);
      expect(context.selected).toBe(false);
      expect(context.disabled).toBe(false);
    });

    it("getValueContext should return correct context", () => {
      const option: SelectOption = { value: 1, label: "Test" };
      const context = select.getValueContext(option as SelectOption<unknown>);

      expect(context.label).toBe("Test");
    });

    // Opens the info-tooltip and returns the overlay's rendered text. The tooltip
    // description now lives on the visible role="tooltip" content in the overlay
    // (shown on hover/focus), not a duplicated always-present .sr-only span.
    const openTooltipText = (): string => {
      const trigger = hostEl.querySelector(
        "tedi-info-tooltip tedi-tooltip-trigger",
      )!;
      trigger.dispatchEvent(new MouseEvent("mouseenter"));
      fixture.detectChanges();
      return (
        TestBed.inject(OverlayContainer).getContainerElement().textContent ?? ""
      );
    };

    it("should render string tooltip when no tooltip template is projected", () => {
      host.tooltip = "Plain tooltip";
      fixture.detectChanges();

      expect(hostEl.querySelector("tedi-info-tooltip")).toBeTruthy();
      expect(select.tooltipTemplate()).toBeFalsy();
      expect(openTooltipText()).toContain("Plain tooltip");
    });

    it("should render projected tooltip template content", () => {
      host.useTooltipTemplate = true;
      fixture.detectChanges();

      expect(select.tooltipTemplate()).toBeTruthy();
      expect(hostEl.querySelector("tedi-info-tooltip")).toBeTruthy();
      expect(openTooltipText()).toContain("Formatted tooltip");
    });

    it("should prefer the tooltip template over the tooltip string input", () => {
      host.tooltip = "Plain tooltip";
      host.useTooltipTemplate = true;
      fixture.detectChanges();

      const tooltipText = openTooltipText();
      expect(tooltipText).toContain("Formatted tooltip");
      expect(tooltipText).not.toContain("Plain tooltip");
    });
  });

  describe("Data binding", () => {
    it("should work with primitive string array", () => {
      host.items = ["A", "B", "C"];
      fixture.detectChanges();

      expect(select.normalizedOptions().length).toBe(3);
      expect(select.normalizedOptions()[0].label).toBe("A");
      expect(select.normalizedOptions()[0].value).toBe("A");
    });

    it("should work with primitive number array", () => {
      host.items = [1, 2, 3];
      fixture.detectChanges();

      expect(select.normalizedOptions().length).toBe(3);
      expect(select.normalizedOptions()[0].label).toBe("1");
      expect(select.normalizedOptions()[0].value).toBe(1);
    });

    it("should stringify non-string bindLabel values", () => {
      host.items = [
        { name: 100, id: 1 },
        { name: true, id: 2 },
        { name: null, id: 3 },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();

      expect(select.normalizedOptions()[0].label).toBe("100");
      expect(select.normalizedOptions()[1].label).toBe("true");
      expect(typeof select.normalizedOptions()[2].label).toBe("string");
    });

    it("should use bindLabel for object items", () => {
      host.items = [{ name: "Apple" }, { name: "Banana" }];
      host.bindLabel = "name";
      fixture.detectChanges();

      expect(select.normalizedOptions()[0].label).toBe("Apple");
    });

    it("should use bindValue for object items", () => {
      host.items = [
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();

      expect(select.normalizedOptions()[0].value).toBe(1);
      expect(select.normalizedOptions()[0].label).toBe("Apple");
    });

    it("should use whole object as value when bindValue not set", () => {
      const items = [
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
      ];
      host.items = items;
      host.bindLabel = "name";
      host.bindValue = undefined;
      fixture.detectChanges();

      expect(select.normalizedOptions()[0].value).toBe(items[0]);
    });

    it("should handle empty items array", () => {
      host.items = [];
      fixture.detectChanges();

      expect(select.normalizedOptions().length).toBe(0);
    });
  });

  describe("Dropdown behavior", () => {
    it("should open dropdown on trigger click", () => {
      getTrigger().click();
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
    });

    it("should close dropdown on outside click", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);

      document.body.click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));

    it("should close when clicking outside host element", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);

      const outsideElement = document.createElement("div");
      document.body.appendChild(outsideElement);

      outsideElement.click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);

      document.body.removeChild(outsideElement);
    }));
  });

  describe("hideOnScroll", () => {
    it("closes the dropdown on scroll when enabled", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);

      document.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();
      expect(select.isOpen()).toBe(false);
    });

    it("keeps the dropdown open when the option list itself is scrolled", () => {
      host.hideOnScroll = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);

      select.searchTerm.set("Option");

      const listbox = select.listboxRef()!.nativeElement as HTMLElement;
      listbox.dispatchEvent(new Event("scroll", { bubbles: false }));
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);
      expect(select.searchTerm()).toBe("Option");
    });

    it("keeps the dropdown open on scroll when disabled", () => {
      getTrigger().click();
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);

      document.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);
    });

    it("keeps the dropdown open and the search term when the search input scrolls its own text", () => {
      host.hideOnScroll = true;
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      expect(select.isOpen()).toBe(true);

      const input = getSearchInput();
      input.value = "a search term too long for the field";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();

      input.dispatchEvent(new Event("scroll", { bubbles: true }));
      fixture.detectChanges();

      expect(select.isOpen()).toBe(true);
      expect(select.searchTerm()).toBe("a search term too long for the field");
    });
  });

  describe("Computed properties", () => {
    it("dropdownPositions anchor to the start edge by default", () => {
      expect(
        select.dropdownPositions().every((p) => p.originX === "start"),
      ).toBe(true);
      expect(
        select.dropdownPositions().every((p) => p.overlayX === "start"),
      ).toBe(true);
    });

    it("dropdownPositions anchor to the end edge when dropdownAlign is 'end'", () => {
      host.dropdownAlign = "end";
      fixture.detectChanges();

      expect(select.dropdownPositions().every((p) => p.originX === "end")).toBe(
        true,
      );
      expect(
        select.dropdownPositions().every((p) => p.overlayX === "end"),
      ).toBe(true);
    });

    it("selectedLabels should return labels of selected options", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      expect(select.selectedLabels()).toEqual(["Option 1"]);
    });

    it("selectedOptions should return selected option objects", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      const selected = select.selectedOptions();
      expect(selected.length).toBe(1);
      expect(selected[0].label).toBe("Option 1");
    });

    it("filteredOptions should filter by search term", () => {
      host.searchable = true;
      fixture.detectChanges();

      select.searchTerm.set("Option 1");

      expect(select.filteredOptions().length).toBe(1);
      expect(select.filteredOptions()[0].label).toBe("Option 1");
    });

    it("visibleSelectedValues should only include filtered options", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      fixture.detectChanges();
      tick();

      select.selectedValues.set(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      select.searchTerm.set("Option 1");
      fixture.detectChanges();
      tick();

      expect(select.visibleSelectedValues()).toEqual(["Option 1"]);
    }));

    it("should preserve hidden selections when selecting during search", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      fixture.detectChanges();
      tick();

      // Pre-select Option 1 and Option 2
      select.selectedValues.set(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      // Open and search for "Option 3" (hides Option 1 and Option 2)
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 3";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      // Select Option 3 from filtered results
      const options = getOptions();
      expect(options.length).toBe(1);
      options[0].click();
      fixture.detectChanges();
      tick();

      // All three should be selected (hidden Option 1/2 preserved)
      expect(select.selectedValues()).toEqual(
        expect.arrayContaining(["Option 1", "Option 2", "Option 3"]),
      );
      expect(select.selectedValues().length).toBe(3);
    }));

    it("should not clear search term after multiselect selection", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.searchTerm()).toBe("Option 1");
    }));

    it("should clear search term when closing multiselect dropdown", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      // Close dropdown via arrow button
      const arrow = hostEl.querySelector(".tedi-select__arrow") as HTMLElement;
      arrow.click();
      fixture.detectChanges();
      tick();

      expect(select.searchTerm()).toBe("");
    }));

    it("optionGroups should group options correctly", () => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
        { id: 3, name: "B1", group: "B" },
      ];
      host.bindLabel = "name";
      host.groupBy = "group";
      fixture.detectChanges();

      const groups = select.optionGroups();
      expect(groups.length).toBe(2);
      expect(groups[0].label).toBe("A");
      expect(groups[0].options.length).toBe(2);
      expect(groups[1].label).toBe("B");
      expect(groups[1].options.length).toBe(1);
    });

    it("hiddenTagsCount should return correct count", fakeAsync(() => {
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      select.selectedValues.set(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();
      tick();

      select.visibleTagsCount.set(1);
      fixture.detectChanges();
      tick();

      expect(select.hiddenTagsCount()).toBe(2);
    }));
  });

  describe("Disabled options", () => {
    beforeEach(() => {
      host.items = [
        { id: 1, name: "Enabled", disabled: false },
        { id: 2, name: "Disabled", disabled: true },
        { id: 3, name: "Also Enabled", disabled: false },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();
    });

    it("should mark disabled options", () => {
      const options = select.normalizedOptions();
      expect(options[0].disabled).toBe(false);
      expect(options[1].disabled).toBe(true);
      expect(options[2].disabled).toBe(false);
    });

    it("should skip disabled options in keyboard navigation", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();

      const activeOption = document.querySelector(".cdk-option-active");
      expect(activeOption).toBeTruthy();
      expect(activeOption?.textContent).not.toContain("Disabled");
    }));

    it("select all should skip disabled options", fakeAsync(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([1, 3]);
      expect(select.selectedValues()).not.toContain(2);
    }));

    it("select all should preserve pre-selected disabled option values", fakeAsync(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();

      host.control.setValue([2]);
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toContain(2);
      expect(select.selectedValues()).toContain(1);
      expect(select.selectedValues()).toContain(3);
    }));

    it("deselect all should preserve pre-selected disabled option values", fakeAsync(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      // First select all to ensure all enabled options are selected
      const selectAllOption = getSelectAllOption();
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      // Manually add the disabled value to simulate a pre-selected disabled option
      select.selectedValues.set([2, 1, 3]);
      fixture.detectChanges();
      tick();

      expect(select.allOptionsSelected()).toBe(true);

      // Now deselect all — disabled value (2) should remain
      selectAllOption.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([2]);
    }));
  });

  describe("Helper methods", () => {
    it("getLabel should return label for value", () => {
      expect(select.getLabel("Option 1")).toBe("Option 1");
    });

    it("getLabel should return stringified value if not found", () => {
      expect(select.getLabel("NonExistent")).toBe("NonExistent");
    });

    it("isOptionSelected should return true for selected value", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      expect(select.isOptionSelected("Option 1")).toBe(true);
      expect(select.isOptionSelected("Option 2")).toBe(false);
    });

    it("isGroupSelected should return true when all group options selected", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      host.control.setValue([1, 2]);
      fixture.detectChanges();
      tick();

      expect(select.isGroupSelected("A")).toBe(true);
    }));

    it("isGroupSelected should return false when not all group options selected", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      host.control.setValue([1]);
      fixture.detectChanges();
      tick();

      expect(select.isGroupSelected("A")).toBe(false);
    }));

    it("isGroupIndeterminate should return true when some group options selected", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
        { id: 3, name: "A3", group: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      host.control.setValue([1]);
      fixture.detectChanges();
      tick();

      expect(select.isGroupIndeterminate("A")).toBe(true);
    }));

    it("isGroupIndeterminate should return false when all group options selected", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      host.control.setValue([1, 2]);
      fixture.detectChanges();
      tick();

      expect(select.isGroupIndeterminate("A")).toBe(false);
    }));

    it("isGroupIndeterminate should return false when no group options selected", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", group: "A" },
        { id: 2, name: "A2", group: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      host.control.setValue([]);
      fixture.detectChanges();
      tick();

      expect(select.isGroupIndeterminate("A")).toBe(false);
    }));

    it("isGroupIndeterminate should return false for non-existent group", fakeAsync(() => {
      host.items = [{ id: 1, name: "A1", group: "A" }];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "group";
      host.allowMultiple = true;
      fixture.detectChanges();
      tick();

      expect(select.isGroupIndeterminate("B")).toBe(false);
    }));
  });

  describe("Additional coverage", () => {
    describe("groupBy as function", () => {
      it("should use groupBy function when provided", () => {
        host.items = [
          { id: 1, name: "Apple", type: "fruit" },
          { id: 2, name: "Carrot", type: "vegetable" },
        ];
        host.bindLabel = "name";
        host.bindValue = "id";
        // Use a function for groupBy
        (host as any).groupBy = (item: any) => item.type.toUpperCase();
        fixture.detectChanges();

        const options = select.normalizedOptions();
        expect(options[0].group).toBe("FRUIT");
        expect(options[1].group).toBe("VEGETABLE");
      });
    });

    describe("Window resize", () => {
      it("should reset visibleTagsCount on resize for single-row multiselect", () => {
        host.allowMultiple = true;
        host.multiRow = false;
        fixture.detectChanges();

        select.selectedValues.set(["Option 1", "Option 2"]);
        select.visibleTagsCount.set(1);

        expect(select.visibleTagsCount()).toBe(1);

        select.onWindowResize();

        expect(select.visibleTagsCount()).toBeNull();
      });

      it("should not reset visibleTagsCount when multiRow is true", () => {
        host.allowMultiple = true;
        host.multiRow = true;
        fixture.detectChanges();

        select.selectedValues.set(["Option 1", "Option 2"]);
        select.visibleTagsCount.set(1);

        select.onWindowResize();

        expect(select.visibleTagsCount()).toBe(1);
      });
    });

    describe("Navigation with all disabled options", () => {
      it("should not activate any option when all options are disabled", fakeAsync(() => {
        host.items = [
          { id: 1, name: "Disabled 1", disabled: true },
          { id: 2, name: "Disabled 2", disabled: true },
        ];
        host.bindLabel = "name";
        host.bindValue = "id";
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeFalsy();
      }));
    });

    describe("Searchable keyboard - closed dropdown", () => {
      beforeEach(() => {
        host.searchable = true;
        fixture.detectChanges();
      });

      it("ArrowDown should open dropdown when closed", fakeAsync(() => {
        expect(select.isOpen()).toBe(false);

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);
      }));

      it("ArrowUp should open dropdown when closed", fakeAsync(() => {
        expect(select.isOpen()).toBe(false);

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);
      }));

      it("Space should open dropdown when closed", fakeAsync(() => {
        expect(select.isOpen()).toBe(false);

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);
      }));

      it("Enter should open dropdown when closed", fakeAsync(() => {
        expect(select.isOpen()).toBe(false);

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);
      }));
    });

    describe("Keyboard selection via Enter", () => {
      it("should select option via keyboard navigation in multiselect", fakeAsync(() => {
        host.allowMultiple = true;
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        fixture.detectChanges();
        tick();

        expect(select.selectedValues().length).toBeGreaterThan(0);
        expect(select.isOpen()).toBe(true);
      }));
    });

    describe("Multiselect searchable focus", () => {
      it("should focus search input after selection in searchable multiselect", fakeAsync(() => {
        host.allowMultiple = true;
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        const focusSpy = jest.spyOn(input, "focus");

        const options = getOptions();
        options[0].click();
        fixture.detectChanges();
        tick();

        expect(focusSpy).toHaveBeenCalled();
      }));
    });

    describe("getOriginalItem edge cases", () => {
      it("should return option.value when bindValue is not set", () => {
        const item = { name: "Test" };
        host.items = [item];
        host.bindLabel = "name";
        host.bindValue = undefined;
        fixture.detectChanges();

        const option = select.normalizedOptions()[0];
        const result = select.getOriginalItem(option);

        expect(result).toBe(item);
      });

      it("should return option as fallback when item not found", () => {
        host.items = [{ id: 1, name: "Test" }];
        host.bindLabel = "name";
        host.bindValue = "id";
        fixture.detectChanges();

        const fakeOption = { value: 999, label: "Fake" };
        const result = select.getOriginalItem(fakeOption);

        expect(result).toEqual(fakeOption);
      });
    });

    describe("setDropdownWidth edge cases", () => {
      it("should set dropdownWidth to null when dropdownWidthRef is explicitly null", () => {
        host.dropdownWidthRef = null;
        fixture.detectChanges();

        select.ngAfterContentChecked();

        expect(select.dropdownWidth()).toBeNull();
      });

      it("should set dropdownWidth based on host element width when dropdownWidthRef is undefined", () => {
        host.dropdownWidthRef = undefined;
        fixture.detectChanges();

        select.ngAfterContentChecked();

        expect(select.dropdownWidth()).toBeDefined();
      });
    });

    describe("toggleGroupSelection deselect", () => {
      it("should deselect group when all group options are selected", fakeAsync(() => {
        host.items = [
          { id: 1, name: "A1", category: "A" },
          { id: 2, name: "A2", category: "A" },
          { id: 3, name: "B1", category: "B" },
        ];
        host.bindLabel = "name";
        host.bindValue = "id";
        host.groupBy = "category";
        host.allowMultiple = true;
        host.selectableGroups = true;
        fixture.detectChanges();
        tick();

        select.selectedValues.set([1, 2, 3]);
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const groupHeaders = document.querySelectorAll(
          ".tedi-select__group-name--selectable",
        );
        (groupHeaders[0] as HTMLElement).click();
        fixture.detectChanges();
        tick();

        expect(select.selectedValues()).toEqual([3]);
      }));
    });

    describe("Active option tracking", () => {
      it("should show active state on navigated option", fakeAsync(() => {
        host.allowMultiple = true;
        host.showSelectAll = true;
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeTruthy();
      }));
    });

    describe("deselect when disabled", () => {
      it("should not deselect when component is disabled", fakeAsync(() => {
        host.allowMultiple = true;
        host.clearableTags = true;
        fixture.detectChanges();
        tick();

        select.selectedValues.set(["Option 1", "Option 2"]);
        fixture.detectChanges();
        tick();

        select.setDisabledState(true);
        fixture.detectChanges();
        tick();

        const event = new Event("click");
        select.deselect(event, "Option 1");
        fixture.detectChanges();
        tick();

        expect(select.selectedValues()).toEqual(["Option 1", "Option 2"]);
      }));
    });

    describe("handleValueChange", () => {
      it("should handle group selection via listbox value change", fakeAsync(() => {
        host.items = [
          { id: 1, name: "A1", category: "A" },
          { id: 2, name: "A2", category: "A" },
        ];
        host.bindLabel = "name";
        host.bindValue = "id";
        host.groupBy = "category";
        host.allowMultiple = true;
        host.selectableGroups = true;
        fixture.detectChanges();
        tick();

        select.handleValueChange({
          value: [SpecialOptionControls.SELECT_GROUP + "A"],
        });
        fixture.detectChanges();
        tick();

        expect(select.selectedValues()).toEqual([1, 2]);
      }));
    });

    describe("ArrowUp navigation", () => {
      it("ArrowUp should navigate when open", fakeAsync(() => {
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeTruthy();
      }));
    });

    describe("Space key when dropdown is open", () => {
      it("should allow typing space in search input when dropdown is open", fakeAsync(() => {
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);

        const input = getSearchInput();
        const event = new KeyboardEvent("keydown", { key: " " });
        const preventDefaultSpy = jest.spyOn(event, "preventDefault");

        input.dispatchEvent(event);
        fixture.detectChanges();
        tick();

        expect(preventDefaultSpy).not.toHaveBeenCalled();
      }));
    });

    describe("Wrapping navigation", () => {
      it("should wrap navigation in listbox", fakeAsync(() => {
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeTruthy();
      }));
    });

    describe("Empty filtered options", () => {
      it("should handle empty filtered options gracefully", fakeAsync(() => {
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        select.searchTerm.set("xyz");
        fixture.detectChanges();
        tick();

        expect(select.filteredOptions()).toEqual([]);

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeFalsy();
      }));
    });

    describe("Recursive skip disabled", () => {
      it("should skip multiple consecutive disabled options", fakeAsync(() => {
        host.items = [
          { id: 1, name: "Enabled", disabled: false },
          { id: 2, name: "Disabled 1", disabled: true },
          { id: 3, name: "Disabled 2", disabled: true },
          { id: 4, name: "Also Enabled", disabled: false },
        ];
        host.bindLabel = "name";
        host.bindValue = "id";
        host.searchable = true;
        fixture.detectChanges();
        tick();

        getTrigger().click();
        fixture.detectChanges();
        tick();

        const input = getSearchInput();
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        fixture.detectChanges();
        tick();

        const activeOption = document.querySelector(".cdk-option-active");
        expect(activeOption).toBeTruthy();
        expect(activeOption?.textContent).not.toContain("Disabled");
      }));
    });
  });

  describe("maxDropdownHeight", () => {
    it("should use provided maxDropdownHeight value when set", fakeAsync(() => {
      host.maxDropdownHeight = 200;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const dropdown = getDropdown();
      expect(dropdown.style.maxHeight).toBe("200px");
    }));

    it("should calculate maxHeight from viewport when maxDropdownHeight is not set", fakeAsync(() => {
      host.maxDropdownHeight = undefined;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const dropdown = getDropdown();
      expect(dropdown.style.maxHeight).toBeTruthy();
    }));

    it("should drop the calculated max height when there is no trigger to measure", fakeAsync(() => {
      host.maxDropdownHeight = undefined;
      fixture.detectChanges();

      select.dropdownMaxHeight.set(200);
      const triggerSpy = jest
        .spyOn(select, "triggerRef")
        .mockReturnValue(undefined);

      try {
        select.toggleIsOpen();
        fixture.detectChanges();
        tick();

        expect(select.dropdownMaxHeight()).toBeNull();
        expect(getDropdown().style.maxHeight).toBe("");
      } finally {
        triggerSpy.mockRestore();
      }
    }));
  });

  describe("toggleIsOpen closing", () => {
    it("should close dropdown when toggling an open non-searchable select", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(false);
    }));
  });

  describe("arrow click", () => {
    it("should close an open searchable select when clicking the arrow", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      const arrow = hostEl.querySelector(".tedi-select__arrow") as HTMLElement;
      arrow.click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(false);
    }));

    it("should open a closed searchable select when clicking the arrow", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();
      expect(select.isOpen()).toBe(false);

      const arrow = hostEl.querySelector(".tedi-select__arrow") as HTMLElement;
      arrow.click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);
    }));

    it("should render the arrow as a decorative span, not a button", () => {
      const arrow = hostEl.querySelector(".tedi-select__arrow") as HTMLElement;
      expect(arrow.tagName).toBe("SPAN");
      expect(arrow.getAttribute("aria-hidden")).toBe("true");
    });
  });

  describe("trigger structure", () => {
    const getRemoveButtons = () =>
      Array.from(
        hostEl.querySelectorAll<HTMLButtonElement>(
          ".tedi-tag .tedi-closing-button",
        ),
      );
    const press = (el: HTMLElement, key: string) =>
      el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

    it("keeps role, tabindex and key handling off the field box", () => {
      const trigger = getTrigger();
      expect(trigger.getAttribute("role")).toBeNull();
      expect(trigger.hasAttribute("tabindex")).toBe(false);

      press(trigger, "Enter");
      fixture.detectChanges();
      expect(select.isOpen()).toBe(false);
    });

    it("puts only the selected value inside the combobox", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      const combobox = getCombobox();
      expect(combobox.textContent?.trim()).toBe("Option 1");
      expect(combobox.contains(getClearButton())).toBe(false);
      expect(combobox.querySelector(".tedi-select__arrow")).toBeNull();
      expect(combobox.parentElement).toBe(getTrigger());
    });

    it("exposes multiselect values as text and renders tags outside the combobox", () => {
      host.allowMultiple = true;
      host.clearableTags = true;
      host.multiRow = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();

      const combobox = getCombobox();
      expect(combobox.textContent?.trim()).toBe("Option 1, Option 2");
      expect(combobox.querySelector("tedi-tag, button")).toBeNull();
      expect(getTags().length).toBe(2);
      getTags().forEach((tag) => {
        expect(combobox.contains(tag)).toBe(false);
        expect(getTrigger().contains(tag)).toBe(true);
      });
    });

    it.each([false, true])(
      "puts the combobox before the tag remove buttons in focus order (searchable: %s)",
      (searchable) => {
        host.allowMultiple = true;
        host.clearableTags = true;
        host.searchable = searchable;
        fixture.detectChanges();
        host.control.setValue(["Option 1", "Option 2"]);
        fixture.detectChanges();

        const focusable = Array.from(
          getTrigger().querySelectorAll<HTMLElement>(
            "input, button, [tabindex]",
          ),
        ).filter((el) => el.tabIndex >= 0);
        expect(focusable[0].getAttribute("role")).toBe("combobox");
        expect(focusable.filter((el) => el.closest("tedi-tag")).length).toBe(2);
      },
    );

    it("lists the counted-out values too when tags collapse into +N", () => {
      host.allowMultiple = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2", "Option 3"]);
      fixture.detectChanges();
      select.visibleTagsCount.set(1);
      fixture.detectChanges();

      expect(getCombobox().textContent?.trim()).toBe(
        "Option 1, Option 2, Option 3",
      );
    });

    it("does not open the list when a tag's remove button is pressed with Enter or Space", () => {
      host.allowMultiple = true;
      host.clearableTags = true;
      host.multiRow = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();

      press(getRemoveButtons()[0], "Enter");
      press(getRemoveButtons()[0], " ");
      fixture.detectChanges();

      expect(select.isOpen()).toBe(false);
    });

    it("removes a tag on click without opening the list", fakeAsync(() => {
      host.allowMultiple = true;
      host.clearableTags = true;
      host.multiRow = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();

      getRemoveButtons()[0].click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
      expect(host.control.value).toEqual(["Option 2"]);
    }));

    it("moves focus to the next remove button, then to the combobox when no tags remain", fakeAsync(() => {
      host.allowMultiple = true;
      host.clearableTags = true;
      host.multiRow = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();

      getRemoveButtons()[0].click();
      fixture.detectChanges();
      tick();
      expect(document.activeElement).toBe(getRemoveButtons()[0]);
      expect(getTags()[0].textContent).toContain("Option 2");

      getRemoveButtons()[0].click();
      fixture.detectChanges();
      tick();
      expect(document.activeElement).toBe(getCombobox());
    }));

    it("does not open the list when the clear button is pressed or clicked", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      press(getClearButton(), "Enter");
      fixture.detectChanges();
      expect(select.isOpen()).toBe(false);

      getClearButton().click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
      expect(host.control.value).toBeNull();
      expect(document.activeElement).toBe(getCombobox());
    }));

    it("opens and focuses the combobox when the empty field area is clicked", fakeAsync(() => {
      host.allowMultiple = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1"]);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(true);
    }));

    it("toggles a non-searchable select from the arrow through the field's handler", fakeAsync(() => {
      const arrow = hostEl.querySelector(".tedi-select__arrow") as HTMLElement;

      arrow.click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      arrow.click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(false);
      expect(document.activeElement).toBe(getCombobox());
    }));

    describe("list placement", () => {
      const proto = HTMLElement.prototype as any;
      let showPopover: jest.Mock;

      beforeEach(() => {
        showPopover = jest.fn();
        proto.showPopover = showPopover;
      });

      afterEach(() => {
        delete proto.showPopover;
      });

      const open = () => {
        getTrigger().click();
        fixture.detectChanges();
        tick();
      };

      it("shows the list as a popover right after the field", fakeAsync(() => {
        const freshFixture = TestBed.createComponent(TestHostComponent);
        freshFixture.detectChanges();
        fixture = freshFixture;
        hostEl = freshFixture.nativeElement;
        select = freshFixture.debugElement.query(
          By.directive(SelectComponent),
        ).componentInstance;

        open();

        const popover = getTrigger().nextElementSibling as HTMLElement;
        expect(popover.getAttribute("popover")).toBe("manual");
        expect(popover.classList).toContain("tedi-select__popover");
        expect(popover.querySelector('[role="listbox"]')).toBeTruthy();
        expect(showPopover).toHaveBeenCalledTimes(1);

        select.toggleIsOpen(true);
        fixture.detectChanges();
        tick();
        open();

        expect(getTrigger().nextElementSibling).toBe(popover);
        expect(showPopover).toHaveBeenCalledTimes(2);
      }));

      it("keeps the list in the shared container without the Popover API", fakeAsync(() => {
        open();

        const listbox = document.querySelector('[role="listbox"]')!;
        expect(hostEl.contains(listbox)).toBe(false);
        expect(
          TestBed.inject(OverlayContainer)
            .getContainerElement()
            .contains(listbox),
        ).toBe(true);
      }));

      it("uses CDK's own inline popover location when it has one", () => {
        const strategy = FlexibleConnectedPositionStrategy.prototype as any;
        strategy.withPopoverLocation = jest.fn();
        Object.defineProperty(CdkConnectedOverlay.prototype, "usePopover", {
          value: "global",
          writable: true,
          configurable: true,
        });

        try {
          const cdkFixture = TestBed.createComponent(TestHostComponent);
          cdkFixture.detectChanges();
          const overlay = cdkFixture.debugElement
            .query(By.directive(SelectComponent))
            .componentInstance.connectedOverlay() as any;

          expect(overlay.usePopover).toBe("inline");
        } finally {
          delete strategy.withPopoverLocation;
          delete (CdkConnectedOverlay.prototype as any).usePopover;
        }
      });
    });

    it("keeps Escape in the open list from reaching the page", fakeAsync(() => {
      const onDocumentKeydown = jest.fn();
      document.addEventListener("keydown", onDocumentKeydown);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      press(document.querySelector("[cdkListbox]") as HTMLElement, "Escape");
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
      expect(onDocumentKeydown).not.toHaveBeenCalled();
      document.removeEventListener("keydown", onDocumentKeydown);
    }));
  });

  describe("search input active descendant", () => {
    const activeOptionId = () =>
      document.querySelector(".cdk-option-active")?.id ?? null;

    it("mirrors the option made active with the arrow keys and drops it on close", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      const input = getSearchInput();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();

      const id = activeOptionId();
      expect(id).toBeTruthy();
      expect(getSearchInput().getAttribute("aria-activedescendant")).toBe(id);
      expect(document.activeElement).toBe(getSearchInput());

      getSearchInput().dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape" }),
      );
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
      expect(getSearchInput().hasAttribute("aria-activedescendant")).toBe(
        false,
      );
    }));

    it("drops an id whose option was filtered out", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      const input = getSearchInput();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      const id = getSearchInput().getAttribute("aria-activedescendant")!;
      const activeLabel = document.getElementById(id)!.textContent!.trim();

      input.value = activeLabel === "Option 3" ? "Option 1" : "Option 3";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const current = getSearchInput().getAttribute("aria-activedescendant");
      if (current) {
        expect(document.getElementById(current)).toBeTruthy();
      }
      expect(current).not.toBe(id);
    }));

    it("mirrors the active row of the virtual-scroll listbox", fakeAsync(() => {
      (Element.prototype as any).scrollTo = jest.fn();
      host.searchable = true;
      host.virtualScroll = true;
      host.virtualItemSize = 40;
      fixture.detectChanges();

      const input = getSearchInput();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
      fixture.detectChanges();
      tick();

      expect(getSearchInput().getAttribute("aria-activedescendant")).toBe(
        select.activeDescendantId(),
      );
      expect(select.activeDescendantId()).toBeTruthy();
    }));

    it("has no active descendant on a non-searchable combobox", () => {
      expect(getCombobox().hasAttribute("aria-activedescendant")).toBe(false);
    });
  });

  describe("grid options", () => {
    it("names each option from its label", fakeAsync(() => {
      host.useOptionTemplate = true;
      host.dropdownType = "grid";
      host.items = [
        { id: 1, name: "Red" },
        { id: 2, name: "Blue" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(getOptions().map((o) => o.getAttribute("aria-label"))).toEqual([
        "Red",
        "Blue",
      ]);
    }));

    it("leaves menu options named by their content", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(getOptions()[0].hasAttribute("aria-label")).toBe(false);
    }));
  });

  describe("label tooltip", () => {
    it("should not render the tooltip info button by default", () => {
      expect(hostEl.querySelector("[tedi-info-button]")).toBeNull();
    });

    it("should render the tooltip info button as a sibling of the label when tooltip is set", () => {
      host.tooltip = "More info about this field";
      fixture.detectChanges();

      const labelRow = hostEl.querySelector("tedi-label-row");
      expect(labelRow).toBeTruthy();
      const infoButton = labelRow?.querySelector("[tedi-info-button]");
      expect(infoButton).toBeTruthy();
      expect(getLabel().contains(infoButton as Node)).toBe(false);
    });

    it("should not open the dropdown when clicking the tooltip info button", fakeAsync(() => {
      host.tooltip = "More info about this field";
      fixture.detectChanges();

      const infoButton = hostEl.querySelector(
        "[tedi-info-button]",
      ) as HTMLElement;
      infoButton.click();
      fixture.detectChanges();
      tick();

      expect(select.isOpen()).toBe(false);
    }));

    it("should restore focus to the trigger, not the tooltip, when closing with a tooltip present", fakeAsync(() => {
      host.tooltip = "More info about this field";
      fixture.detectChanges();

      getCombobox().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      select.toggleIsOpen(true);
      fixture.detectChanges();
      tick();

      expect(select.triggerRef()?.nativeElement).toBe(getTrigger());
      expect(document.activeElement).toBe(getCombobox());
    }));

    it("should keep focus on another element that was clicked while the dropdown was open", fakeAsync(() => {
      const other = document.createElement("button");
      document.body.appendChild(other);

      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.isOpen()).toBe(true);

      other.focus();
      other.click();
      fixture.detectChanges();
      tick(500);
      fixture.detectChanges();

      expect(select.isOpen()).toBe(false);
      expect(document.activeElement).toBe(other);

      other.remove();
    }));

    it("should restore focus to the trigger when closing with Escape", fakeAsync(() => {
      getCombobox().click();
      fixture.detectChanges();
      tick();

      const listbox = document.querySelector("[cdkListbox]") as HTMLElement;
      listbox.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      fixture.detectChanges();
      tick(500);
      fixture.detectChanges();

      expect(select.isOpen()).toBe(false);
      expect(document.activeElement).toBe(getCombobox());
    }));
  });

  describe("external label association", () => {
    it("should reference the built-in label via aria-labelledby on the trigger", () => {
      expect(getCombobox().getAttribute("aria-labelledby")).toBe(
        getLabel().getAttribute("id"),
      );
    });

    it("should fall back to a consumer aria-labelledby when there is no built-in label", () => {
      host.label = "";
      host.ariaLabelledby = "external-label-id";
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-labelledby")).toBe(
        "external-label-id",
      );
      expect(getCombobox().getAttribute("aria-label")).toBeNull();
    });

    it("should prefer the built-in label over a consumer aria-labelledby", () => {
      host.ariaLabelledby = "external-label-id";
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-labelledby")).toBe(
        getLabel().getAttribute("id"),
      );
    });

    it("should expose aria-label when no labelledby reference is available", () => {
      host.label = "";
      host.ariaLabel = "Page size";
      fixture.detectChanges();

      expect(getCombobox().getAttribute("aria-label")).toBe("Page size");
      expect(getCombobox().getAttribute("aria-labelledby")).toBeNull();
    });

    it("should open the dropdown when clicking an external label referenced via ariaLabelledby", fakeAsync(() => {
      const externalLabel = document.createElement("span");
      externalLabel.id = "external-label-id";
      document.body.appendChild(externalLabel);

      try {
        host.label = "";
        host.ariaLabelledby = "external-label-id";
        fixture.detectChanges();
        tick();

        externalLabel.click();
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);

        select.toggleIsOpen(true);
        tick();
      } finally {
        document.body.removeChild(externalLabel);
      }
    }));

    it("should not wire external label clicks when the built-in label is set", fakeAsync(() => {
      const externalLabel = document.createElement("span");
      externalLabel.id = "external-label-id";
      document.body.appendChild(externalLabel);

      try {
        host.ariaLabelledby = "external-label-id";
        fixture.detectChanges();
        tick();

        externalLabel.click();
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(false);
      } finally {
        document.body.removeChild(externalLabel);
      }
    }));

    it("should wire clicks for every id in a space-separated ariaLabelledby", fakeAsync(() => {
      const labelA = document.createElement("span");
      labelA.id = "ext-label-a";
      const labelB = document.createElement("span");
      labelB.id = "ext-label-b";
      document.body.appendChild(labelA);
      document.body.appendChild(labelB);

      try {
        host.label = "";
        host.ariaLabelledby = "ext-label-a ext-label-b";
        fixture.detectChanges();
        tick();

        labelB.click();
        fixture.detectChanges();
        tick();

        expect(select.isOpen()).toBe(true);

        select.toggleIsOpen(true);
        tick();
      } finally {
        document.body.removeChild(labelA);
        document.body.removeChild(labelB);
      }
    }));
  });

  describe("search focus and blur", () => {
    it("should set searchFocused to false and mark as touched on blur", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const searchInput = getSearchInput();
      searchInput.dispatchEvent(new Event("focus"));
      fixture.detectChanges();
      expect(select.searchFocused()).toBe(true);

      searchInput.dispatchEvent(new Event("blur"));
      fixture.detectChanges();
      expect(select.searchFocused()).toBe(false);
    }));
  });

  describe("template context guards", () => {
    it("SelectOptionTemplateDirective ngTemplateContextGuard should return true", () => {
      expect(
        SelectOptionTemplateDirective.ngTemplateContextGuard(
          {} as SelectOptionTemplateDirective,
          {},
        ),
      ).toBe(true);
    });

    it("SelectValueTemplateDirective ngTemplateContextGuard should return true", () => {
      expect(
        SelectValueTemplateDirective.ngTemplateContextGuard(
          {} as SelectValueTemplateDirective,
          {},
        ),
      ).toBe(true);
    });
  });

  describe("calculateVisibleTags", () => {
    let clientWidthSpy: jest.SpyInstance;
    let offsetWidthSpy: jest.SpyInstance;
    let styleSpy: jest.SpyInstance;

    afterEach(() => {
      clientWidthSpy?.mockRestore();
      offsetWidthSpy?.mockRestore();
      styleSpy?.mockRestore();
    });

    const mockSearchInputBasis = (basis: string) => {
      const real = window.getComputedStyle.bind(window);
      styleSpy = jest
        .spyOn(window, "getComputedStyle")
        .mockImplementation(((el: Element, pseudo?: string | null) =>
          (el as HTMLElement).classList?.contains("tedi-select__search-input")
            ? ({ flexBasis: basis } as unknown as CSSStyleDeclaration)
            : real(
                el as HTMLElement,
                pseudo ?? undefined,
              )) as typeof window.getComputedStyle);
    };

    it("should calculate visible tags for single-row multiselect", fakeAsync(() => {
      host.allowMultiple = true;
      host.multiRow = false;
      host.clearableTags = true;
      host.items = ["Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5"];
      host.control.setValue(["Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5"]);

      // Mock trigger clientWidth=300, arrow offsetWidth=24, each tag=60
      clientWidthSpy = jest
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__trigger")) return 300;
          return 0;
        });
      offsetWidthSpy = jest
        .spyOn(HTMLElement.prototype, "offsetWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__arrow")) return 24;
          if (this.tagName === "TEDI-TAG") return 60;
          return 0;
        });

      fixture.detectChanges();
      tick();

      expect(select.visibleTagsCount()).toBeGreaterThanOrEqual(1);
    }));

    it("should show at least one tag even if none fit", fakeAsync(() => {
      host.allowMultiple = true;
      host.multiRow = false;
      host.clearableTags = true;
      host.items = ["Tag 1", "Tag 2"];
      host.control.setValue(["Tag 1", "Tag 2"]);

      // Trigger very small, tags too wide
      clientWidthSpy = jest
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__trigger")) return 50;
          return 0;
        });
      offsetWidthSpy = jest
        .spyOn(HTMLElement.prototype, "offsetWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__arrow")) return 24;
          if (this.tagName === "TEDI-TAG") return 100;
          return 0;
        });

      fixture.detectChanges();
      tick();

      expect(select.visibleTagsCount()).toBe(1);
    }));

    it("should hold back the search input's reserve so long tags, the counter and the gaps still fit a narrow trigger", fakeAsync(() => {
      host.allowMultiple = true;
      host.multiRow = false;
      host.searchable = true;
      host.clearableTags = true;
      host.items = [
        "A very long tag label",
        "Another very long tag label",
        "A third very long tag label",
      ];
      fixture.detectChanges();
      host.control.setValue([...host.items]);

      const TRIGGER = 300;
      const ARROW = 24;
      const TAG = 100;
      const RESERVE = 80;
      mockSearchInputBasis(`${RESERVE}px`);
      clientWidthSpy = jest
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__trigger")) return TRIGGER;
          return 0;
        });
      offsetWidthSpy = jest
        .spyOn(HTMLElement.prototype, "offsetWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__arrow")) return ARROW;
          if (this.tagName === "TEDI-TAG") return TAG;
          return 0;
        });

      select.searchTerm.set("long");
      fixture.detectChanges();
      tick();

      expect(select.visibleTagsCount()).toBe(1);
      expect(select.hiddenTagsCount()).toBe(2);

      const demand = TAG + TAG_GAP + COUNTER_TAG_WIDTH + TAG_GAP + RESERVE;
      expect(demand).toBeLessThanOrEqual(TRIGGER - ARROW);
    }));

    it("should keep the same tags visible when the search input gains or loses focus", fakeAsync(() => {
      host.allowMultiple = true;
      host.multiRow = false;
      host.searchable = true;
      host.items = ["Tag 1", "Tag 2", "Tag 3"];
      fixture.detectChanges();
      host.control.setValue(["Tag 1", "Tag 2", "Tag 3"]);

      clientWidthSpy = jest
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__trigger")) return 200;
          return 0;
        });
      offsetWidthSpy = jest
        .spyOn(HTMLElement.prototype, "offsetWidth", "get")
        .mockImplementation(function (this: HTMLElement) {
          if (this.classList.contains("tedi-select__arrow")) return 24;
          if (this.tagName === "TEDI-TAG") return 60;
          return 0;
        });

      fixture.detectChanges();
      tick();
      const settled = select.visibleTagsCount();

      const searchInput = getSearchInput();
      searchInput.dispatchEvent(new Event("blur"));
      fixture.detectChanges();
      tick();
      expect(select.visibleTagsCount()).toBe(settled);

      searchInput.dispatchEvent(new Event("focus"));
      fixture.detectChanges();
      tick();
      expect(select.visibleTagsCount()).toBe(settled);
    }));
  });

  describe("clearSearchOnSelect", () => {
    it("should clear search term after picking an option in searchable multiselect when true", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      host.clearSearchOnSelect = true;
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.searchTerm()).toBe("");
    }));

    it("should keep search term after picking an option in searchable multiselect when false (default)", fakeAsync(() => {
      host.allowMultiple = true;
      host.searchable = true;
      fixture.detectChanges();
      tick();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(select.searchTerm()).toBe("Option 1");
    }));

    it("should clear the search term when a searchable single select takes a value", fakeAsync(() => {
      host.searchable = true;
      host.clearSearchOnSelect = true;
      fixture.detectChanges();
      tick();

      select.searchTerm.set("Opt");
      expect(select.isOpen()).toBe(false);

      select.handleValueChange({ value: ["Option 1"] });
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
      expect(select.searchTerm()).toBe("");
    }));

    it("should keep the search term when a searchable single select takes a value and the flag is false", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();
      tick();

      select.searchTerm.set("Opt");
      expect(select.isOpen()).toBe(false);

      select.handleValueChange({ value: ["Option 1"] });
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
      expect(select.searchTerm()).toBe("Opt");
    }));
  });

  describe("Outputs", () => {
    it("selectionChange should emit the new value on single-select pick", fakeAsync(() => {
      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith("Option 1");
    }));

    it("selectionChange should emit the array on multi-select pick", fakeAsync(() => {
      host.allowMultiple = true;
      fixture.detectChanges();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const options = getOptions();
      options[0].click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith(["Option 1"]);
    }));

    it("selectionChange should emit on tag deselect", fakeAsync(() => {
      host.allowMultiple = true;
      host.clearableTags = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      const tags = getTags();
      const closeBtn = tags[0].querySelector(
        "[tedi-closing-button]",
      ) as HTMLElement;
      closeBtn.click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith(["Option 2"]);
    }));

    it("selectionChange should emit on select-all", fakeAsync(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      getSelectAllOption().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith(["Option 1", "Option 2", "Option 3"]);
    }));

    it("selectionChange should emit on group toggle", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A1", category: "A" },
        { id: 2, name: "A2", category: "A" },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "category";
      host.allowMultiple = true;
      host.selectableGroups = true;
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const groupHeaders = document.querySelectorAll(
        ".tedi-select__group-name--selectable",
      );
      (groupHeaders[0] as HTMLElement).click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith([1, 2]);
    }));

    it("selectionChange should emit null on clear in single-select", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getClearButton().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith(null);
    }));

    it("selectionChange should emit empty array on clear in multi-select", fakeAsync(() => {
      host.allowMultiple = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 2"]);
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.selectionChange.subscribe(spy);

      getClearButton().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith([]);
    }));

    it("cleared should emit on clear button click", fakeAsync(() => {
      host.control.setValue("Option 1");
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.cleared.subscribe(spy);

      getClearButton().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledTimes(1);
    }));

    it("searchChange should emit the current search term", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      const spy = jest.fn();
      select.searchChange.subscribe(spy);

      const input = getSearchInput();
      input.value = "Opt";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledWith("Opt");
    }));

    it("opened should emit when dropdown opens", fakeAsync(() => {
      const spy = jest.fn();
      select.opened.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledTimes(1);
    }));

    it("closed should emit when dropdown closes via outside click", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.closed.subscribe(spy);

      document.body.click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledTimes(1);
    }));

    it("closed should emit when dropdown closes via toggle", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.closed.subscribe(spy);

      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(spy).toHaveBeenCalledTimes(1);
    }));

    it("opened should not emit when already open", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const spy = jest.fn();
      select.opened.subscribe(spy);

      // Trigger another open while already open
      (select as any).openDropdown();
      fixture.detectChanges();
      tick();

      expect(spy).not.toHaveBeenCalled();
    }));
  });

  describe("name / hidden form inputs", () => {
    function hiddenInputs(): HTMLInputElement[] {
      return Array.from(
        hostEl.querySelectorAll<HTMLInputElement>('input[type="hidden"]'),
      );
    }

    it("renders no hidden input when name is not set", () => {
      host.control.setValue("Option 1");
      fixture.detectChanges();

      expect(hiddenInputs()).toHaveLength(0);
    });

    it("submits the selected value under the given name", () => {
      host.name = "country";
      host.control.setValue("Option 2");
      fixture.detectChanges();

      const inputs = hiddenInputs();
      expect(inputs).toHaveLength(1);
      expect(inputs[0].name).toBe("country");
      expect(inputs[0].value).toBe("Option 2");
    });

    it("renders one empty hidden input when nothing is selected", () => {
      host.name = "country";
      fixture.detectChanges();

      const inputs = hiddenInputs();
      expect(inputs).toHaveLength(1);
      expect(inputs[0].value).toBe("");
    });

    it("renders one hidden input per selected value in multiselect", () => {
      host.name = "countries";
      host.allowMultiple = true;
      fixture.detectChanges();
      host.control.setValue(["Option 1", "Option 3"]);
      fixture.detectChanges();

      expect(hiddenInputs().map((i) => i.value)).toEqual([
        "Option 1",
        "Option 3",
      ]);
      expect(hiddenInputs().every((i) => i.name === "countries")).toBe(true);
    });

    it("uses the bound value rather than the whole option object", () => {
      host.name = "country";
      host.items = [
        { label: "Estonia", id: "EE" },
        { label: "Finland", id: "FI" },
      ];
      host.bindValue = "id";
      fixture.detectChanges();
      host.control.setValue("FI");
      fixture.detectChanges();

      expect(hiddenInputs()[0].value).toBe("FI");
    });

    it("disables the hidden input while the select is disabled, so it is not submitted", () => {
      host.name = "country";
      host.control.setValue("Option 1");
      fixture.detectChanges();
      expect(hiddenInputs()[0].disabled).toBe(false);

      host.control.disable();
      fixture.detectChanges();

      expect(hiddenInputs()[0].disabled).toBe(true);
    });
  });

  describe("combobox aria-invalid / aria-describedby", () => {
    function combobox(): HTMLElement {
      const all = hostEl.querySelectorAll<HTMLElement>('[role="combobox"]');
      expect(all).toHaveLength(1);
      return all[0];
    }

    it("sets neither attribute by default", () => {
      expect(combobox().hasAttribute("aria-invalid")).toBe(false);
      expect(combobox().hasAttribute("aria-describedby")).toBe(false);
    });

    it("marks the combobox invalid in the error state", () => {
      host.state = "error";
      fixture.detectChanges();

      expect(combobox().getAttribute("aria-invalid")).toBe("true");
    });

    it("does not mark the combobox invalid in the valid state", () => {
      host.state = "valid";
      fixture.detectChanges();

      expect(combobox().hasAttribute("aria-invalid")).toBe(false);
    });

    it("describes the combobox with its feedback text", () => {
      host.feedbackText = { text: "Pick a city", type: "error" };
      fixture.detectChanges();

      const feedback = hostEl.querySelector("tedi-feedback-text");
      expect(feedback?.id).toBe("test-select-feedback");
      expect(combobox().getAttribute("aria-describedby")).toBe(
        "test-select-feedback",
      );
    });

    it.each([false, true])(
      "sets both attributes on the searchable input (multiselect: %s)",
      (allowMultiple) => {
        host.searchable = true;
        host.allowMultiple = allowMultiple;
        host.state = "error";
        host.feedbackText = { text: "Pick a city", type: "error" };
        fixture.detectChanges();

        const box = combobox();
        expect(box.tagName).toBe("INPUT");
        expect(box.getAttribute("aria-invalid")).toBe("true");
        expect(box.getAttribute("aria-describedby")).toBe(
          "test-select-feedback",
        );
      },
    );
  });

  describe("Virtual scroll", () => {
    const getVirtualListbox = () =>
      document.querySelector(".tedi-select__options--virtual") as HTMLElement;

    beforeEach(() => {
      // jsdom does not implement Element.scrollTo, which CdkVirtualScrollViewport
      // calls from scrollToIndex during keyboard navigation.
      (Element.prototype as any).scrollTo = jest.fn();
      host.virtualScroll = true;
      host.virtualItemSize = 40;
      fixture.detectChanges();
    });

    it("virtualize is true for a flat menu list", () => {
      expect(select.virtualize()).toBe(true);
    });

    it("virtualize is false when groupBy is set", () => {
      host.items = [{ id: 1, name: "A", cat: "X" }];
      host.bindLabel = "name";
      host.bindValue = "id";
      host.groupBy = "cat";
      fixture.detectChanges();

      expect(select.virtualize()).toBe(false);
    });

    it("renders a listbox with a virtual scroll viewport when open", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      const listbox = getVirtualListbox();
      expect(listbox).toBeTruthy();
      expect(listbox.getAttribute("role")).toBe("listbox");
      expect(
        document.querySelector("cdk-virtual-scroll-viewport"),
      ).toBeTruthy();
    }));

    it("does not instantiate a cdkListbox in virtual mode", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(document.querySelector("[cdkListbox]")).toBeFalsy();
    }));

    it("marks the first option active on open and exposes aria-activedescendant", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      expect(select.activeIndex()).toBe(0);
      expect(select.activeDescendantId()).toBe("test-select-listbox-option-0");
      expect(getVirtualListbox().getAttribute("aria-activedescendant")).toBe(
        "test-select-listbox-option-0",
      );
    }));

    it("ArrowDown moves the active option forward", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      getVirtualListbox().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
      );
      fixture.detectChanges();
      tick();

      expect(select.activeIndex()).toBe(1);
      expect(select.activeDescendantId()).toBe("test-select-listbox-option-1");
    }));

    it("ArrowUp wraps from the first option to the last", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      getVirtualListbox().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }),
      );
      fixture.detectChanges();
      tick();

      expect(select.activeIndex()).toBe(2);
    }));

    it("skips disabled options during navigation", fakeAsync(() => {
      host.items = [
        { id: 1, name: "A", disabled: false },
        { id: 2, name: "B", disabled: true },
        { id: 3, name: "C", disabled: false },
      ];
      host.bindLabel = "name";
      host.bindValue = "id";
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      getVirtualListbox().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
      );
      fixture.detectChanges();
      tick();

      expect(select.activeIndex()).toBe(2);
    }));

    it("selects an option on click and closes in single select", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      select.onVirtualOptionClick(select.filteredOptions()[0]);
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
      expect(select.isOpen()).toBe(false);
    }));

    it("Enter selects the active option", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();

      getVirtualListbox().dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1"]);
    }));

    it("toggles options in multiselect without closing", fakeAsync(() => {
      host.allowMultiple = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      select.onVirtualOptionClick(select.filteredOptions()[0]);
      select.onVirtualOptionClick(select.filteredOptions()[1]);
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 1", "Option 2"]);
      expect(select.isOpen()).toBe(true);

      select.onVirtualOptionClick(select.filteredOptions()[0]);
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual(["Option 2"]);
    }));

    it("renders and toggles a pinned select-all row", fakeAsync(() => {
      host.allowMultiple = true;
      host.showSelectAll = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const selectAll = document.querySelector(
        '[id="test-select-listbox-select-all"]',
      ) as HTMLElement;
      expect(selectAll).toBeTruthy();
      expect(selectAll.getAttribute("role")).toBe("option");

      selectAll.click();
      fixture.detectChanges();
      tick();

      expect(select.selectedValues()).toEqual([
        "Option 1",
        "Option 2",
        "Option 3",
      ]);
    }));

    it("filters options via search while staying virtualized", fakeAsync(() => {
      host.searchable = true;
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();
      tick();

      const input = getSearchInput();
      input.value = "Option 1";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      tick();

      expect(select.filteredOptions().length).toBe(1);
      expect(select.virtualize()).toBe(true);
      expect(select.activeIndex()).toBe(0);
    }));

    it("closing resets the active index", fakeAsync(() => {
      getTrigger().click();
      fixture.detectChanges();
      tick();
      expect(select.activeIndex()).toBe(0);

      select.toggleIsOpen(true);
      fixture.detectChanges();
      tick();

      expect(select.activeIndex()).toBe(-1);
    }));
  });
});

@Component({
  standalone: true,
  template: `
    <tedi-select
      inputId="ngmodel-select"
      [options]="items"
      bindLabel="label"
      bindValue="value"
      [ngModel]="selected"
    />
  `,
  imports: [SelectComponent, FormsModule],
})
class NgModelHostComponent {
  items = [
    { value: 10, label: "10" },
    { value: 25, label: "25" },
  ];
  selected: number | undefined = 10;
}

@Component({
  standalone: true,
  template: `
    <tedi-select
      inputId="value-select"
      [options]="items"
      bindLabel="label"
      bindValue="value"
      placeholder="Pick one"
      [allowMultiple]="allowMultiple"
      [value]="selected"
      (selectionChange)="emitted = $event"
    />
  `,
  imports: [SelectComponent],
})
class ValueHostComponent {
  items = [
    { value: 10, label: "10" },
    { value: 25, label: "25" },
    { value: 50, label: "50" },
  ];
  allowMultiple = false;
  selected: unknown = 10;
  emitted: unknown = undefined;
}

describe("SelectComponent [value] input", () => {
  const createHost = (setUp: (host: ValueHostComponent) => void = () => {}) => {
    TestBed.configureTestingModule({
      imports: [ValueHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ValueHostComponent);
    setUp(fixture.componentInstance);
    return fixture;
  };

  const labelText = (fixture: ComponentFixture<unknown>) =>
    (
      fixture.nativeElement.querySelector(
        ".tedi-select__label",
      ) as HTMLElement | null
    )?.textContent?.trim();

  const selectOf = (fixture: ComponentFixture<unknown>) =>
    fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;

  it("renders the bound value's label on the first change-detection pass", () => {
    const fixture = createHost();

    // No await, no tick: this is what the browser paints on the first frame,
    // before any microtask has run.
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("10");
  });

  it("resolves the label through bindLabel/bindValue, not the raw value", () => {
    const fixture = createHost((h) => {
      h.items = [
        { value: 10, label: "Ten" },
        { value: 25, label: "Twenty-five" },
      ];
      h.selected = 25;
    });
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("Twenty-five");
  });

  it("shows the placeholder when the value input is never set", () => {
    const fixture = createHost((h) => (h.selected = undefined));
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("Pick one");
    expect(selectOf(fixture).selectedValues()).toEqual([]);
  });

  it("treats an explicit null as no selection", () => {
    const fixture = createHost((h) => (h.selected = null));
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("Pick one");
  });

  it("clears the selection when the value is set back to undefined", () => {
    const fixture = createHost();
    fixture.detectChanges();
    expect(labelText(fixture)).toBe("10");

    fixture.componentInstance.selected = undefined;
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("Pick one");
    expect(selectOf(fixture).selectedValues()).toEqual([]);
  });

  it("follows later value changes", () => {
    const fixture = createHost();
    fixture.detectChanges();

    fixture.componentInstance.selected = 50;
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("50");
  });

  it("accepts an array in multi-select mode", () => {
    const fixture = createHost((h) => {
      h.allowMultiple = true;
      h.selected = [10, 50];
    });
    fixture.detectChanges();

    expect(selectOf(fixture).selectedLabels()).toEqual(["10", "50"]);
  });

  it("keeps the selection when allowMultiple is toggled", () => {
    const fixture = createHost();
    fixture.detectChanges();
    expect(selectOf(fixture).selectedValues()).toEqual([10]);

    fixture.componentInstance.allowMultiple = true;
    fixture.detectChanges();

    expect(selectOf(fixture).selectedValues()).toEqual([10]);
  });

  it("emits selectionChange and updates the label when a value is picked", fakeAsync(() => {
    const fixture = createHost();
    fixture.detectChanges();

    (
      fixture.nativeElement.querySelector(
        ".tedi-select__trigger",
      ) as HTMLElement
    ).click();
    fixture.detectChanges();
    tick();

    (
      document.querySelectorAll(".tedi-dropdown-item")[1] as HTMLElement
    ).click();
    fixture.detectChanges();
    tick();

    expect(fixture.componentInstance.emitted).toBe(25);
    expect(labelText(fixture)).toBe("25");
  }));

  it("re-applies the bound value when the consumer ignores selectionChange", fakeAsync(() => {
    const fixture = createHost();
    fixture.detectChanges();

    selectOf(fixture).selectedValues.set([50]);
    fixture.detectChanges();
    expect(labelText(fixture)).toBe("50");

    fixture.componentInstance.selected = 25;
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("25");
  }));
});

@Component({
  standalone: true,
  template: `
    <tedi-select
      inputId="guard-select"
      [options]="items"
      bindLabel="label"
      bindValue="value"
      [allowMultiple]="allowMultiple"
      [formControl]="control"
      (selectionChange)="emitted = $event"
    />
  `,
  imports: [SelectComponent, ReactiveFormsModule],
})
class CvaGuardHostComponent {
  items = [
    { value: 10, label: "10" },
    { value: 25, label: "25" },
    { value: 50, label: "50" },
  ];
  allowMultiple = false;
  control = new FormControl<unknown>(null);
  emitted: unknown = undefined;
}

describe("SelectComponent existing-behaviour guards", () => {
  const createHost = (
    setUp: (host: CvaGuardHostComponent) => void = () => {},
  ) => {
    TestBed.configureTestingModule({
      imports: [CvaGuardHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(CvaGuardHostComponent);
    setUp(fixture.componentInstance);
    return fixture;
  };

  const labelText = (fixture: ComponentFixture<unknown>) =>
    (
      fixture.nativeElement.querySelector(
        ".tedi-select__label",
      ) as HTMLElement | null
    )?.textContent?.trim();

  it("renders a formControl's initial value on the first change-detection pass", () => {
    const fixture = createHost((h) => h.control.setValue(25));
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("25");
  });

  it("reflects later formControl writes", () => {
    const fixture = createHost();
    fixture.detectChanges();
    fixture.componentInstance.control.setValue(50);
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("50");
  });

  it("renders every selected label in multi-select mode", () => {
    const fixture = createHost((h) => {
      h.allowMultiple = true;
      h.control.setValue([10, 50]);
    });
    fixture.detectChanges();

    const select = fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;
    expect(select.selectedLabels()).toEqual(["10", "50"]);
  });

  it("writes back to the formControl and emits selectionChange on UI selection", fakeAsync(() => {
    const fixture = createHost();
    fixture.detectChanges();

    (
      fixture.nativeElement.querySelector(
        ".tedi-select__trigger",
      ) as HTMLElement
    ).click();
    fixture.detectChanges();
    tick();

    (
      document.querySelectorAll(".tedi-dropdown-item")[1] as HTMLElement
    ).click();
    fixture.detectChanges();
    tick();

    expect(fixture.componentInstance.control.value).toBe(25);
    expect(fixture.componentInstance.emitted).toBe(25);
    expect(labelText(fixture)).toBe("25");
  }));

  it("keeps the current selection when allowMultiple is toggled", () => {
    const fixture = createHost((h) => h.control.setValue(25));
    fixture.detectChanges();

    const select = fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;
    expect(select.selectedValues()).toEqual([25]);

    fixture.componentInstance.allowMultiple = true;
    fixture.detectChanges();

    expect(select.selectedValues()).toEqual([25]);
  });

  it("still supports [ngModel] once the microtask queue has flushed", async () => {
    TestBed.configureTestingModule({
      imports: [NgModelHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(NgModelHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(labelText(fixture)).toBe("10");
  });
});

@Component({
  standalone: true,
  imports: [SelectComponent, ReactiveFormsModule],
  template: `
    <tedi-select
      id="default"
      inputId="default"
      [options]="options"
      [formControl]="defaultControl"
    />
    <tedi-select
      id="bare"
      inputId="bare"
      [options]="options"
      [formControl]="bareControl"
      clearable
    />
    <tedi-select
      id="off"
      inputId="off"
      [options]="options"
      [formControl]="offControl"
      clearable="false"
    />
  `,
})
class ClearableDefaultsHostComponent {
  options = [{ label: "Option 1", value: "Option 1" }];
  defaultControl = new FormControl<unknown>("Option 1");
  bareControl = new FormControl<unknown>("Option 1");
  offControl = new FormControl<unknown>("Option 1");
}

describe("SelectComponent clearable", () => {
  let hostEl: HTMLElement;

  beforeEach(fakeAsync(() => {
    TestBed.configureTestingModule({
      imports: [ClearableDefaultsHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ClearableDefaultsHostComponent);
    hostEl = fixture.nativeElement;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  }));

  const clearButton = (id: string) =>
    hostEl.querySelector(`#${id} .tedi-select__clear`);

  it("shows a clear button by default once a value is selected", () => {
    expect(clearButton("default")).toBeTruthy();
  });

  it("treats a bare clearable attribute as true", () => {
    expect(clearButton("bare")).toBeTruthy();
  });

  it('treats clearable="false" as false', () => {
    expect(clearButton("off")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [SelectComponent, ReactiveFormsModule],
  template: `
    <tedi-select
      id="no-empty-option"
      inputId="no-empty-option"
      placeholder="Vali..."
      [options]="cities"
      bindLabel="label"
      bindValue="value"
      [formControl]="emptyString"
    />
    <tedi-select
      id="empty-option"
      inputId="empty-option"
      placeholder="Vali..."
      [options]="statuses"
      bindLabel="label"
      bindValue="value"
      [formControl]="allStatuses"
    />
    <tedi-select
      id="multiple"
      inputId="multiple"
      placeholder="Vali..."
      [allowMultiple]="true"
      [options]="cities"
      bindLabel="label"
      bindValue="value"
      [formControl]="multipleEmpty"
    />
  `,
})
class EmptyStringHostComponent {
  cities = [
    { label: "Tallinn", value: "tallinn" },
    { label: "Tartu", value: "tartu" },
  ];
  statuses = [
    { label: "Kõik", value: "" },
    { label: "Aktiivne", value: "active" },
  ];
  emptyString = new FormControl<string>("");
  allStatuses = new FormControl<string>("");
  multipleEmpty = new FormControl<string[]>([""]);
}

describe("SelectComponent with an empty-string value", () => {
  let fixture: ComponentFixture<EmptyStringHostComponent>;
  let host: EmptyStringHostComponent;

  const render = () => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  };

  beforeEach(fakeAsync(() => {
    TestBed.configureTestingModule({
      imports: [EmptyStringHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    fixture = TestBed.createComponent(EmptyStringHostComponent);
    host = fixture.componentInstance;
    render();
  }));

  const el = (id: string) =>
    fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
  const clearButton = (id: string) =>
    el(id).querySelector(".tedi-select__clear");
  const shownText = (id: string) =>
    el(id).querySelector(".tedi-select__trigger")?.textContent?.trim();

  it("shows a '' form value as empty, with no clear button", () => {
    expect(clearButton("no-empty-option")).toBeNull();
    expect(shownText("no-empty-option")).toContain("Vali...");
  });

  it("leaves the stored value as ''", () => {
    expect(host.emptyString.value).toBe("");
  });

  it("shows '' as empty even when an option has that value", () => {
    expect(clearButton("empty-option")).toBeNull();
    expect(shownText("empty-option")).toContain("Vali...");
  });

  it("resets when the option with value '' is picked", fakeAsync(() => {
    host.allStatuses.setValue("active");
    render();
    expect(clearButton("empty-option")).toBeTruthy();

    (
      el("empty-option").querySelector(".tedi-select__trigger") as HTMLElement
    ).click();
    render();
    const all = Array.from(
      document.querySelectorAll(".tedi-dropdown-item"),
    ).find((item) => item.textContent?.trim() === "Kõik") as HTMLElement;
    all.click();
    render();

    expect(host.allStatuses.value).toBe("");
    expect(clearButton("empty-option")).toBeNull();
    expect(shownText("empty-option")).toContain("Vali...");
  }));

  it("resets through the virtual-scroll path too", fakeAsync(() => {
    host.allStatuses.setValue("active");
    render();
    const select = fixture.debugElement.query(By.css("#empty-option"))
      .componentInstance as SelectComponent;

    select.onVirtualOptionClick(select.normalizedOptions()[0]);
    render();

    expect(select.selectedValues()).toEqual([]);
    expect(host.allStatuses.value).toBe("");
  }));

  it("shows [''] as empty in a multiple select", () => {
    expect(clearButton("multiple")).toBeNull();
    expect(shownText("multiple")).toContain("Vali...");
  });
});

@Component({
  standalone: true,
  imports: [SelectComponent, ReactiveFormsModule],
  template: `
    <tedi-select
      inputId="multi-empty-option"
      [allowMultiple]="true"
      [showSelectAll]="true"
      [selectableGroups]="true"
      groupBy="group"
      [options]="options"
      bindLabel="label"
      bindValue="value"
      [formControl]="control"
    />
  `,
})
class MultiEmptyOptionHostComponent {
  options = [
    { label: "None", value: "", group: "A" },
    { label: "One", value: "one", group: "A" },
    { label: "Two", value: "two", group: "A" },
  ];
  control = new FormControl<string[]>([]);
}

describe("SelectComponent multiselect with an option whose value is ''", () => {
  let fixture: ComponentFixture<MultiEmptyOptionHostComponent>;
  let host: MultiEmptyOptionHostComponent;
  let select: SelectComponent;

  const render = () => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  };

  beforeEach(fakeAsync(() => {
    TestBed.configureTestingModule({
      imports: [MultiEmptyOptionHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    fixture = TestBed.createComponent(MultiEmptyOptionHostComponent);
    host = fixture.componentInstance;
    render();
    select = fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;
  }));

  it("never selects the '' option on click", fakeAsync(() => {
    select.onVirtualOptionClick(select.normalizedOptions()[0]);
    render();
    expect(select.selectedValues()).toEqual([]);
    expect(host.control.value).toEqual([]);
  }));

  it("never selects it through the listbox either", fakeAsync(() => {
    select.handleValueChange({ value: ["", "one"] });
    render();
    expect(select.selectedValues()).toEqual(["one"]);
    expect(host.control.value).toEqual(["one"]);
  }));

  it("leaves it out of select all, so select all can be toggled off again", fakeAsync(() => {
    select.onVirtualSelectAllClick();
    render();
    expect(select.selectedValues()).toEqual(["one", "two"]);
    expect(select.allOptionsSelected()).toBe(true);

    select.onVirtualSelectAllClick();
    render();
    expect(select.selectedValues()).toEqual([]);
  }));

  it("leaves it out of group selection", fakeAsync(() => {
    select.handleValueChange({
      value: [SpecialOptionControls.SELECT_GROUP + "A"],
    });
    render();
    expect(select.selectedValues()).toEqual(["one", "two"]);
    expect(select.isGroupSelected("A")).toBe(true);
    expect(select.isGroupIndeterminate("A")).toBe(false);
  }));
});

describe("SelectComponent in a field context", () => {
  const context = (invalid: boolean): FieldContext => ({
    size: computed(() => "default" as const),
    ownsSurface: computed(() => false),
    invalid: computed(() => invalid),
    valid: computed(() => false),
    disabled: computed(() => false),
    clearable: computed(() => false),
  });

  @Component({
    standalone: true,
    imports: [SelectComponent],
    template: `<tedi-select
      inputId="ctx-select"
      ariaLabel="Riik"
      [options]="options"
    />`,
  })
  class ContextHostComponent {
    options = [{ value: "ee", label: "Eesti" }];
  }

  const render = (invalid: boolean) => {
    TestBed.configureTestingModule({
      imports: [ContextHostComponent],
      providers: [
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        { provide: TEDI_FIELD_CONTEXT, useValue: context(invalid) },
      ],
    });
    const fixture = TestBed.createComponent(ContextHostComponent);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector(
      '[role="combobox"]',
    ) as HTMLElement;
  };

  it("marks the combobox invalid when the field context is invalid", () => {
    expect(render(true).getAttribute("aria-invalid")).toBe("true");
  });

  it("leaves the combobox valid when the field context is valid", () => {
    expect(render(false).hasAttribute("aria-invalid")).toBe(false);
  });
});
