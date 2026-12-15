import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { NumberFieldComponent } from "./number-field.component";
import { LabelComponent } from "../../content/label/label.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { IconComponent } from "../../base/icon/icon.component";
import { TextComponent } from "../../base/text/text.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { TEDI_DESCRIBABLE_CONTROL } from "../form-field/control-described-by";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

describe("NumberFieldComponent", () => {
  let fixture: ComponentFixture<NumberFieldComponent>;
  let component: NumberFieldComponent;
  let el: HTMLElement;

  const liveRegion = () =>
    el.querySelector("[aria-live]:not(tedi-feedback-text)") as HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        NumberFieldComponent,
        LabelComponent,
        ButtonComponent,
        IconComponent,
        TextComponent,
        FeedbackTextComponent,
      ],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });

    fixture = TestBed.createComponent(NumberFieldComponent);
    fixture.componentRef.setInput("inputId", "test-id");
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(component).toBeTruthy();
  });

  it("should initialize with default value (0)", () => {
    expect(component.value()).toBe(0);
  });

  it("should render aria-label on the input when ariaLabel is set and no visible label", () => {
    fixture.componentRef.setInput("ariaLabel", "Väärtus");
    fixture.detectChanges();

    const input = el.querySelector("input") as HTMLInputElement;
    expect(input.getAttribute("aria-label")).toBe("Väärtus");
  });

  it("should not render aria-label when a visible label is provided", () => {
    fixture.componentRef.setInput("label", "Kogus");
    fixture.componentRef.setInput("ariaLabel", "Väärtus");
    fixture.detectChanges();

    const input = el.querySelector("input") as HTMLInputElement;
    expect(input.hasAttribute("aria-label")).toBe(false);
  });

  it("marks the input required and names it from the label alone", () => {
    fixture.componentRef.setInput("label", "Kogus");
    fixture.componentRef.setInput("required", true);
    fixture.detectChanges();

    const input = el.querySelector("input") as HTMLInputElement;
    expect(input.required).toBe(true);
    expect(input.labels?.[0].textContent?.trim()).toBe("Kogus *");
  });

  it("should increment the value on increment button click", () => {
    const onChange = jest.fn<number, [number]>();
    const onTouched = jest.fn();
    component.registerOnChange(onChange);
    component.registerOnTouched(onTouched);

    const buttons = el.querySelectorAll("button");
    const incrementBtn = buttons[1] as HTMLButtonElement;

    incrementBtn.click();
    fixture.detectChanges();

    expect(component.value()).toBe(1);
    expect(onChange).toHaveBeenCalledWith(1);
    expect(onTouched).toHaveBeenCalled();
  });

  it("should decrement the value on decrement button click", () => {
    component.writeValue(5);
    fixture.detectChanges();

    const onChange = jest.fn<number, [number]>();
    component.registerOnChange(onChange);

    const buttons = el.querySelectorAll("button");
    const decrementBtn = buttons[0] as HTMLButtonElement;

    decrementBtn.click();
    fixture.detectChanges();

    expect(component.value()).toBe(4);
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it("should have aria-label on decrement button", () => {
    const decrementBtn = el.querySelector("button") as HTMLButtonElement;
    expect(decrementBtn.getAttribute("aria-label")).toBe("Vähenda");
  });

  it("should have aria-label on increment button", () => {
    const buttons = el.querySelectorAll("button");
    const incrementBtn = buttons[1] as HTMLButtonElement;
    expect(incrementBtn.getAttribute("aria-label")).toBe("Suurenda");
  });

  it("should have aria-hidden icons inside buttons", () => {
    const icons = el.querySelectorAll("tedi-icon");
    icons.forEach((icon) => {
      expect(icon.getAttribute("aria-hidden")).toBe("true");
    });
  });

  it.each([
    ["decrement", 0, "min", 3],
    ["increment", 1, "max", 3],
  ] as const)(
    "keeps the %s button focusable but aria-disabled at the limit",
    (_action, index, limit, value) => {
      component.writeValue(value);
      fixture.componentRef.setInput(limit, value);
      fixture.detectChanges();

      const button = el.querySelectorAll("button")[index] as HTMLButtonElement;
      expect(button.disabled).toBe(false);
      expect(button.getAttribute("aria-disabled")).toBe("true");
    },
  );

  it.each([
    ["decrement", 0, "min"],
    ["increment", 1, "max"],
  ] as const)("ignores %s clicks at the limit", (_action, index, limit) => {
    const onChange = jest.fn();
    component.registerOnChange(onChange);
    component.writeValue(2);
    fixture.componentRef.setInput(limit, 2);
    fixture.detectChanges();

    (el.querySelectorAll("button")[index] as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(component.value()).toBe(2);
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    ["decrement", 0, "min", 1],
    ["increment", 1, "max", 3],
  ] as const)(
    "keeps focus on the %s button when a step reaches the limit",
    (_action, index, limit, limitValue) => {
      component.writeValue(2);
      fixture.componentRef.setInput(limit, limitValue);
      fixture.detectChanges();

      const button = el.querySelectorAll("button")[index] as HTMLButtonElement;
      button.focus();
      button.click();
      fixture.detectChanges();

      expect(component.value()).toBe(limitValue);
      expect(button.getAttribute("aria-disabled")).toBe("true");
      expect(document.activeElement).toBe(button);
    },
  );

  it("should set aria-invalid to true when value is below min", () => {
    component.writeValue(2);
    fixture.componentRef.setInput("min", 5);
    fixture.detectChanges();

    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.getAttribute("aria-invalid")).toBe("true");
  });

  it("should set aria-invalid to true when value is above max", () => {
    component.writeValue(10);
    fixture.componentRef.setInput("max", 5);
    fixture.detectChanges();

    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.getAttribute("aria-invalid")).toBe("true");
  });

  it("should not set aria-invalid when valid", () => {
    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.hasAttribute("aria-invalid")).toBe(false);
  });

  it("should set aria-invalid to true when invalid input is true", () => {
    fixture.componentRef.setInput("invalid", true);
    fixture.detectChanges();

    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.getAttribute("aria-invalid")).toBe("true");
  });

  it("should call onChange when input is changed", () => {
    const onChange = jest.fn<number, [number]>();
    component.registerOnChange(onChange);

    const inputEl = el.querySelector("input") as HTMLInputElement;
    inputEl.value = "10";
    inputEl.dispatchEvent(new Event("input"));
    fixture.detectChanges();

    expect(component.value()).toBe(10);
    expect(onChange).toHaveBeenCalledWith(10);
  });

  it("should call onTouched when input is blurred", () => {
    const onTouched = jest.fn();
    component.registerOnTouched(onTouched);

    const inputEl = el.querySelector("input") as HTMLInputElement;
    inputEl.dispatchEvent(new Event("blur"));
    fixture.detectChanges();

    expect(onTouched).toHaveBeenCalled();
  });

  it("should respect disabled input and disable all controls", () => {
    fixture.componentRef.setInput("disabled", true);
    fixture.detectChanges();

    const inputEl = el.querySelector("input") as HTMLInputElement;
    const buttons = Array.from(
      el.querySelectorAll("button"),
    ) as HTMLButtonElement[];

    expect(component.isDisabled()).toBeTruthy();
    expect(inputEl.disabled).toBeTruthy();
    buttons.forEach((btn) => expect(btn.disabled).toBeTruthy());
  });

  it("writeValue() should default to 0 when given null or undefined", () => {
    component.writeValue(undefined);
    expect(component.value()).toBe(0);
  });

  it("writeValue() should set the passed-in value", () => {
    component.writeValue(42);
    expect(component.value()).toBe(42);
  });

  it("setDisabledState() should toggle formDisabled and disable input & buttons", () => {
    component.setDisabledState(false);
    fixture.detectChanges();

    let inputEl = el.querySelector("input") as HTMLInputElement;
    let buttons = Array.from(
      el.querySelectorAll("button"),
    ) as HTMLButtonElement[];

    expect(component.isDisabled()).toBeFalsy();
    expect(inputEl.disabled).toBeFalsy();
    buttons.forEach((btn) => expect(btn.disabled).toBeFalsy());

    component.setDisabledState(true);
    fixture.detectChanges();

    inputEl = el.querySelector("input") as HTMLInputElement;
    buttons = Array.from(el.querySelectorAll("button")) as HTMLButtonElement[];

    expect(component.isDisabled()).toBeTruthy();
    expect(inputEl.disabled).toBeTruthy();
    buttons.forEach((btn) => expect(btn.disabled).toBeTruthy());
  });

  it("focus() should call focus() on the native input element", () => {
    fixture.detectChanges();
    const inputEl = component.inputRef.nativeElement;
    const spy = jest.spyOn(inputEl, "focus");

    component.focus();

    expect(spy).toHaveBeenCalled();
  });

  it("blur() should call blur() on the native input element and mark touched", () => {
    fixture.detectChanges();
    const inputEl = component.inputRef.nativeElement;
    const blurSpy = jest.spyOn(inputEl, "blur");
    const onTouched = jest.fn();
    component.registerOnTouched(onTouched);

    component.blur();

    expect(blurSpy).toHaveBeenCalled();
    expect(onTouched).toHaveBeenCalled();
  });

  it("should set aria-describedby when feedbackText is provided", () => {
    fixture.componentRef.setInput("feedbackText", {
      text: "Error message",
      type: "error",
    });
    fixture.detectChanges();

    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.getAttribute("aria-describedby")).toBe("test-id-feedback");
  });

  it("should not set aria-describedby when feedbackText is not provided", () => {
    const inputEl = el.querySelector("input") as HTMLInputElement;
    expect(inputEl.getAttribute("aria-describedby")).toBeNull();
  });

  it("should set id on feedback-text element matching aria-describedby", () => {
    fixture.componentRef.setInput("feedbackText", {
      text: "Error message",
      type: "error",
    });
    fixture.detectChanges();

    const feedbackEl = el.querySelector("tedi-feedback-text");
    expect(feedbackEl?.getAttribute("id")).toBe("test-id-feedback");
  });

  describe("aria-describedby", () => {
    const describedBy = () =>
      el.querySelector("input")!.getAttribute("aria-describedby");

    it("is provided as a describable control", () => {
      expect(fixture.debugElement.injector.get(TEDI_DESCRIBABLE_CONTROL)).toBe(
        component,
      );
    });

    it("is absent without feedback text or external ids", () => {
      expect(describedBy()).toBeNull();
    });

    it("includes ids passed to setDescribedBy", () => {
      component.setDescribedBy(["external-error"]);
      fixture.detectChanges();

      expect(describedBy()).toBe("external-error");
    });

    it("lists external ids before the feedback text id", () => {
      fixture.componentRef.setInput("feedbackText", {
        text: "Required",
        type: "error",
      });
      component.setDescribedBy(["external-error", "other"]);
      fixture.detectChanges();

      expect(describedBy()).toBe("external-error other test-id-feedback");
    });

    it("removes the ids when cleared", () => {
      component.setDescribedBy(["external-error"]);
      fixture.detectChanges();
      component.setDescribedBy([]);
      fixture.detectChanges();

      expect(describedBy()).toBeNull();
    });

    it("does not repeat an id that is also the feedback id", () => {
      fixture.componentRef.setInput("feedbackText", { text: "Required" });
      component.setDescribedBy(["test-id-feedback"]);
      fixture.detectChanges();

      expect(describedBy()).toBe("test-id-feedback");
    });
  });
  describe("live region", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    const click = (index: number) => {
      (el.querySelectorAll("button")[index] as HTMLButtonElement).click();
      fixture.detectChanges();
    };

    it("is rendered before any change, polite and not atomic", () => {
      const region = liveRegion();

      expect(region.getAttribute("aria-live")).toBe("polite");
      expect(region.hasAttribute("aria-atomic")).toBe(false);
      expect(region.hasAttribute("role")).toBe(false);
      expect(region.classList).toContain("sr-only");
      expect(region.textContent).toBe("");
    });

    it("announces only the new value on increment", () => {
      click(1);
      jest.runOnlyPendingTimers();

      expect(liveRegion().textContent).toBe("1");
    });

    it("announces the value with its suffix", () => {
      fixture.componentRef.setInput("suffix", "kg");
      component.writeValue(4);
      fixture.detectChanges();

      click(1);
      jest.runOnlyPendingTimers();

      expect(liveRegion().textContent).toBe("5 kg");
    });

    it("announces the new value on decrement", () => {
      component.writeValue(5);
      fixture.detectChanges();

      click(0);
      jest.runOnlyPendingTimers();

      expect(liveRegion().textContent).toBe("4");
    });

    it("clears the previous message before inserting the next", () => {
      click(1);
      jest.runOnlyPendingTimers();
      click(1);

      expect(liveRegion().childNodes.length).toBe(0);

      jest.runOnlyPendingTimers();

      expect(liveRegion().childNodes.length).toBe(1);
      expect(liveRegion().textContent).toBe("2");
    });

    it("inserts a new node for a repeated identical message", () => {
      component.announceValue(5);
      jest.runOnlyPendingTimers();
      const first = liveRegion().firstChild;

      component.announceValue(5);
      jest.runOnlyPendingTimers();

      expect(liveRegion().firstChild).not.toBe(first);
      expect(liveRegion().textContent).toBe("5");
    });

    it("announces only the last of rapid changes", () => {
      click(1);
      click(1);
      jest.runOnlyPendingTimers();

      expect(liveRegion().childNodes.length).toBe(1);
      expect(liveRegion().textContent).toBe("2");
    });

    it("clears the announcement after five seconds", () => {
      click(1);
      jest.advanceTimersByTime(100);
      expect(liveRegion().textContent).toBe("1");

      jest.advanceTimersByTime(4999);
      expect(liveRegion().textContent).toBe("1");

      jest.advanceTimersByTime(1);
      expect(liveRegion().textContent).toBe("");
    });

    it("cancels a pending announcement on destroy", () => {
      const region = liveRegion();
      click(1);
      fixture.destroy();
      jest.runOnlyPendingTimers();

      expect(region.textContent).toBe("");
    });
  });

  describe("stepper button descriptions", () => {
    const buttonDescriptions = () =>
      Array.from(el.querySelectorAll("button")).map((button) =>
        button.getAttribute("aria-describedby"),
      );

    it("reference the built-in label", () => {
      fixture.componentRef.setInput("label", "Kogus");
      fixture.detectChanges();

      const label = el.querySelector("label") as HTMLLabelElement;
      expect(label.id).toBe("test-id-label");
      expect(buttonDescriptions()).toEqual(["test-id-label", "test-id-label"]);
    });

    it("reference a hidden copy of the aria-label without a label", () => {
      fixture.componentRef.setInput("ariaLabel", "Väärtus");
      fixture.detectChanges();

      expect(buttonDescriptions()).toEqual(["test-id-name", "test-id-name"]);
      const text = el.querySelector("#test-id-name") as HTMLElement;
      expect(text.hidden).toBe(true);
      expect(text.textContent).toBe("Väärtus");
    });

    it("prefer the label over the aria-label", () => {
      fixture.componentRef.setInput("ariaLabel", "Väärtus");
      fixture.componentRef.setInput("label", "Kogus");
      fixture.detectChanges();

      expect(buttonDescriptions()).toEqual(["test-id-label", "test-id-label"]);
      expect(el.querySelector("#test-id-name")).toBeNull();
    });

    it("are removed when the built-in label is removed", () => {
      fixture.componentRef.setInput("label", "Kogus");
      fixture.detectChanges();
      fixture.componentRef.setInput("label", undefined);
      fixture.detectChanges();

      expect(buttonDescriptions()).toEqual([null, null]);
    });
  });
});

