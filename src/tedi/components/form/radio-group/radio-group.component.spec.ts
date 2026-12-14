import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import {
  RadioGroupComponent,
  RadioGroupDirection,
} from "./radio-group.component";
import { RadioComponent } from "../radio/radio.component";
import { RadioCardComponent } from "../radio-card/radio-card.component";
import { RadioCardGroupComponent } from "../radio-card-group/radio-card-group.component";
import { LabelComponent } from "../../content/label/label.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { TEDI_DESCRIBABLE_CONTROL } from "../form-field/control-described-by";

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    RadioComponent,
    LabelComponent,
    FeedbackTextComponent,
  ],
  template: `
    <tedi-radio-group [label]="label" [direction]="direction">
      <label tedi-label color="primary" class="flex align-items-center gap-2">
        <input tedi-radio type="radio" name="test" />
        Option 1
      </label>
      <label tedi-label color="primary" class="flex align-items-center gap-2">
        <input tedi-radio type="radio" name="test" />
        Option 2
      </label>
      @if (showFeedback) {
        <tedi-feedback-text text="Hint text" />
      }
    </tedi-radio-group>
  `,
})
class TestHostComponent {
  label?: string;
  direction: RadioGroupDirection = "horizontal";
  showFeedback = false;
}

describe("RadioGroupComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let groupElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    groupElement = fixture.nativeElement.querySelector("tedi-radio-group");
  });

  it("should create component", () => {
    expect(groupElement).toBeTruthy();
    expect(groupElement.classList).toContain("tedi-radio-group");
  });

  it("should not render label when not provided", () => {
    const label = groupElement.querySelector(".tedi-radio-group__label");
    expect(label).toBeFalsy();
  });

  it("should render label when provided", () => {
    fixture.componentInstance.label = "Group Label";
    fixture.detectChanges();
    const label = groupElement.querySelector(".tedi-radio-group__label");
    expect(label).toBeTruthy();
    expect(label?.textContent?.trim()).toBe("Group Label");
  });

  it("should use horizontal direction by default", () => {
    const checks = groupElement.querySelector(".tedi-radio-group__checks");
    expect(checks?.classList).not.toContain(
      "tedi-radio-group__checks--vertical",
    );
  });

  it("should apply vertical direction class", () => {
    fixture.componentInstance.direction = "vertical";
    fixture.detectChanges();
    const checks = groupElement.querySelector(".tedi-radio-group__checks");
    expect(checks?.classList).toContain("tedi-radio-group__checks--vertical");
  });

  it("should project radio content into checks container", () => {
    const checks = groupElement.querySelector(".tedi-radio-group__checks");
    const inputs = checks?.querySelectorAll('input[type="radio"]');
    expect(inputs?.length).toBe(2);
  });

  it("should project feedback text into subtexts container", () => {
    fixture.componentInstance.showFeedback = true;
    fixture.detectChanges();
    const subtexts = groupElement.querySelector(".tedi-radio-group__subtexts");
    const feedbackText = subtexts?.querySelector("tedi-feedback-text");
    expect(feedbackText).toBeTruthy();
  });

  it("should be a radiogroup named by its label when unmanaged", () => {
    fixture.componentInstance.label = "Group Label";
    fixture.detectChanges();
    const label = groupElement.querySelector(".tedi-radio-group__label");

    expect(groupElement.getAttribute("role")).toBe("radiogroup");
    expect(groupElement.getAttribute("aria-labelledby")).toBe(label?.id);
  });

  it("should link projected feedback text through aria-describedby", () => {
    fixture.componentInstance.showFeedback = true;
    fixture.detectChanges();
    const feedback = groupElement.querySelector("tedi-feedback-text");

    expect(feedback?.id).toBeTruthy();
    expect(groupElement.getAttribute("aria-describedby")).toBe(feedback?.id);
  });

  it("should not set aria-describedby without feedback text", () => {
    expect(groupElement.getAttribute("aria-describedby")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent],
  template: `
    <tedi-radio-group>
      <input tedi-radio type="radio" value="a" name="static" checked />
      <input tedi-radio type="radio" value="b" name="static" />
    </tedi-radio-group>
  `,
})
class UnmanagedValuedHostComponent {}

