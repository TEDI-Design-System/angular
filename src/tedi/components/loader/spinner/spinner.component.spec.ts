import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  SpinnerComponent,
  SpinnerColor,
  SpinnerSize,
} from "./spinner.component";

describe("SpinnerComponent", () => {
  let fixture: ComponentFixture<SpinnerComponent>;
  let spinnerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SpinnerComponent],
    });

    fixture = TestBed.createComponent(SpinnerComponent);
    spinnerElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should render the spinner with default props", () => {
    expect(spinnerElement.classList).toContain("tedi-spinner");
    expect(spinnerElement.classList).toContain("tedi-spinner--size-16");
    expect(spinnerElement.classList).toContain("tedi-spinner--color-primary");
  });

  it("should apply different spinner sizes", () => {
    const sizes: SpinnerSize[] = [8, 10, 12, 16, 18, 24, 36, 48];

    for (const size of sizes) {
      fixture.componentRef.setInput("size", size);
      fixture.detectChanges();

      expect(spinnerElement.classList).toContain(`tedi-spinner--size-${size}`);
    }
  });

  it.each<[SpinnerSize, number]>([
    [8, 1],
    [12, 1.5],
    [16, 2],
    [24, 2.5],
    [48, 4],
  ])("should draw a %spx spinner with a %spx stroke", (size, strokePx) => {
    fixture.componentRef.setInput("size", size);
    fixture.detectChanges();

    const circle = spinnerElement.querySelector("circle")!;
    const strokeWidth = Number(circle.getAttribute("stroke-width"));
    const r = Number(circle.getAttribute("r"));

    expect((strokeWidth * size) / 44).toBeCloseTo(strokePx);
    expect(r + strokeWidth / 2).toBeCloseTo(22);
  });

  it("should apply different spinner colors", () => {
    const colors: SpinnerColor[] = ["primary", "secondary"];

    for (const color of colors) {
      fixture.componentRef.setInput("color", color);
      fixture.detectChanges();

      expect(spinnerElement.classList).toContain(
        `tedi-spinner--color-${color}`,
      );
    }
  });

  it("should set aria-label when label is provided", () => {
    fixture.componentRef.setInput("label", "Loading content");
    fixture.detectChanges();

    expect(spinnerElement.getAttribute("aria-label")).toBe("Loading content");
    expect(spinnerElement.getAttribute("aria-hidden")).toBe("false");
  });

  it("should hide from screen readers when no label is provided", () => {
    fixture.componentRef.setInput("label", undefined);
    fixture.detectChanges();

    expect(spinnerElement.getAttribute("aria-label")).toBe(null);
    expect(spinnerElement.getAttribute("aria-hidden")).toBe("true");
  });

  it("should handle undefined values", () => {
    expect(spinnerElement.classList.toString()).not.toContain("undefined");
  });
});
