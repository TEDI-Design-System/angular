import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { BreakpointObserver, BreakpointState } from "@angular/cdk/layout";
import { BehaviorSubject } from "rxjs";
import {
  RadioCardGroupComponent,
  RadioCardGroupDirection,
} from "./radio-card-group.component";
import { RadioCardComponent } from "../radio-card/radio-card.component";
import { RadioComponent } from "../radio/radio.component";
import { RadioGroupComponent } from "../radio-group/radio-group.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { TEDI_DESCRIBABLE_CONTROL } from "../form-field/control-described-by";
import {
  Breakpoint,
  BREAKPOINTS,
  BreakpointInput,
} from "../../../services/breakpoint/breakpoint.service";

@Component({
  standalone: true,
  imports: [RadioCardGroupComponent, RadioCardComponent, RadioComponent],
  template: `
    <tedi-radio-card-group [grouped]="grouped">
      <label tedi-radio-card variant="primary">
        <input tedi-radio type="radio" name="test" />
        Option 1
      </label>
      <label tedi-radio-card variant="primary">
        <input tedi-radio type="radio" name="test" />
        Option 2
      </label>
    </tedi-radio-card-group>
  `,
})
class TestHostComponent {
  grouped = false;
}

describe("RadioCardGroupComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let groupElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    groupElement = fixture.nativeElement.querySelector("tedi-radio-card-group");
  });

  it("should create component", () => {
    expect(groupElement).toBeTruthy();
    expect(groupElement.classList).toContain("tedi-radio-card-group");
  });

  it("should project card content", () => {
    const cards = groupElement.querySelectorAll("label[tedi-radio-card]");
    expect(cards.length).toBe(2);
  });

  it("should not have grouped class by default", () => {
    expect(groupElement.classList).not.toContain(
      "tedi-radio-card-group--grouped",
    );
  });

  it("should apply grouped class when grouped input is true", () => {
    fixture.componentInstance.grouped = true;
    fixture.detectChanges();
    expect(groupElement.classList).toContain("tedi-radio-card-group--grouped");
  });

  it("should propagate grouped state to child cards", () => {
    fixture.componentInstance.grouped = true;
    fixture.detectChanges();
    const cards = Array.from(
      groupElement.querySelectorAll("label[tedi-radio-card]"),
    );
    expect(cards.length).toBe(2);
    for (const card of cards) {
      expect(card.classList).toContain("tedi-radio-card--grouped");
    }
  });

  it("should be an unnamed radiogroup by default", () => {
    expect(groupElement.getAttribute("role")).toBe("radiogroup");
    expect(groupElement.getAttribute("aria-label")).toBeNull();
    expect(groupElement.getAttribute("aria-labelledby")).toBeNull();
    expect(groupElement.getAttribute("aria-describedby")).toBeNull();
  });

  it("should project cards into the cards container", () => {
    const container = groupElement.querySelector(
      ".tedi-radio-card-group__cards",
    );
    expect(container?.querySelectorAll("label[tedi-radio-card]").length).toBe(
      2,
    );
  });

  it("should not apply grouped class to children when group is not grouped", () => {
    const cards = Array.from(
      groupElement.querySelectorAll("label[tedi-radio-card]"),
    );
    for (const card of cards) {
      expect(card.classList).not.toContain("tedi-radio-card--grouped");
    }
  });
});

@Component({
  standalone: true,
  imports: [
    RadioCardGroupComponent,
    RadioCardComponent,
    RadioComponent,
    FeedbackTextComponent,
  ],
  template: `
    <tedi-radio-card-group
      [label]="label"
      [ariaLabel]="ariaLabel"
      [ariaLabelledby]="ariaLabelledby"
    >
      <label tedi-radio-card>
        <input tedi-radio type="radio" name="named" />
        Option
        <tedi-feedback-text text="Card description" />
      </label>
      @if (showFeedback) {
        <tedi-feedback-text text="Group error" type="error" />
      }
    </tedi-radio-card-group>
  `,
})
class NamedHostComponent {
  label?: string;
  ariaLabel?: string;
  ariaLabelledby?: string;
  showFeedback = false;
}

