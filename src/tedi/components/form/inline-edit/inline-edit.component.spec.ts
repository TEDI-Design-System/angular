import { Component, signal, viewChild } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { InputGroupComponent } from "../input-group/input-group.component";
import { By } from "@angular/platform-browser";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { FormFieldComponent } from "../form-field/form-field.component";
import { SelectComponent } from "../select/select.component";
import { TextFieldComponent } from "../text-field/text-field.component";
import { NumberFieldComponent } from "../number-field/number-field.component";
import { SliderComponent } from "../slider/slider.component";
import { ToggleComponent } from "../toggle/toggle.component";
import { SearchComponent } from "../search/search.component";
import { RadioGroupComponent } from "../radio-group/radio-group.component";
import { RadioComponent } from "../radio/radio.component";
import { CheckboxGroupComponent } from "../checkbox-group/checkbox-group.component";
import { CheckboxComponent } from "../checkbox/checkbox.component";
import {
  InlineEditControlDirective,
  InlineEditValueDirective,
} from "./inline-edit.directives";
import { InlineEditComponent } from "./inline-edit.component";

class TranslationMock {
  translate(key: string) {
    return key;
  }
  track(key: string) {
    return () => key;
  }
}

@Component({
  standalone: true,
  imports: [
    InlineEditComponent,
    InlineEditControlDirective,
    TextFieldComponent,
  ],
  template: `
    <tedi-inline-edit
      [displayValue]="displayValue()"
      [placeholder]="placeholder()"
      [label]="label()"
      [size]="size()"
      [disabled]="disabled()"
      [invalid]="invalid()"
      [readOnly]="readOnly()"
      [fitContent]="fitContent()"
      [editIconPosition]="editIconPosition()"
      [closeOnEnter]="closeOnEnter()"
      [closeOnEscape]="closeOnEscape()"
      [closeOnBlur]="closeOnBlur()"
      [(editing)]="editing"
      (editStart)="editStarts = editStarts + 1"
      (editCommit)="commits = commits + 1"
      (editCancel)="cancels = cancels + 1"
    >
      <ng-template tediInlineEditControl>
        <input tedi-text-field [(value)]="displayValue" />
      </ng-template>
    </tedi-inline-edit>
  `,
})
class TestHostComponent {
  readonly inlineEdit = viewChild.required(InlineEditComponent);

  displayValue = signal("Mari Maasikas");
  placeholder = signal("");
  label = signal("Nimi");
  size = signal<"default" | "small">("default");
  disabled = signal(false);
  invalid = signal(false);
  readOnly = signal(false);
  fitContent = signal(false);
  editIconPosition = signal<"inline" | "end">("inline");
  closeOnEnter = signal(true);
  closeOnEscape = signal(true);
  closeOnBlur = signal(true);
  editing = signal(false);

  editStarts = 0;
  commits = 0;
  cancels = 0;
}

