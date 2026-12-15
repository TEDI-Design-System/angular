import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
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

describe("groupName", () => {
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