describe("RadioCardGroupComponent — name and description", () => {
  let fixture: ComponentFixture<NamedHostComponent>;
  let group: RadioCardGroupComponent;
  let groupElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [NamedHostComponent] });
    fixture = TestBed.createComponent(NamedHostComponent);
    fixture.detectChanges();
    const debugGroup = fixture.debugElement.query(
      By.directive(RadioCardGroupComponent),
    );
    group = debugGroup.componentInstance;
    groupElement = debugGroup.nativeElement;
  });

  it("is named by its rendered label", () => {
    fixture.componentInstance.label = "Juurvili";
    fixture.componentInstance.ariaLabel = "Ignored";
    fixture.componentInstance.ariaLabelledby = "ignored";
    fixture.detectChanges();
    const label = groupElement.querySelector(".tedi-radio-card-group__label");

    expect(label?.textContent?.trim()).toBe("Juurvili");
    expect(groupElement.getAttribute("aria-labelledby")).toBe(label?.id);
    expect(groupElement.getAttribute("aria-label")).toBeNull();
  });

  it("uses ariaLabelledby before ariaLabel", () => {
    fixture.componentInstance.ariaLabel = "Juurvili";
    fixture.componentInstance.ariaLabelledby = "external-label";
    fixture.detectChanges();

    expect(groupElement.getAttribute("aria-labelledby")).toBe("external-label");
    expect(groupElement.getAttribute("aria-label")).toBeNull();
  });

  it("uses ariaLabel", () => {
    fixture.componentInstance.ariaLabel = "Juurvili";
    fixture.detectChanges();

    expect(groupElement.getAttribute("aria-label")).toBe("Juurvili");
    expect(
      groupElement.querySelector(".tedi-radio-card-group__label"),
    ).toBeNull();
  });

  it("is provided as a describable control", () => {
    const debugGroup = fixture.debugElement.query(
      By.directive(RadioCardGroupComponent),
    );
    expect(debugGroup.injector.get(TEDI_DESCRIBABLE_CONTROL)).toBe(group);
  });

  it("links its own feedback text but not the card descriptions", () => {
    fixture.componentInstance.showFeedback = true;
    fixture.detectChanges();
    const feedback = groupElement.querySelector(
      ".tedi-radio-card-group__subtexts tedi-feedback-text",
    );

    expect(feedback?.id).toBeTruthy();
    expect(groupElement.getAttribute("aria-describedby")).toBe(feedback?.id);
  });

  it("links only the external ids while they are set", () => {
    fixture.componentInstance.showFeedback = true;
    fixture.detectChanges();
    group.setDescribedBy(["external-error"]);
    fixture.detectChanges();

    expect(groupElement.getAttribute("aria-describedby")).toBe(
      "external-error",
    );
  });
});

@Component({
  standalone: true,
  imports: [RadioCardGroupComponent, RadioCardComponent, RadioComponent],
  template: `
    <tedi-radio-card-group aria-describedby="own-hint" ariaLabel="Juurvili">
      <label tedi-radio-card>
        <input tedi-radio type="radio" name="static" />
        Option
      </label>
    </tedi-radio-card-group>
  `,
})
class StaticDescribedByHostComponent {}

describe("RadioCardGroupComponent — static aria-describedby", () => {
  it("keeps a static aria-describedby", () => {
    TestBed.configureTestingModule({
      imports: [StaticDescribedByHostComponent],
    });
    const fixture = TestBed.createComponent(StaticDescribedByHostComponent);
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-card-group",
    ) as HTMLElement;

    expect(groupElement.getAttribute("aria-describedby")).toBe("own-hint");
  });
});

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    RadioCardGroupComponent,
    RadioCardComponent,
    RadioComponent,
    FeedbackTextComponent,
  ],
  template: `
    <tedi-radio-group label="Juurvili">
      <tedi-radio-card-group
        label="Ignored for the name"
        ariaLabel="Ignored"
        aria-describedby="own-hint"
      >
        <label tedi-radio-card>
          <input tedi-radio type="radio" name="nested" />
          Option
        </label>
        <tedi-feedback-text text="Ignored for the description" />
      </tedi-radio-card-group>
    </tedi-radio-group>
  `,
})
class NestedHostComponent {}

