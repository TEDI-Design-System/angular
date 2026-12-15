import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { OptionContentComponent } from "./option-content.component";
import { OptionContentLabelComponent } from "./option-content-label.component";
import { OptionContentMetaComponent } from "./option-content-meta.component";

describe("OptionContentComponent", () => {
  let fixture: ComponentFixture<OptionContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OptionContentComponent],
    });

    fixture = TestBed.createComponent(OptionContentComponent);
    fixture.detectChanges();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should render a presentational, aria-hidden, non-tabbable checkbox", () => {
    fixture.componentRef.setInput("type", "checkbox");
    fixture.detectChanges();

    const input = fixture.debugElement.query(
      By.css(".tedi-option-content__checkbox"),
    ).nativeElement as HTMLInputElement;

    expect(input.getAttribute("aria-hidden")).toBe("true");
    expect(input.getAttribute("tabindex")).toBe("-1");
  });

  it("should render a presentational, aria-hidden, non-tabbable radio", () => {
    fixture.componentRef.setInput("type", "radio");
    fixture.detectChanges();

    const input = fixture.debugElement.query(
      By.css(".tedi-option-content__radio"),
    ).nativeElement as HTMLInputElement;

    expect(input.getAttribute("aria-hidden")).toBe("true");
    expect(input.getAttribute("tabindex")).toBe("-1");
  });
});

@Component({
  standalone: true,
  imports: [
    OptionContentComponent,
    OptionContentLabelComponent,
    OptionContentMetaComponent,
  ],
  template: `
    <ul role="listbox">
      <li role="option" aria-describedby="existing">
        @if (showContent) {
          <tedi-option-content>
            <tedi-option-content-label>Tallinn</tedi-option-content-label>
            <tedi-option-content-meta>3 timeslots</tedi-option-content-meta>
          </tedi-option-content>
        }
      </li>
    </ul>
    <tedi-option-content class="standalone">
      <tedi-option-content-label>Tartu</tedi-option-content-label>
      <tedi-option-content-meta>5 timeslots</tedi-option-content-meta>
    </tedi-option-content>
  `,
})
class MetaHostComponent {
  showContent = true;
}

describe("OptionContentMetaComponent", () => {
  let fixture: ComponentFixture<MetaHostComponent>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [MetaHostComponent] });
    fixture = TestBed.createComponent(MetaHostComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("describes its option instead of adding to the option's name", () => {
    const option = el.querySelector('[role="option"]')!;
    const meta = option.querySelector(".tedi-option-content__meta")!;

    expect(meta.id).toBeTruthy();
    expect(meta.getAttribute("aria-hidden")).toBe("true");
    expect(option.getAttribute("aria-describedby")).toBe(`existing ${meta.id}`);
  });

  it("stays readable outside an option", () => {
    const meta = el.querySelector(".standalone .tedi-option-content__meta")!;

    expect(meta.hasAttribute("aria-hidden")).toBe(false);
  });

  it("removes its id from the option when destroyed", () => {
    const option = el.querySelector('[role="option"]')!;
    const meta = option.querySelector(".tedi-option-content__meta")!;
    expect(option.getAttribute("aria-describedby")).toContain(meta.id);

    fixture.componentInstance.showContent = false;
    fixture.detectChanges();

    expect(option.getAttribute("aria-describedby")).toBe("existing");
  });
});