describe("InlineEditComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  const dom = () => fixture.nativeElement as HTMLElement;
  const trigger = () =>
    dom().querySelector<HTMLButtonElement>(".tedi-inline-edit__trigger");
  const editorInput = () =>
    dom().querySelector<HTMLInputElement>(".tedi-inline-edit__editor input");
  const root = () =>
    fixture.debugElement.query(By.directive(InlineEditComponent))
      .nativeElement as HTMLElement;

  const enterEditMode = async () => {
    trigger()!.click();
    fixture.detectChanges();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(host.inlineEdit()).toBeTruthy();
  });

  describe("read mode", () => {
    it("shows the display value on a button", () => {
      expect(trigger()).toBeTruthy();
      expect(
        trigger()!
          .querySelector(".tedi-inline-edit__value")!
          .textContent?.trim(),
      ).toBe("Mari Maasikas");
    });

    it("falls back to the placeholder when the value is blank", () => {
      host.displayValue.set("   ");
      host.placeholder.set("Sisesta nimi");
      fixture.detectChanges();

      const value = dom().querySelector(".tedi-inline-edit__value")!;
      expect(value.textContent?.trim()).toBe("Sisesta nimi");
      expect(
        value.classList.contains("tedi-inline-edit__value--placeholder"),
      ).toBe(true);
    });

    it.each(["", "   "])(
      "warns about a blank label (%j) and leaves it out of the name",
      (label) => {
        const warn = jest.spyOn(console, "warn").mockImplementation();
        host.label.set(label);
        fixture.detectChanges();

        expect(warn).toHaveBeenCalledWith(
          expect.stringContaining("[tedi-inline-edit] `label` is empty"),
        );
        expect(trigger()!.getAttribute("aria-label")).toBe(
          "Mari Maasikas, inline-edit.edit",
        );
        warn.mockRestore();
      },
    );

    it("names the trigger when the value and placeholder are empty", () => {
      host.displayValue.set("");
      fixture.detectChanges();
      expect(trigger()!.getAttribute("aria-label")).toBe(
        "Nimi, inline-edit.edit",
      );
    });

    it("trims surrounding whitespace from the label", () => {
      host.label.set("  Nimi  ");
      fixture.detectChanges();
      expect(trigger()!.getAttribute("aria-label")).toBe(
        "Nimi: Mari Maasikas, inline-edit.edit",
      );
    });

    it("announces the label, the value and the edit action", () => {
      host.label.set("Nimi");
      fixture.detectChanges();

      expect(trigger()!.getAttribute("aria-label")).toBe(
        "Nimi: Mari Maasikas, inline-edit.edit",
      );
    });

    it("leaves the edit icon colour to the component styles", () => {
      const icon = dom().querySelector("tedi-icon")!;
      expect(icon.className).toContain("tedi-icon--color-inherit");
    });

    it("renders static text with no trigger when read-only", () => {
      host.readOnly.set(true);
      fixture.detectChanges();

      expect(trigger()).toBeNull();
      expect(dom().querySelector("tedi-icon")).toBeNull();
      expect(
        dom().querySelector(".tedi-inline-edit__static")!.textContent?.trim(),
      ).toBe("Mari Maasikas");
    });

    it("does not enter edit mode when read-only", async () => {
      host.readOnly.set(true);
      fixture.detectChanges();
      host.inlineEdit().startEditing();
      fixture.detectChanges();
      await fixture.whenStable();

      expect(editorInput()).toBeNull();
      expect(host.inlineEdit().editing()).toBe(false);
      expect(host.editing()).toBe(false);
      expect(host.editStarts).toBe(0);
    });

    it("rejects programmatic entry while read-only", async () => {
      host.readOnly.set(true);
      host.editing.set(true);
      fixture.detectChanges();
      await fixture.whenStable();

      expect(editorInput()).toBeNull();
      expect(host.inlineEdit().editing()).toBe(false);
      expect(host.editStarts).toBe(0);
    });

    it("leaves edit mode when the value becomes read-only", async () => {
      await enterEditMode();
      host.readOnly.set(true);
      fixture.detectChanges();
      await fixture.whenStable();

      expect(editorInput()).toBeNull();
      expect(host.inlineEdit().editing()).toBe(false);
      expect(host.commits).toBe(0);
      expect(host.cancels).toBe(0);
    });

    it("shows the edit icon", () => {
      expect(dom().querySelector("tedi-icon")?.textContent?.trim()).toBe(
        "edit",
      );
    });

    it("hides the edit icon while invalid", () => {
      host.invalid.set(true);
      fixture.detectChanges();

      expect(dom().querySelector("tedi-icon")).toBeNull();
    });
  });

  describe("host classes", () => {
    it("reflects size", () => {
      expect(root().classList).not.toContain("tedi-inline-edit--small");

      host.size.set("small");
      fixture.detectChanges();

      expect(root().classList).toContain("tedi-inline-edit--small");
    });

    it("reflects invalid, and disables the trigger itself", () => {
      host.invalid.set(true);
      host.disabled.set(true);
      fixture.detectChanges();

      expect(root().classList).toContain("tedi-inline-edit--invalid");
      expect(trigger()!.disabled).toBe(true);
    });

    it("fills its container until fit content is turned on", () => {
      expect(root().classList).not.toContain("tedi-inline-edit--fit-content");

      host.fitContent.set(true);
      fixture.detectChanges();

      expect(root().classList).toContain("tedi-inline-edit--fit-content");
    });
  });

  describe("entering edit mode", () => {
    it("swaps the trigger for the control and emits editStart", async () => {
      await enterEditMode();

      expect(trigger()).toBeNull();
      expect(editorInput()).toBeTruthy();
      expect(host.editStarts).toBe(1);
      expect(host.editing()).toBe(true);
      expect(root().classList).toContain("tedi-inline-edit--editing");
    });

    it("does not take focus when initially rendered in edit mode", async () => {
      fixture.destroy();
      const outside = document.createElement("button");
      document.body.appendChild(outside);
      outside.focus();
      try {
        fixture = TestBed.createComponent(TestHostComponent);
        host = fixture.componentInstance;
        host.editing.set(true);
        fixture.detectChanges();
        await fixture.whenStable();

        expect(editorInput()).toBeTruthy();
        expect(document.activeElement).toBe(outside);
        expect(host.editStarts).toBe(1);
      } finally {
        outside.remove();
      }
    });

    it("moves focus into the control", async () => {
      await enterEditMode();

      expect(document.activeElement).toBe(editorInput());
    });

    it("renders the control at the small size so it matches the row", async () => {
      await enterEditMode();

      expect(editorInput()!.classList).toContain("tedi-text-field--small");
    });

    it("survives the focusout fired by destroying the trigger", async () => {
      // The real browser sequence: the trigger is focused by the click, then
      // destroyed by the swap, firing focusout with a null relatedTarget
      // before the control exists to take focus.
      trigger()!.focus();
      trigger()!.click();
      root().dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: null }),
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
      expect(editorInput()).toBeTruthy();
      expect(document.activeElement).toBe(editorInput());
    });

    it("does nothing while disabled", async () => {
      host.disabled.set(true);
      fixture.detectChanges();

      await enterEditMode();

      expect(host.editing()).toBe(false);
      expect(host.editStarts).toBe(0);
    });

    it("can be driven from outside through the editing model", async () => {
      host.editing.set(true);
      fixture.detectChanges();
      await fixture.whenStable();

      expect(editorInput()).toBeTruthy();
      expect(document.activeElement).toBe(editorInput());
      expect(host.editStarts).toBe(1);
      host.editing.set(false);
      fixture.detectChanges();
      expect(host.commits).toBe(0);
      expect(host.cancels).toBe(0);
    });
  });

  describe("leaving edit mode", () => {
    it("commits on Enter and returns focus to the trigger", async () => {
      await enterEditMode();

      editorInput()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(host.commits).toBe(1);
      expect(host.cancels).toBe(0);
      expect(host.editing()).toBe(false);
      expect(document.activeElement).toBe(trigger());
    });

    it("leaves Enter to a button inside the editor", async () => {
      await enterEditMode();

      const button = document.createElement("button");
      dom().querySelector(".tedi-inline-edit__editor")!.appendChild(button);
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
      });
      button.dispatchEvent(event);
      fixture.detectChanges();

      expect(event.defaultPrevented).toBe(false);
      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });

    it.each([
      ["a textarea", "textarea", {}, {}],
      ["a combobox", "div", { role: "combobox" }, {}],
      ["a listbox option", "div", { role: "listbox" }, {}],
      ["Shift+Enter", "input", {}, { shiftKey: true }],
    ])("leaves Enter to %s", async (_name, tag, attrs, init) => {
      await enterEditMode();

      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      dom().querySelector(".tedi-inline-edit__editor")!.appendChild(el);
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
        ...init,
      });
      el.dispatchEvent(event);
      fixture.detectChanges();

      expect(event.defaultPrevented).toBe(false);
      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });

    it("listens for focus leaving only while editing", async () => {
      const add = jest.spyOn(document, "addEventListener");
      const remove = jest.spyOn(document, "removeEventListener");
      const focusOut = (spy: jest.SpyInstance) =>
        spy.mock.calls.filter(([type]) => type === "focusout").length;

      expect(focusOut(add)).toBe(0);

      await enterEditMode();
      expect(focusOut(add)).toBe(1);

      editorInput()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(focusOut(remove)).toBe(1);
      add.mockRestore();
      remove.mockRestore();
    });

    it("cancels on Escape", async () => {
      await enterEditMode();

      editorInput()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(host.cancels).toBe(1);
      expect(host.commits).toBe(0);
      expect(host.editing()).toBe(false);
    });

    it.each(["Enter", "Escape"])(
      "ignores %s during IME composition",
      async (key) => {
        await enterEditMode();
        editorInput()!.dispatchEvent(
          new KeyboardEvent("keydown", {
            key,
            bubbles: true,
            isComposing: true,
          }),
        );
        fixture.detectChanges();
        expect(host.editing()).toBe(true);
        expect(host.commits).toBe(0);
        expect(host.cancels).toBe(0);
      },
    );

    it("ignores a key the control already handled", async () => {
      await enterEditMode();

      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
      });
      event.preventDefault();
      editorInput()!.dispatchEvent(event);
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });

    it("commits when focus leaves the component", async () => {
      await enterEditMode();

      const outside = document.createElement("button");
      document.body.appendChild(outside);

      root().dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: outside }),
      );
      fixture.detectChanges();

      expect(host.commits).toBe(1);
      expect(host.editing()).toBe(false);

      outside.remove();
    });

    it("stays open while focus moves within the component", async () => {
      await enterEditMode();

      root().dispatchEvent(
        new FocusEvent("focusout", {
          bubbles: true,
          relatedTarget: editorInput(),
        }),
      );
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });

    it("stays open in its linked overlay and commits when focus leaves it", async () => {
      await enterEditMode();

      const overlay = document.createElement("div");
      overlay.className = "cdk-overlay-container";
      overlay.id = "inline-edit-options";
      editorInput()!.setAttribute("aria-controls", overlay.id);
      const option = document.createElement("button");
      overlay.appendChild(option);
      document.body.appendChild(overlay);

      root().dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: option }),
      );
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);

      editorInput()!.removeAttribute("aria-controls");
      option.dispatchEvent(
        new FocusEvent("focusout", {
          bubbles: true,
          relatedTarget: document.body,
        }),
      );
      fixture.detectChanges();
      expect(host.commits).toBe(1);
      expect(host.editing()).toBe(false);
      overlay.remove();
    });
  });

  const addPane = () => {
    const pane = document.createElement("div");
    pane.className = "cdk-overlay-pane";
    document.body.appendChild(pane);
    return pane;
  };

  it("commits when focus moves to an overlay that was already open", async () => {
    // A modal hosting the field, say — it predates the edit, so it is not ours.
    const pane = addPane();
    await enterEditMode();

    editorInput()!.dispatchEvent(
      new FocusEvent("focusout", { bubbles: true, relatedTarget: pane }),
    );
    fixture.detectChanges();

    expect(host.commits).toBe(1);
    expect(host.editing()).toBe(false);
    pane.remove();
  });

  it("stays open when the control opens an overlay during the edit", async () => {
    // tedi-date-field's calendar links its pane with neither aria-controls nor
    // aria-owns, so only the "opened after we started" rule keeps it open.
    await enterEditMode();
    const pane = addPane();

    editorInput()!.dispatchEvent(
      new FocusEvent("focusout", { bubbles: true, relatedTarget: pane }),
    );
    fixture.detectChanges();

    expect(host.commits).toBe(0);
    expect(host.editing()).toBe(true);
    pane.remove();
  });

  describe("opting out of the exit triggers", () => {
    it("keeps Enter inside the control when closeOnEnter is off", async () => {
      host.closeOnEnter.set(false);
      fixture.detectChanges();
      await enterEditMode();

      editorInput()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });

    it("ignores Escape when closeOnEscape is off", async () => {
      host.closeOnEscape.set(false);
      fixture.detectChanges();
      await enterEditMode();

      editorInput()!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.cancels).toBe(0);
    });

    it("ignores focus leaving when closeOnBlur is off", async () => {
      host.closeOnBlur.set(false);
      fixture.detectChanges();
      await enterEditMode();

      root().dispatchEvent(
        new FocusEvent("focusout", { bubbles: true, relatedTarget: null }),
      );
      fixture.detectChanges();

      expect(host.editing()).toBe(true);
      expect(host.commits).toBe(0);
    });
  });
});