describe("RadioGroupComponent — unmanaged with valued children", () => {
  it("should stay unmanaged and preserve names and pre-checked state", () => {
    TestBed.configureTestingModule({ imports: [UnmanagedValuedHostComponent] });
    const fixture = TestBed.createComponent(UnmanagedValuedHostComponent);
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;
    const inputs = Array.from(
      groupElement.querySelectorAll('input[type="radio"]'),
    ) as HTMLInputElement[];

    expect(groupElement.getAttribute("role")).toBe("radiogroup");
    expect(groupElement.getAttribute("aria-labelledby")).toBeNull();
    expect(groupElement.getAttribute("aria-label")).toBeNull();
    expect(groupElement.getAttribute("aria-disabled")).toBeNull();
    expect(inputs[0].getAttribute("name")).toBe("static");
    expect(inputs[1].getAttribute("name")).toBe("static");
    expect(inputs[0].checked).toBe(true);
    expect(inputs[1].checked).toBe(false);
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent, ReactiveFormsModule],
  template: `
    <tedi-radio-group [formControl]="control" label="Status">
      <input tedi-radio type="radio" value="all" />
      <input tedi-radio type="radio" value="active" />
      <input tedi-radio type="radio" value="done" />
    </tedi-radio-group>
  `,
})
class FormControlHostComponent {
  control = new FormControl<string | null>(null);
}

describe("RadioGroupComponent — managed with FormControl", () => {
  let fixture: ComponentFixture<FormControlHostComponent>;
  let groupElement: HTMLElement;
  let inputs: HTMLInputElement[];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormControlHostComponent],
    });

    fixture = TestBed.createComponent(FormControlHostComponent);
    fixture.detectChanges();
    groupElement = fixture.nativeElement.querySelector("tedi-radio-group");
    inputs = Array.from(
      groupElement.querySelectorAll('input[type="radio"]'),
    ) as HTMLInputElement[];
  });

  it("should apply role=radiogroup when managed", () => {
    expect(groupElement.getAttribute("role")).toBe("radiogroup");
  });

  it("should apply aria-labelledby pointing at the rendered label", () => {
    const labelledBy = groupElement.getAttribute("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    const labelEl = groupElement.querySelector(".tedi-radio-group__label");
    expect(labelEl?.id).toBe(labelledBy);
    expect(labelEl?.textContent?.trim()).toBe("Status");
    expect(groupElement.getAttribute("aria-label")).toBeNull();
  });

  it("should share an auto-generated name across children", () => {
    const names = inputs.map((i) => i.getAttribute("name"));
    expect(names[0]).toBeTruthy();
    expect(names[0]).toMatch(/^tedi-radio-group-\d+$/);
    expect(new Set(names).size).toBe(1);
  });

  it("should reflect FormControl value into native checked state", () => {
    fixture.componentInstance.control.setValue("active");
    fixture.detectChanges();
    expect(inputs[0].checked).toBe(false);
    expect(inputs[1].checked).toBe(true);
    expect(inputs[2].checked).toBe(false);
  });

  it("should update FormControl when a child is clicked", () => {
    inputs[2].checked = true;
    inputs[2].dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe("done");
  });

  it("should propagate disabled from FormControl to children", () => {
    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(inputs.every((i) => i.disabled)).toBe(true);
    expect(groupElement.getAttribute("aria-disabled")).toBe("true");
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent, ReactiveFormsModule],
  template: `
    <tedi-radio-group
      [formControl]="control"
      [ariaLabel]="ariaLabel"
      [ariaLabelledby]="ariaLabelledby"
    >
      <input tedi-radio type="radio" value="a" />
    </tedi-radio-group>
  `,
})
class AriaNameHostComponent {
  control = new FormControl<string | null>(null);
  ariaLabel?: string;
  ariaLabelledby?: string;
}