describe("RadioCardGroupComponent — inside a radio group", () => {
  it("leaves the role, name and description to the radio group, keeping its own ids", () => {
    TestBed.configureTestingModule({ imports: [NestedHostComponent] });
    const fixture = TestBed.createComponent(NestedHostComponent);
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-card-group",
    ) as HTMLElement;

    expect(groupElement.getAttribute("role")).toBeNull();
    expect(groupElement.getAttribute("aria-label")).toBeNull();
    expect(groupElement.getAttribute("aria-labelledby")).toBeNull();
    expect(groupElement.getAttribute("aria-describedby")).toBe("own-hint");
    expect(
      fixture.nativeElement
        .querySelector("tedi-radio-group")
        .getAttribute("role"),
    ).toBe("radiogroup");
  });
});

@Component({
  standalone: true,
  imports: [RadioCardGroupComponent, RadioCardComponent, RadioComponent],
  template: `
    <tedi-radio-card-group [grouped]="true" [direction]="direction">
      <label tedi-radio-card>
        <input tedi-radio type="radio" name="direction" />
        A
      </label>
      <label tedi-radio-card>
        <input tedi-radio type="radio" name="direction" />
        B
      </label>
    </tedi-radio-card-group>
  `,
})
class DirectionHostComponent {
  direction: BreakpointInput<RadioCardGroupDirection> = {
    xs: "vertical",
    md: "horizontal",
  };
}

@Component({
  standalone: true,
  imports: [RadioCardGroupComponent, RadioCardComponent, RadioComponent],
  template: `
    <tedi-radio-card-group>
      <label tedi-radio-card>
        <input tedi-radio type="radio" name="default-direction" />
        A
      </label>
    </tedi-radio-card-group>
  `,
})
class DefaultDirectionHostComponent {}

describe("RadioCardGroupComponent — direction", () => {
  let state$: BehaviorSubject<BreakpointState>;

  const stateAt = (breakpoint: Breakpoint): BreakpointState => {
    const order = Object.keys(BREAKPOINTS) as Breakpoint[];
    const reached = order.slice(0, order.indexOf(breakpoint) + 1);
    return {
      matches: true,
      breakpoints: Object.fromEntries(
        order.map((bp) => [
          `(min-width: ${BREAKPOINTS[bp]}rem)`,
          reached.includes(bp),
        ]),
      ),
    };
  };

  const setup = <T>(host: new () => T, breakpoint: Breakpoint) => {
    state$ = new BehaviorSubject(stateAt(breakpoint));
    TestBed.configureTestingModule({
      imports: [host],
      providers: [
        { provide: BreakpointObserver, useValue: { observe: () => state$ } },
      ],
    });
    const fixture = TestBed.createComponent(host);
    fixture.detectChanges();
    const groupElement = fixture.nativeElement.querySelector(
      "tedi-radio-card-group",
    ) as HTMLElement;
    const cards = Array.from(
      groupElement.querySelectorAll("label[tedi-radio-card]"),
    );
    return { fixture, groupElement, cards };
  };

  it.each<Breakpoint>(["xs", "md", "xxl"])(
    "defaults to horizontal at %s",
    (breakpoint) => {
      const { groupElement, cards } = setup(
        DefaultDirectionHostComponent,
        breakpoint,
      );

      expect(groupElement.classList).not.toContain(
        "tedi-radio-card-group--vertical",
      );
      expect(cards[0].classList).not.toContain("tedi-radio-card--vertical");
    },
  );

  it("resolves a breakpoint object below md", () => {
    const { groupElement, cards } = setup(DirectionHostComponent, "sm");

    expect(groupElement.classList).toContain("tedi-radio-card-group--vertical");
    expect(cards[0].classList).toContain("tedi-radio-card--vertical");
  });

  it("follows the breakpoint as the viewport changes", () => {
    const { fixture, groupElement, cards } = setup(
      DirectionHostComponent,
      "lg",
    );
    expect(groupElement.classList).not.toContain(
      "tedi-radio-card-group--vertical",
    );

    state$.next(stateAt("xs"));
    fixture.detectChanges();

    expect(groupElement.classList).toContain("tedi-radio-card-group--vertical");
    for (const card of cards) {
      expect(card.classList).toContain("tedi-radio-card--vertical");
      expect(card.classList).toContain("tedi-radio-card--grouped");
    }
  });

  it("accepts a plain direction", () => {
    const { fixture, groupElement } = setup(DirectionHostComponent, "xl");
    fixture.componentInstance.direction = "vertical";
    fixture.detectChanges();

    expect(groupElement.classList).toContain("tedi-radio-card-group--vertical");
  });
});
