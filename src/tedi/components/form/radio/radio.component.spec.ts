import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { RadioComponent } from "./radio.component";

describe("RadioComponent", () => {
  let fixture: ComponentFixture<RadioComponent>;
  let element: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RadioComponent],
    });

    fixture = TestBed.createComponent(RadioComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should not have large class by default", () => {
    expect(element.classList).not.toContain("tedi-radio--large");
  });

  it("should apply large class", () => {
    fixture.componentRef.setInput("size", "large");
    fixture.detectChanges();
    expect(element.classList).toContain("tedi-radio--large");
  });

  it("should not have invalid class by default", () => {
    expect(element.classList).not.toContain("tedi-radio--invalid");
  });

  it("should apply invalid class", () => {
    fixture.componentRef.setInput("invalid", true);
    fixture.detectChanges();
    expect(element.classList).toContain("tedi-radio--invalid");
  });

  it("should not set aria-invalid by default", () => {
    expect(element.getAttribute("aria-invalid")).toBeNull();
  });

  it("should set aria-invalid when invalid", () => {
    fixture.componentRef.setInput("invalid", true);
    fixture.detectChanges();
    expect(element.getAttribute("aria-invalid")).toBe("true");
  });
});

@Component({
  standalone: true,
  imports: [RadioComponent],
  template: `<input
    type="radio"
    tedi-radio
    aria-invalid="true"
    [invalid]="invalid"
  />`,
})
class StaticAriaInvalidHostComponent {
  invalid = false;
}

describe("RadioComponent with a static aria-invalid", () => {
  it("keeps it while invalid is false", () => {
    TestBed.configureTestingModule({
      imports: [StaticAriaInvalidHostComponent],
    });
    const fixture = TestBed.createComponent(StaticAriaInvalidHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector(
      "input",
    ) as HTMLInputElement;

    expect(input.getAttribute("aria-invalid")).toBe("true");

    fixture.componentInstance.invalid = true;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });
});