describe("RadioGroupComponent — accessible name fallbacks", () => {
  it("should use ariaLabel when managed and no label/ariaLabelledby", () => {
    TestBed.configureTestingModule({ imports: [AriaNameHostComponent] });
    const fixture = TestBed.createComponent(AriaNameHostComponent);
    fixture.componentInstance.ariaLabel = "My options";
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;
    expect(groupElement.getAttribute("aria-label")).toBe("My options");
    expect(groupElement.getAttribute("aria-labelledby")).toBeNull();
  });

  it("should use ariaLabelledby when managed and no label", () => {
    TestBed.configureTestingModule({ imports: [AriaNameHostComponent] });
    const fixture = TestBed.createComponent(AriaNameHostComponent);
    fixture.componentInstance.ariaLabelledby = "external-label";
    fixture.componentInstance.ariaLabel = "Fallback";
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;
    expect(groupElement.getAttribute("aria-labelledby")).toBe("external-label");
    expect(groupElement.getAttribute("aria-label")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent],
  template: `
    <tedi-radio-group [(value)]="selected">
      <input tedi-radio type="radio" value="a" />
      <input tedi-radio type="radio" value="b" />
    </tedi-radio-group>
  `,
})
class TwoWayHostComponent {
  selected: string | null = "a";
}

describe("RadioGroupComponent — managed with [(value)]", () => {
  let fixture: ComponentFixture<TwoWayHostComponent>;
  let inputs: HTMLInputElement[];

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TwoWayHostComponent] });
    fixture = TestBed.createComponent(TwoWayHostComponent);
    fixture.detectChanges();
    inputs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'input[type="radio"]',
      ),
    ) as HTMLInputElement[];
  });

  it("should reflect initial value", () => {
    expect(inputs[0].checked).toBe(true);
    expect(inputs[1].checked).toBe(false);
  });

  it("should update bound value on click", () => {
    inputs[1].checked = true;
    inputs[1].dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toBe("b");
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent],
  template: `
    <tedi-radio-group [(value)]="selected" label="Answer">
      <input tedi-radio type="radio" value="a" checked />
      <input tedi-radio type="radio" value="b" />
    </tedi-radio-group>
  `,
})
class TwoWayNullHostComponent {
  selected = signal<string | null>(null);
}

describe("RadioGroupComponent — [(value)] starting as null", () => {
  let fixture: ComponentFixture<TwoWayNullHostComponent>;
  let groupElement: HTMLElement;
  let inputs: HTMLInputElement[];

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TwoWayNullHostComponent] });
    fixture = TestBed.createComponent(TwoWayNullHostComponent);
    fixture.detectChanges();
    groupElement = fixture.nativeElement.querySelector("tedi-radio-group");
    inputs = Array.from(
      groupElement.querySelectorAll('input[type="radio"]'),
    ) as HTMLInputElement[];
  });

  it("should be managed with nothing selected", () => {
    expect(groupElement.getAttribute("role")).toBe("radiogroup");
    expect(inputs.every((input) => !input.checked)).toBe(true);
  });

  it("should update bound value on click", () => {
    inputs[1].checked = true;
    inputs[1].dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe("b");
  });
});

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    RadioComponent,
    RadioCardComponent,
    RadioCardGroupComponent,
    ReactiveFormsModule,
  ],
  template: `
    <tedi-radio-group [formControl]="control">
      <tedi-radio-card-group>
        <label tedi-radio-card variant="primary">
          <input tedi-radio type="radio" value="basic" />
          Basic
        </label>
        <label tedi-radio-card variant="primary">
          <input tedi-radio type="radio" value="pro" />
          Pro
        </label>
      </tedi-radio-card-group>
    </tedi-radio-group>
  `,
})
class CardHostComponent {
  control = new FormControl<string | null>(null);
}

describe("RadioGroupComponent — per-item disabled", () => {
  it("should reflect dynamic [disabled] toggles on a child after group-disabled cycles", () => {
    @Component({
      standalone: true,
      imports: [RadioGroupComponent, RadioComponent, ReactiveFormsModule],
      template: `
        <tedi-radio-group [formControl]="control">
          <input tedi-radio type="radio" value="a" [disabled]="aDisabled" />
          <input tedi-radio type="radio" value="b" />
        </tedi-radio-group>
      `,
    })
    class DynamicHostComponent {
      control = new FormControl<string | null>(null);
      aDisabled = false;
    }

    TestBed.configureTestingModule({ imports: [DynamicHostComponent] });
    const fixture = TestBed.createComponent(DynamicHostComponent);
    fixture.detectChanges();
    const inputs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'input[type="radio"]',
      ),
    ) as HTMLInputElement[];

    expect(inputs[0].disabled).toBe(false);
    fixture.componentInstance.aDisabled = true;
    fixture.detectChanges();
    expect(inputs[0].disabled).toBe(true);

    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(inputs[0].disabled).toBe(true);
    expect(inputs[1].disabled).toBe(true);

    fixture.componentInstance.control.enable();
    fixture.detectChanges();
    expect(inputs[0].disabled).toBe(true);
    expect(inputs[1].disabled).toBe(false);

    fixture.componentInstance.aDisabled = false;
    fixture.detectChanges();
    expect(inputs[0].disabled).toBe(false);
  });
});

