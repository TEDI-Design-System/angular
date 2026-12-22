import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  FeedbackTextComponent,
  FeedbackTextPosition,
  FeedbackTextType,
} from "./feedback-text.component";

describe("FeedbackTextComponent", () => {
  let fixture: ComponentFixture<FeedbackTextComponent>;
  let element: HTMLElement;
  const text = "Some text";

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FeedbackTextComponent],
    });

    fixture = TestBed.createComponent(FeedbackTextComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput("text", text);
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should set text input", () => {
    expect(fixture.componentInstance.text()).toBe(text);
  });

  it("should apply default classes", () => {
    expect(element.classList).toContain("tedi-feedback-text");
    expect(element.classList).toContain("tedi-feedback-text--hint");
    expect(element.classList).toContain("tedi-feedback-text--left");
  });

  it("should fall back to default classes when type and position are undefined", () => {
    fixture.componentRef.setInput("type", undefined);
    fixture.componentRef.setInput("position", undefined);
    fixture.detectChanges();

    expect(element.className).not.toContain("undefined");
    expect(element.classList).toContain("tedi-feedback-text--hint");
    expect(element.classList).toContain("tedi-feedback-text--left");
    expect(element.getAttribute("role")).toBeNull();
    expect(element.getAttribute("aria-live")).toBeNull();
  });

  it("should apply type classes correctly", () => {
    const types: FeedbackTextType[] = ["hint", "valid", "error"];

    for (const type of types) {
      fixture.componentRef.setInput("type", type);
      fixture.detectChanges();

      expect(element.classList).toContain(`tedi-feedback-text--${type}`);
    }
  });

  it("should apply position classes correctly", () => {
    const positions: FeedbackTextPosition[] = ["left", "right"];

    for (const pos of positions) {
      fixture.componentRef.setInput("position", pos);
      fixture.detectChanges();

      expect(element.classList).toContain(`tedi-feedback-text--${pos}`);
    }
  });

  it("should never apply the alert role", () => {
    for (const type of ["hint", "valid", "error"] as FeedbackTextType[]) {
      fixture.componentRef.setInput("type", type);
      fixture.detectChanges();
      expect(element.getAttribute("role")).toBeNull();
    }
  });

  it("should set aria-live to 'polite' for error and valid, and none for hint", () => {
    fixture.componentRef.setInput("type", "hint");
    fixture.detectChanges();
    expect(element.getAttribute("aria-live")).toBeNull();

    fixture.componentRef.setInput("type", "valid");
    fixture.detectChanges();
    expect(element.getAttribute("aria-live")).toBe("polite");

    fixture.componentRef.setInput("type", "error");
    fixture.detectChanges();
    expect(element.getAttribute("aria-live")).toBe("polite");
  });

  it("should not contain 'undefined' in class list", () => {
    expect(element.classList.toString()).not.toContain("undefined");
  });
});

@Component({
  standalone: true,
  imports: [FeedbackTextComponent],
  template: `
    <div aria-live="polite">
      <tedi-feedback-text id="in-polite" text="Viga" type="error" />
    </div>
    <div aria-live="assertive">
      <tedi-feedback-text id="in-assertive" text="Viga" type="error" />
    </div>
    <div aria-live="off">
      <tedi-feedback-text id="in-off" text="Viga" type="error" />
    </div>
    <div aria-live="polite">
      <div aria-live="off">
        <tedi-feedback-text id="nearest-off" text="Viga" type="error" />
      </div>
    </div>
  `,
})
class LiveAncestorHostComponent {}

describe("FeedbackTextComponent — inside another live region", () => {
  let host: HTMLElement;
  const liveOf = (id: string) =>
    host.querySelector(`#${id}`)?.getAttribute("aria-live");

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [LiveAncestorHostComponent] });
    const fixture = TestBed.createComponent(LiveAncestorHostComponent);
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it("leaves the announcing to a polite or assertive ancestor", () => {
    expect(liveOf("in-polite")).toBeNull();
    expect(liveOf("in-assertive")).toBeNull();
  });

  it("stays live when the nearest live ancestor is off", () => {
    expect(liveOf("in-off")).toBe("polite");
    expect(liveOf("nearest-off")).toBe("polite");
  });
});