describe("InlineEditComponent custom read view", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      InlineEditValueDirective,
      TextFieldComponent,
    ],
    template: `
      <tedi-inline-edit displayValue="done" label="Olek">
        <ng-template tediInlineEditValue>
          <b class="custom-value">Lõpetatud</b>
        </ng-template>
        <ng-template tediInlineEditControl>
          <input tedi-text-field value="done" aria-label="Olek" />
        </ng-template>
      </tedi-inline-edit>
    `,
  })
  class ValueHostComponent {}

  it("renders the value template instead of displayValue", async () => {
    await TestBed.configureTestingModule({
      imports: [ValueHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ValueHostComponent);
    fixture.detectChanges();

    const dom = fixture.nativeElement as HTMLElement;
    expect(dom.querySelector(".custom-value")!.textContent).toBe("Lõpetatud");
    expect(
      dom.querySelector(".tedi-inline-edit__value")!.textContent,
    ).not.toContain("done");
  });
});

describe("InlineEditComponent defaults", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      TextFieldComponent,
    ],
    template: `
      <tedi-inline-edit displayValue="Mari" label="Nimi">
        <ng-template tediInlineEditControl>
          <input tedi-text-field value="Mari" />
        </ng-template>
      </tedi-inline-edit>
    `,
  })
  class DefaultsHostComponent {}

  it("puts the edit icon at the end of the row", async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultsHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(DefaultsHostComponent);
    fixture.detectChanges();

    const root = (fixture.nativeElement as HTMLElement).querySelector(
      "tedi-inline-edit",
    )!;
    expect(root.classList).toContain("tedi-inline-edit--icon-end");
  });
});

