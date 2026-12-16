import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { CheckboxGroupComponent } from "../checkbox-group/checkbox-group.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { RadioCardGroupComponent } from "../radio-card-group/radio-card-group.component";
import { RadioGroupComponent } from "../radio-group/radio-group.component";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

@Component({
  standalone: true,
  imports: [
    RadioGroupComponent,
    CheckboxGroupComponent,
    RadioCardGroupComponent,
    FeedbackTextComponent,
  ],
  template: `
    <tedi-radio-group [attr.aria-describedby]="hint" />
    <tedi-checkbox-group [attr.aria-describedby]="hint" />
    <tedi-radio-card-group [attr.aria-describedby]="hint" />
    <tedi-radio-group class="feedback" [attr.aria-describedby]="hint">
      <tedi-feedback-text text="Viga" />
    </tedi-radio-group>
    <tedi-checkbox-group class="feedback" [attr.aria-describedby]="hint">
      <tedi-feedback-text text="Viga" />
    </tedi-checkbox-group>
    <tedi-radio-card-group class="feedback" [attr.aria-describedby]="hint">
      <tedi-feedback-text text="Viga" />
    </tedi-radio-card-group>
  `,
})
class BoundDescribedByHostComponent {
  hint: string | null = "own-hint";
}

type Group =
  RadioGroupComponent | CheckboxGroupComponent | RadioCardGroupComponent;

describe("hostIdList with a bound aria-describedby", () => {
  let fixture: ComponentFixture<BoundDescribedByHostComponent>;

  const update = (hint: string | null) => {
    fixture.componentInstance.hint = hint;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BoundDescribedByHostComponent],
      providers: [{ provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" }],
    });
    fixture = TestBed.createComponent(BoundDescribedByHostComponent);
    fixture.detectChanges();
  });

  describe.each([
    ["tedi-radio-group", RadioGroupComponent],
    ["tedi-checkbox-group", CheckboxGroupComponent],
    ["tedi-radio-card-group", RadioCardGroupComponent],
  ] as const)("%s", (_selector, type) => {
    const debugGroup = (feedback = false) =>
      fixture.debugElement
        .queryAll(By.directive(type))
        .find(
          (d) => d.nativeElement.classList.contains("feedback") === feedback,
        )!;
    const element = (feedback = false) =>
      debugGroup(feedback).nativeElement as HTMLElement;
    const group = () => debugGroup().componentInstance as Group;
    const feedbackId = () =>
      element(true).querySelector("tedi-feedback-text")!.id;

    it("keeps it on the first render", () => {
      expect(element().getAttribute("aria-describedby")).toBe("own-hint");
    });

    it("adds ids passed to setDescribedBy after it", () => {
      group().setDescribedBy(["external-error"]);
      fixture.detectChanges();
      expect(element().getAttribute("aria-describedby")).toBe(
        "own-hint external-error",
      );

      group().setDescribedBy([]);
      fixture.detectChanges();
      expect(element().getAttribute("aria-describedby")).toBe("own-hint");
    });

    it("keeps ids passed to setDescribedBy when the binding changes", () => {
      group().setDescribedBy(["external-error"]);
      fixture.detectChanges();

      update("other-hint");
      expect(element().getAttribute("aria-describedby")).toBe(
        "other-hint external-error",
      );

      update(null);
      expect(element().getAttribute("aria-describedby")).toBe("external-error");
    });

    it("adds the projected feedback text after it", () => {
      expect(feedbackId()).toBeTruthy();
      expect(element(true).getAttribute("aria-describedby")).toBe(
        `own-hint ${feedbackId()}`,
      );

      update(null);
      expect(element(true).getAttribute("aria-describedby")).toBe(feedbackId());
    });
  });
});
