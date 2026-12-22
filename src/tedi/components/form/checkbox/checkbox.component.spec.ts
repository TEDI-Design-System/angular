import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { CheckboxComponent } from "./checkbox.component";

describe("CheckboxComponent", () => {
  let fixture: ComponentFixture<CheckboxComponent>;
  let element: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckboxComponent],
    });

    fixture = TestBed.createComponent(CheckboxComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should not have large class by default", () => {
    expect(element.classList).not.toContain("tedi-checkbox--large");
  });

  it("should apply large class", () => {
    fixture.componentRef.setInput("size", "large");
    fixture.detectChanges();
    expect(element.classList).toContain("tedi-checkbox--large");
  });

  it("should not have invalid class by default", () => {
    expect(element.classList).not.toContain("tedi-checkbox--invalid");
  });

  it("should apply invalid class", () => {
    fixture.componentRef.setInput("invalid", true);
    fixture.detectChanges();
    expect(element.classList).toContain("tedi-checkbox--invalid");
  });
});

@Component({
  standalone: true,
  imports: [CheckboxComponent, ReactiveFormsModule],
  template: `
    <input tedi-checkbox type="checkbox" id="own" [invalid]="invalid" />
    <input tedi-checkbox type="checkbox" id="static" aria-invalid="true" />
    <input tedi-checkbox type="checkbox" id="form" [formControl]="control" />
  `,
})
class InvalidHostComponent {
  invalid = false;
  control = new FormControl(false, Validators.requiredTrue);
}

describe("CheckboxComponent — aria-invalid", () => {
  const setup = () => {
    TestBed.configureTestingModule({ imports: [InvalidHostComponent] });
    const fixture = TestBed.createComponent(InvalidHostComponent);
    fixture.detectChanges();
    const input = (id: string) =>
      fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement;

    return { fixture, input };
  };

  it("follows the checkbox's own invalid input", () => {
    const { fixture, input } = setup();

    expect(input("own").getAttribute("aria-invalid")).toBeNull();

    fixture.componentInstance.invalid = true;
    fixture.detectChanges();

    expect(input("own").getAttribute("aria-invalid")).toBe("true");
  });

  it("keeps an aria-invalid the consumer set on the input", () => {
    const { input } = setup();

    expect(input("static").getAttribute("aria-invalid")).toBe("true");
  });

  it("follows a form control once it is invalid and touched", () => {
    const { fixture, input } = setup();

    expect(input("form").getAttribute("aria-invalid")).toBeNull();

    fixture.componentInstance.control.markAsTouched();
    fixture.detectChanges();

    expect(input("form").getAttribute("aria-invalid")).toBe("true");
  });
});
