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

@Component({
  standalone: true,
  imports: [RadioComponent],
  template: `<input
    type="radio"
    tedi-radio
    [attr.aria-invalid]="ariaInvalid"
    [invalid]="invalid"
  />`,
})
class BoundAriaInvalidHostComponent {
  ariaInvalid: string | null = "true";
  invalid = false;
}

describe("RadioComponent with a bound aria-invalid", () => {
  let fixture: ComponentFixture<BoundAriaInvalidHostComponent>;
  let input: HTMLInputElement;

  const update = (changes: Partial<BoundAriaInvalidHostComponent>) => {
    Object.assign(fixture.componentInstance, changes);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BoundAriaInvalidHostComponent],
    });
    fixture = TestBed.createComponent(BoundAriaInvalidHostComponent);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
  });

  it("keeps it on the first render", () => {
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("follows the binding while invalid is false", () => {
    update({ ariaInvalid: "false" });
    expect(input.getAttribute("aria-invalid")).toBe("false");
    update({ ariaInvalid: null });
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });

  it("gives the bound value back when invalid turns false", () => {
    update({ ariaInvalid: "false" });
    update({ invalid: true });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    update({ invalid: false });
    expect(input.getAttribute("aria-invalid")).toBe("false");
  });

  it("ends up valid when invalid and aria-invalid follow the same control", () => {
    update({ invalid: true, ariaInvalid: "true" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    update({ invalid: false, ariaInvalid: "false" });
    expect(input.getAttribute("aria-invalid")).toBe("false");
    update({ invalid: true, ariaInvalid: "true" });
    update({ invalid: false, ariaInvalid: null });
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });
});