describe("RadioGroupComponent — card children", () => {
  it("should coordinate card-wrapped radios", () => {
    TestBed.configureTestingModule({ imports: [CardHostComponent] });
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.detectChanges();
    const inputs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'input[type="radio"]',
      ),
    ) as HTMLInputElement[];
    fixture.componentInstance.control.setValue("pro");
    fixture.detectChanges();
    expect(inputs[0].checked).toBe(false);
    expect(inputs[1].checked).toBe(true);

    inputs[0].checked = true;
    inputs[0].dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe("basic");
  });
});

describe("RadioGroupComponent — selection checks", () => {
  it("should report whether a value is selected", () => {
    TestBed.configureTestingModule({ imports: [FormControlHostComponent] });
    const fixture = TestBed.createComponent(FormControlHostComponent);
    fixture.componentInstance.control.setValue("active");
    fixture.detectChanges();
    const group: RadioGroupComponent = fixture.debugElement.query(
      By.directive(RadioGroupComponent),
    ).componentInstance;

    expect(group.isSelected("active")).toBe(true);
    expect(group.isSelected("done")).toBe(false);
    expect(group.isSelected(undefined)).toBe(false);
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent, ReactiveFormsModule],
  template: `
    <tedi-radio-group [formControl]="control">
      <input tedi-radio type="radio" />
    </tedi-radio-group>
  `,
})
class MissingValueHostComponent {
  control = new FormControl<string | null>(null);
}

describe("RadioGroupComponent — missing child value", () => {
  it("should warn once per instance and drop the change", () => {
    TestBed.configureTestingModule({ imports: [MissingValueHostComponent] });
    const fixture = TestBed.createComponent(MissingValueHostComponent);
    fixture.detectChanges();
    const input = (
      fixture.nativeElement as HTMLElement
    ).querySelector<HTMLInputElement>('input[type="radio"]')!;
    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining("[tedi-radio-group]"),
    );
    expect(fixture.componentInstance.control.value).toBeNull();

    input.dispatchEvent(new Event("change", { bubbles: true }));
    fixture.detectChanges();
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.control.value).toBeNull();

    warnSpy.mockRestore();
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent, LabelComponent],
  template: `
    <tedi-radio-group label="Valik" aria-describedby="own-hint" value="a">
      <label tedi-label>
        <input tedi-radio type="radio" value="a" />
        A
      </label>
    </tedi-radio-group>
  `,
})
class DescribedByHostComponent {}

describe("RadioGroupComponent — aria-describedby", () => {
  let fixture: ComponentFixture<DescribedByHostComponent>;
  let group: RadioGroupComponent;
  let groupElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [DescribedByHostComponent] });
    fixture = TestBed.createComponent(DescribedByHostComponent);
    fixture.detectChanges();
    const debugGroup = fixture.debugElement.query(
      By.directive(RadioGroupComponent),
    );
    group = debugGroup.componentInstance;
    groupElement = debugGroup.nativeElement;
  });

  it("is provided as a describable control", () => {
    const debugGroup = fixture.debugElement.query(
      By.directive(RadioGroupComponent),
    );
    expect(debugGroup.injector.get(TEDI_DESCRIBABLE_CONTROL)).toBe(group);
  });

  it("keeps a static aria-describedby", () => {
    expect(groupElement.getAttribute("aria-describedby")).toBe("own-hint");
  });

  it("puts ids passed to setDescribedBy on the labelled group", () => {
    group.setDescribedBy(["external-error", "other"]);
    fixture.detectChanges();

    expect(groupElement.getAttribute("role")).toBe("radiogroup");
    expect(groupElement.getAttribute("aria-describedby")).toBe(
      "own-hint external-error other",
    );
  });

  it("removes the ids when cleared", () => {
    group.setDescribedBy(["external-error"]);
    fixture.detectChanges();
    group.setDescribedBy([]);
    fixture.detectChanges();

    expect(groupElement.getAttribute("aria-describedby")).toBe("own-hint");
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent],
  template: `
    <tedi-radio-group [ariaLabel]="ariaLabel" [ariaLabelledby]="ariaLabelledby">
      <input tedi-radio type="radio" name="unmanaged-name" />
    </tedi-radio-group>
  `,
})
class UnmanagedNameHostComponent {
  ariaLabel?: string;
  ariaLabelledby?: string;
}