describe("InlineEditComponent projected feedback", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      TextFieldComponent,
      FeedbackTextComponent,
    ],
    template: `
      <tedi-inline-edit displayValue="Mari" label="Nimi" invalid>
        <ng-template tediInlineEditControl>
          <input tedi-text-field value="Mari" />
        </ng-template>
        <tedi-feedback-text text="Vigane väärtus" type="error" />
      </tedi-inline-edit>
    `,
  })
  class FeedbackHostComponent {}

  it("links the feedback text to the trigger", async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(FeedbackHostComponent);
    fixture.detectChanges();

    const dom = fixture.nativeElement as HTMLElement;
    const describedBy = dom
      .querySelector(".tedi-inline-edit__trigger")!
      .getAttribute("aria-describedby");

    expect(describedBy).toBeTruthy();
    expect(dom.querySelector(`#${describedBy}`)!.textContent).toContain(
      "Vigane väärtus",
    );
  });
});

describe("InlineEditComponent feedback on the editor", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      TextFieldComponent,
      FeedbackTextComponent,
    ],
    template: `
      <tedi-inline-edit
        displayValue="Mari"
        label="Nimi"
        invalid
        [editing]="true"
      >
        <ng-template tediInlineEditControl>
          <input tedi-text-field value="Mari" />
        </ng-template>
        <tedi-feedback-text text="Vigane väärtus" type="error" />
      </tedi-inline-edit>
    `,
  })
  class EditorFeedbackHostComponent {}

  it("links the feedback text to the editor control", async () => {
    await TestBed.configureTestingModule({
      imports: [EditorFeedbackHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(EditorFeedbackHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const dom = fixture.nativeElement as HTMLElement;
    const describedBy = dom
      .querySelector(".tedi-inline-edit__editor input")!
      .getAttribute("aria-describedby");

    expect(describedBy).toBeTruthy();
    expect(dom.querySelector(`#${describedBy}`)!.textContent).toContain(
      "Vigane väärtus",
    );
  });
});

describe("InlineEditComponent feedback on a select editor", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      SelectComponent,
      FeedbackTextComponent,
    ],
    template: `
      <tedi-inline-edit
        displayValue="Eesti"
        label="Riik"
        invalid
        [editing]="true"
      >
        <ng-template tediInlineEditControl>
          <tedi-select
            inputId="ie-select"
            ariaLabel="Riik"
            [options]="options"
            bindLabel="label"
            bindValue="value"
          />
        </ng-template>
        <tedi-feedback-text text="Vali riik" type="error" />
      </tedi-inline-edit>
    `,
  })
  class SelectFeedbackHostComponent {
    options = [
      { value: "ee", label: "Eesti" },
      { value: "fi", label: "Soome" },
    ];
  }

  it("links the feedback text to the select", async () => {
    await TestBed.configureTestingModule({
      imports: [SelectFeedbackHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(SelectFeedbackHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const dom = fixture.nativeElement as HTMLElement;
    const describedBy = dom
      .querySelector(".tedi-inline-edit__editor [role=combobox]")!
      .getAttribute("aria-describedby");

    expect(describedBy).toBeTruthy();
    expect(dom.querySelector(`#${describedBy}`)!.textContent).toContain(
      "Vali riik",
    );
  });
});

describe("InlineEditComponent feedback on other editors", () => {
  const editors: {
    name: string;
    control: string;
    described: string;
    ownText?: string;
  }[] = [
    {
      name: "number field",
      control: `<tedi-number-field inputId="ie-control" ariaLabel="Kogus" />`,
      described: "input",
    },
    {
      name: "slider",
      control: `<tedi-slider inputId="ie-control" ariaLabel="Kogus" />`,
      described: "input[type=range]",
    },
    {
      name: "toggle",
      control: `<tedi-toggle inputId="ie-control" ariaLabel="Teavitused" />`,
      described: "[role=switch]",
    },
    {
      name: "search",
      control: `<tedi-search inputId="ie-control" ariaLabel="Otsing" />`,
      described: "input",
    },
    {
      name: "radio group",
      control: `
        <tedi-radio-group ariaLabel="Transport" value="bus">
          <input tedi-radio type="radio" value="bus" aria-label="Buss" />
        </tedi-radio-group>`,
      described: "[role=radiogroup]",
    },
    {
      name: "checkbox group",
      control: `
        <tedi-checkbox-group ariaLabel="Lisad" [values]="['a']">
          <input tedi-checkbox type="checkbox" value="a" aria-label="A" />
        </tedi-checkbox-group>`,
      described: "[role=group]",
    },
    {
      name: "text field inside a form field",
      control: `
        <tedi-form-field>
          <input tedi-text-field aria-label="Nimi" />
          <tedi-feedback-text id="own-hint" text="Oma vihje" />
        </tedi-form-field>`,
      described: "input",
      ownText: "Oma vihje",
    },
    {
      name: "select inside a form field",
      control: `
        <tedi-form-field>
          <tedi-select
            inputId="ie-control"
            ariaLabel="Riik"
            [options]="[{ value: 'ee', label: 'Eesti' }]"
            bindLabel="label"
            bindValue="value"
          />
        </tedi-form-field>`,
      described: "[role=combobox]",
    },
    {
      name: "number field inside a form field",
      control: `
        <tedi-form-field>
          <tedi-number-field inputId="ie-control" ariaLabel="Kogus" />
        </tedi-form-field>`,
      described: "input",
    },
  ];

  it.each(editors)(
    "links the feedback text to a $name",
    async ({ control, described, ownText }) => {
      @Component({
        standalone: true,
        imports: [
          InlineEditComponent,
          InlineEditControlDirective,
          FeedbackTextComponent,
          NumberFieldComponent,
          SliderComponent,
          ToggleComponent,
          SearchComponent,
          RadioGroupComponent,
          RadioComponent,
          CheckboxGroupComponent,
          CheckboxComponent,
          FormFieldComponent,
          TextFieldComponent,
          SelectComponent,
        ],
        template: `
          <tedi-inline-edit
            displayValue="1"
            label="Väli"
            invalid
            [editing]="true"
          >
            <ng-template tediInlineEditControl>${control}</ng-template>
            <tedi-feedback-text text="Vigane väärtus" type="error" />
          </tedi-inline-edit>
        `,
      })
      class EditorHostComponent {}

      await TestBed.configureTestingModule({
        imports: [EditorHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      }).compileComponents();

      const fixture = TestBed.createComponent(EditorHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      const dom = fixture.nativeElement as HTMLElement;
      const ids = dom
        .querySelector(`.tedi-inline-edit__editor ${described}`)!
        .getAttribute("aria-describedby")!
        .split(" ");
      const texts = ids.map((id) => dom.querySelector(`#${id}`)!.textContent);

      expect(texts[0]).toContain("Vigane väärtus");
      if (ownText) expect(texts[1]).toContain(ownText);
    },
  );
});

describe("InlineEditComponent inside a form field", () => {
  @Component({
    standalone: true,
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      TextFieldComponent,
      FormFieldComponent,
      InputGroupComponent,
    ],
    template: `
      <tedi-input-group [disabled]="disabled()"
        ><tedi-form-field>
          <tedi-inline-edit displayValue="Mari" label="Nimi">
            <ng-template tediInlineEditControl>
              <input tedi-text-field value="Mari" />
            </ng-template>
          </tedi-inline-edit> </tedi-form-field
      ></tedi-input-group>
    `,
  })
  class WrappedHostComponent {
    disabled = signal(false);
    readonly inlineEdit = viewChild.required(InlineEditComponent);
  }

  it("folds the wrapping field's disabled state in", async () => {
    await TestBed.configureTestingModule({
      imports: [WrappedHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(WrappedHostComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.inlineEdit().disabled()).toBe(false);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    const trigger = fixture.nativeElement.querySelector("button");
    expect(trigger.disabled).toBe(true);
    trigger.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.inlineEdit().editing()).toBe(false);
  });
});

describe("InlineEditComponent with updateOn blur", () => {
  @Component({
    imports: [
      InlineEditComponent,
      InlineEditControlDirective,
      TextFieldComponent,
      ReactiveFormsModule,
    ],
    template: `
      <tedi-inline-edit
        [displayValue]="control.value"
        label="Name"
        (editCommit)="committed = control.value"
      >
        <ng-template tediInlineEditControl>
          <input tedi-text-field [formControl]="control" aria-label="Name" />
        </ng-template>
      </tedi-inline-edit>
    `,
  })
  class BlurHost {
    control = new FormControl("Mari", { nonNullable: true, updateOn: "blur" });
    committed = "";
  }
  it("flushes the pending value before emitting commit on Enter", async () => {
    await TestBed.configureTestingModule({
      imports: [BlurHost],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(BlurHost);
    fixture.detectChanges();
    fixture.nativeElement.querySelector("button").click();
    fixture.detectChanges();
    await fixture.whenStable();
    const input = fixture.nativeElement.querySelector("input");
    input.value = "Updated";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(fixture.componentInstance.control.value).toBe("Mari");
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.committed).toBe("Updated");
  });
});
