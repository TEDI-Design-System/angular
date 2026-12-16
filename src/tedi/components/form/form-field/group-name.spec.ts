import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { RadioGroupComponent } from "../radio-group/radio-group.component";
import { CheckboxGroupComponent } from "../checkbox-group/checkbox-group.component";
import { RadioCardGroupComponent } from "../radio-card-group/radio-card-group.component";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    CheckboxGroupComponent,
    RadioCardGroupComponent,
  ],
  template: `
    <tedi-radio-group class="labelledby" aria-labelledby="own-heading" />
    <tedi-radio-group class="label" aria-label="Juurvili" />
    <tedi-radio-group
      class="input-wins"
      aria-label="Static"
      ariaLabel="Input"
    />
    <tedi-checkbox-group class="labelledby" aria-labelledby="own-heading" />
    <tedi-checkbox-group class="label" aria-label="Juurvili" />
    <tedi-checkbox-group
      class="input-wins"
      aria-label="Static"
      ariaLabel="Input"
    />
    <tedi-radio-card-group class="labelledby" aria-labelledby="own-heading" />
    <tedi-radio-card-group class="label" aria-label="Juurvili" />
    <tedi-radio-card-group
      class="input-wins"
      aria-label="Static"
      ariaLabel="Input"
    />
  `,
})
class StaticNameHostComponent {}

describe("bindGroupName with static attributes", () => {
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [StaticNameHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    const fixture = TestBed.createComponent(StaticNameHostComponent);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  describe.each([
    "tedi-radio-group",
    "tedi-checkbox-group",
    "tedi-radio-card-group",
  ])("%s", (selector) => {
    it("keeps a static aria-labelledby", () => {
      const group = el.querySelector(`${selector}.labelledby`)!;
      expect(group.getAttribute("aria-labelledby")).toBe("own-heading");
      expect(group.hasAttribute("aria-label")).toBe(false);
    });

    it("keeps a static aria-label", () => {
      const group = el.querySelector(`${selector}.label`)!;
      expect(group.getAttribute("aria-label")).toBe("Juurvili");
    });

    it("prefers the ariaLabel input over a static aria-label", () => {
      const group = el.querySelector(`${selector}.input-wins`)!;
      expect(group.getAttribute("aria-label")).toBe("Input");
    });
  });
});

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    CheckboxGroupComponent,
    RadioCardGroupComponent,
  ],
  template: `
    <tedi-radio-group
      class="bound-labelledby"
      [attr.aria-labelledby]="labelledby"
    />
    <tedi-radio-group class="bound-label" [attr.aria-label]="label" />
    <tedi-radio-group class="aria-property" [aria-label]="label" />
    <tedi-radio-group
      class="precedence"
      [attr.aria-labelledby]="labelledby"
      [attr.aria-label]="label"
      [label]="visibleLabel"
      [ariaLabel]="ariaLabelInput"
    />
    <tedi-checkbox-group
      class="bound-labelledby"
      [attr.aria-labelledby]="labelledby"
    />
    <tedi-checkbox-group class="bound-label" [attr.aria-label]="label" />
    <tedi-checkbox-group class="aria-property" [aria-label]="label" />
    <tedi-checkbox-group
      class="precedence"
      [attr.aria-labelledby]="labelledby"
      [attr.aria-label]="label"
      [label]="visibleLabel"
      [ariaLabel]="ariaLabelInput"
    />
    <tedi-radio-card-group
      class="bound-labelledby"
      [attr.aria-labelledby]="labelledby"
    />
    <tedi-radio-card-group class="bound-label" [attr.aria-label]="label" />
    <tedi-radio-card-group class="aria-property" [aria-label]="label" />
    <tedi-radio-card-group
      class="precedence"
      [attr.aria-labelledby]="labelledby"
      [attr.aria-label]="label"
      [label]="visibleLabel"
      [ariaLabel]="ariaLabelInput"
    />
  `,
})
class BoundNameHostComponent {
  labelledby = "own-heading";
  label = "Juurvili";
  visibleLabel?: string;
  ariaLabelInput?: string;
}

describe("bindGroupName with bound attributes", () => {
  let fixture: ComponentFixture<BoundNameHostComponent>;
  let el: HTMLElement;

  const update = (changes: Partial<BoundNameHostComponent>) => {
    Object.assign(fixture.componentInstance, changes);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BoundNameHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    fixture = TestBed.createComponent(BoundNameHostComponent);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  describe.each([
    "tedi-radio-group",
    "tedi-checkbox-group",
    "tedi-radio-card-group",
  ])("%s", (selector) => {
    const group = (name: string) =>
      el.querySelector(`${selector}.${name}`) as HTMLElement;

    it("keeps a bound aria-labelledby on the first render", () => {
      expect(group("bound-labelledby").getAttribute("aria-labelledby")).toBe(
        "own-heading",
      );
    });

    it("keeps a bound aria-label on the first render", () => {
      expect(group("bound-label").getAttribute("aria-label")).toBe("Juurvili");
      expect(group("aria-property").getAttribute("aria-label")).toBe(
        "Juurvili",
      );
    });

    it("follows the bound values", () => {
      update({ labelledby: "other-heading", label: "Puuvili" });
      expect(group("bound-labelledby").getAttribute("aria-labelledby")).toBe(
        "other-heading",
      );
      expect(group("bound-label").getAttribute("aria-label")).toBe("Puuvili");
      expect(group("aria-property").getAttribute("aria-label")).toBe("Puuvili");
    });

    it("prefers the visible label and gives the bound name back without it", () => {
      update({ visibleLabel: "Köögivili" });
      expect(group("precedence").getAttribute("aria-labelledby")).not.toBe(
        "own-heading",
      );
      update({ visibleLabel: undefined });
      expect(group("precedence").getAttribute("aria-labelledby")).toBe(
        "own-heading",
      );
    });

    it("prefers the ariaLabel input and gives the bound name back without it", () => {
      update({ ariaLabelInput: "Input" });
      expect(group("bound-label").getAttribute("aria-label")).toBe("Juurvili");
      update({ labelledby: null as unknown as string });
      expect(group("precedence").getAttribute("aria-label")).toBe("Input");
      update({ ariaLabelInput: undefined });
      expect(group("precedence").getAttribute("aria-label")).toBe("Juurvili");
    });
  });
});