describe("RadioGroupComponent — unmanaged accessible name", () => {
  it("should use ariaLabel", () => {
    TestBed.configureTestingModule({ imports: [UnmanagedNameHostComponent] });
    const fixture = TestBed.createComponent(UnmanagedNameHostComponent);
    fixture.componentInstance.ariaLabel = "Tooraine";
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;

    expect(groupElement.getAttribute("aria-label")).toBe("Tooraine");
  });

  it("should use ariaLabelledby", () => {
    TestBed.configureTestingModule({ imports: [UnmanagedNameHostComponent] });
    const fixture = TestBed.createComponent(UnmanagedNameHostComponent);
    fixture.componentInstance.ariaLabelledby = "external-label";
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;

    expect(groupElement.getAttribute("aria-labelledby")).toBe("external-label");
  });
});

@Component({
  standalone: true,
  imports: [RadioGroupComponent, RadioComponent, FeedbackTextComponent],
  template: `
    <tedi-radio-group label="Valik">
      <input tedi-radio type="radio" name="feedback" />
      <tedi-feedback-text id="group-hint" text="Vihje" />
      <tedi-feedback-text text="Viga" type="error" />
    </tedi-radio-group>
  `,
})
class FeedbackHostComponent {}

describe("RadioGroupComponent — feedback text", () => {
  let fixture: ComponentFixture<FeedbackHostComponent>;
  let group: RadioGroupComponent;
  let groupElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [FeedbackHostComponent] });
    fixture = TestBed.createComponent(FeedbackHostComponent);
    fixture.detectChanges();
    const debugGroup = fixture.debugElement.query(
      By.directive(RadioGroupComponent),
    );
    group = debugGroup.componentInstance;
    groupElement = debugGroup.nativeElement;
  });

  it("links every projected feedback text, keeping a given id", () => {
    const [hint, error] = Array.from(
      groupElement.querySelectorAll("tedi-feedback-text"),
    );

    expect(hint.id).toBe("group-hint");
    expect(error.id).toBeTruthy();
    expect(groupElement.getAttribute("aria-describedby")).toBe(
      `group-hint ${error.id}`,
    );
  });

  it("links only the external ids while they are set", () => {
    group.setDescribedBy(["external-error"]);
    fixture.detectChanges();
    expect(groupElement.getAttribute("aria-describedby")).toBe(
      "external-error",
    );

    group.setDescribedBy([]);
    fixture.detectChanges();
    expect(groupElement.getAttribute("aria-describedby")).toContain(
      "group-hint",
    );
  });
});

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    RadioComponent,
    RadioCardComponent,
    RadioCardGroupComponent,
    FeedbackTextComponent,
  ],
  template: `
    <tedi-radio-group label="Valik">
      <tedi-radio-card-group>
        <label tedi-radio-card>
          <input tedi-radio type="radio" name="card-feedback" />
          A
          <tedi-feedback-text text="Kirjeldus" />
        </label>
      </tedi-radio-card-group>
    </tedi-radio-group>
  `,
})
class CardDescriptionHostComponent {}

describe("RadioGroupComponent — card descriptions", () => {
  it("does not link feedback text nested inside cards", () => {
    TestBed.configureTestingModule({
      imports: [CardDescriptionHostComponent],
    });
    const fixture = TestBed.createComponent(CardDescriptionHostComponent);
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-group",
    ) as HTMLElement;

    expect(groupElement.getAttribute("aria-describedby")).toBeNull();
  });
});
