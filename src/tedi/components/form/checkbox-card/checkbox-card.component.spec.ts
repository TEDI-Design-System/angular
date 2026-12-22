import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  CheckboxCardComponent,
  CheckboxCardVariant,
} from "./checkbox-card.component";
import { CheckboxComponent } from "../checkbox/checkbox.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";

@Component({
  standalone: true,
  imports: [CheckboxCardComponent, CheckboxComponent, FeedbackTextComponent],
  template: `
    <label
      tedi-checkbox-card
      [variant]="variant"
      [showIndicator]="showIndicator"
    >
      <input tedi-checkbox type="checkbox" />
      Text
      @if (showDescription) {
        <tedi-feedback-text text="Description" />
      }
    </label>
  `,
})
class TestHostComponent {
  variant: CheckboxCardVariant = "primary";
  showDescription = false;
  showIndicator = true;
}

describe("CheckboxCardComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let labelElement: HTMLLabelElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    labelElement = fixture.nativeElement.querySelector("label");
  });

  it("names the checkbox by the card's own content and describes it with the helper text", () => {
    const input = labelElement.querySelector("input") as HTMLInputElement;

    expect(input.getAttribute("aria-describedby")).toBeNull();

    fixture.componentInstance.showDescription = true;
    fixture.detectChanges();
    TestBed.flushEffects();

    const content = labelElement.querySelector(
      ".tedi-checkbox-card__content",
    ) as HTMLElement;
    const helper = labelElement.querySelector(
      "tedi-feedback-text",
    ) as HTMLElement;

    expect(input.getAttribute("aria-labelledby")).toBe(content.id);
    expect(content.textContent).toContain("Text");
    expect(content.textContent).not.toContain("Description");
    expect(input.getAttribute("aria-describedby")).toBe(helper.id);
  });

  it("removes what it added when the helper text goes away", () => {
    const input = labelElement.querySelector("input") as HTMLInputElement;

    fixture.componentInstance.showDescription = true;
    fixture.detectChanges();
    TestBed.flushEffects();
    fixture.componentInstance.showDescription = false;
    fixture.detectChanges();
    TestBed.flushEffects();

    expect(input.getAttribute("aria-labelledby")).toBeNull();
    expect(input.getAttribute("aria-describedby")).toBeNull();
  });

  it("should create component", () => {
    expect(labelElement).toBeTruthy();
    expect(labelElement.classList).toContain("tedi-checkbox-card");
  });

  it("should apply primary class by default", () => {
    expect(labelElement.classList).toContain("tedi-checkbox-card--primary");
    expect(labelElement.classList).not.toContain(
      "tedi-checkbox-card--secondary",
    );
  });

  it("should apply secondary class", () => {
    fixture.componentInstance.variant = "secondary";
    fixture.detectChanges();
    expect(labelElement.classList).toContain("tedi-checkbox-card--secondary");
    expect(labelElement.classList).not.toContain("tedi-checkbox-card--primary");
  });

  it("should contain a checkbox input", () => {
    const input = labelElement.querySelector('input[type="checkbox"]');
    expect(input).toBeTruthy();
  });

  it("should project content into content wrapper", () => {
    const content = labelElement.querySelector(".tedi-checkbox-card__content");
    expect(content).toBeTruthy();
    const input = content?.querySelector('input[type="checkbox"]');
    expect(input).toBeTruthy();
  });

  it("should project feedback text as description", () => {
    fixture.componentInstance.showDescription = true;
    fixture.detectChanges();
    const feedbackText = labelElement.querySelector("tedi-feedback-text");
    expect(feedbackText).toBeTruthy();
    expect(feedbackText?.parentElement).toBe(labelElement);
  });

  it("should show indicator by default", () => {
    expect(labelElement.classList).not.toContain(
      "tedi-checkbox-card--hide-indicator",
    );
  });

  it("should hide indicator when showIndicator is false", () => {
    fixture.componentInstance.showIndicator = false;
    fixture.detectChanges();
    expect(labelElement.classList).toContain(
      "tedi-checkbox-card--hide-indicator",
    );
  });
});

@Component({
  standalone: true,
  imports: [CheckboxCardComponent, CheckboxComponent, FeedbackTextComponent],
  template: `
    <label tedi-checkbox-card>
      <input
        tedi-checkbox
        type="checkbox"
        aria-label="Own name"
        aria-describedby="own-description"
      />
      Text
      <tedi-feedback-text id="card-helper" text="Description" />
    </label>
  `,
})
class NamedCardHostComponent {}

describe("CheckboxCardComponent — a checkbox with its own name and description", () => {
  it("keeps the consumer's name and adds the helper to their description", () => {
    TestBed.configureTestingModule({ imports: [NamedCardHostComponent] });
    const fixture = TestBed.createComponent(NamedCardHostComponent);
    fixture.detectChanges();
    TestBed.flushEffects();
    const input = fixture.nativeElement.querySelector("input") as HTMLElement;

    expect(input.getAttribute("aria-label")).toBe("Own name");
    expect(input.getAttribute("aria-labelledby")).toBeNull();
    expect(input.getAttribute("aria-describedby")).toBe(
      "own-description card-helper",
    );
  });
});