@Component({
  standalone: true,
  imports: [NumberFieldComponent, LabelComponent],
  template: `
    @if (showLabel) {
      <label tedi-label for="quantity" [attr.id]="labelId">Kogus</label>
    }
    <tedi-number-field inputId="quantity" />
  `,
})
class ExternalLabelHostComponent {
  labelId: string | null = null;
  showLabel = true;
}

describe("NumberFieldComponent with an external label", () => {
  const setup = async (labelId: string | null) => {
    TestBed.configureTestingModule({
      imports: [ExternalLabelHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ExternalLabelHostComponent);
    fixture.componentInstance.labelId = labelId;
    fixture.autoDetectChanges();
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  };

  const buttonDescriptions = (el: HTMLElement) =>
    Array.from(el.querySelectorAll("button")).map((button) =>
      button.getAttribute("aria-describedby"),
    );

  it("gives the label an id and references it from the stepper buttons", async () => {
    const el = await setup(null);

    expect(el.querySelector("label")!.id).toBe("quantity-label");
    expect(buttonDescriptions(el)).toEqual([
      "quantity-label",
      "quantity-label",
    ]);
  });

  it("keeps the label's own id", async () => {
    const el = await setup("my-label");

    expect(el.querySelector("label")!.id).toBe("my-label");
    expect(buttonDescriptions(el)).toEqual(["my-label", "my-label"]);
  });

  it("picks up a label added later", async () => {
    TestBed.configureTestingModule({
      imports: [ExternalLabelHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ExternalLabelHostComponent);
    fixture.componentInstance.showLabel = false;
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(buttonDescriptions(el)).toEqual([null, null]);

    fixture.componentInstance.showLabel = true;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    expect(buttonDescriptions(el)).toEqual([
      "quantity-label",
      "quantity-label",
    ]);
  });

  it("follows a change of the label's id", async () => {
    TestBed.configureTestingModule({
      imports: [ExternalLabelHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ExternalLabelHostComponent);
    fixture.componentInstance.labelId = "my-label";
    fixture.autoDetectChanges();
    await fixture.whenStable();

    fixture.componentInstance.labelId = "renamed-label";
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    expect(buttonDescriptions(fixture.nativeElement)).toEqual([
      "renamed-label",
      "renamed-label",
    ]);
  });
});

@Component({
  standalone: true,
  imports: [NumberFieldComponent, FeedbackTextComponent],
  template: `
    <tedi-number-field
      inputId="quantity"
      aria-describedby="quantity-error"
      [invalid]="true"
    />
    <tedi-feedback-text id="quantity-error" text="Viga" type="error" />
  `,
})
class ExternalErrorHostComponent {}

describe("NumberFieldComponent with an external error text", () => {
  it("describes and invalidates the input", () => {
    TestBed.configureTestingModule({
      imports: [ExternalErrorHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(ExternalErrorHostComponent);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector(
      "input",
    )!;

    expect(input.getAttribute("aria-describedby")).toBe("quantity-error");
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });
});
