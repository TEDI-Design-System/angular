import { Component, signal, viewChildren } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import {
  CardStepperAllowJump,
  CardStepperComponent,
  CardStepperCounterPosition,
  CardStepperDescriptionPosition,
  CardStepperHeadingLevel,
} from "./card-stepper.component";
import { CardStepperStepComponent } from "./card-stepper-step/card-stepper-step.component";
import { CardStepperStepContentDirective } from "./card-stepper-step/card-stepper-step-content.directive";
import { CardStepperSubStepComponent } from "./card-stepper-sub-step/card-stepper-sub-step.component";
import { ModalService } from "../../overlay/modal/modal.service";

/** The sheet leaves the page after its 300ms close animation. */
const SHEET_CLOSE_MS = 350;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class TranslationMock {
  translate(key: string, ...args: unknown[]) {
    return args.length ? `${key}:${args.join(",")}` : key;
  }

  track(key: string) {
    return () => key;
  }
}

@Component({
  standalone: true,
  imports: [
    CardStepperComponent,
    CardStepperStepComponent,
    CardStepperStepContentDirective,
    CardStepperSubStepComponent,
  ],
  template: `
    <tedi-card-stepper
      ariaLabel="Taotluse sammud"
      [(activeStep)]="activeStep"
      [showStepNumber]="showStepNumber()"
      [showStatusIcon]="showStatusIcon()"
      [showNavigation]="showNavigation()"
      [showProgress]="showProgress()"
      [showStepList]="showStepList()"
      [descriptionPosition]="descriptionPosition()"
      [counterPosition]="counterPosition()"
      [allowJump]="allowJump()"
      [headingLevel]="headingLevel()"
    >
      <tedi-card-stepper-step title="Isikuandmed" completed />
      <tedi-card-stepper-step
        title="Dokumendid"
        description="Täidab ametnik"
        [completed]="secondCompleted()"
        [error]="secondError()"
        [opened]="secondOpened()"
      >
        @if (withBottomSlot()) {
          <ng-template tediCardStepperStepContent>
            <span class="bottom-slot">Loe lähemalt</span>
          </ng-template>
        }
        @if (withSubSteps()) {
          <tedi-card-stepper-sub-step title="Pass" completed />
          <tedi-card-stepper-sub-step title="Foto" selected />
        }
      </tedi-card-stepper-step>
      <tedi-card-stepper-step title="Puudub" [disabled]="true" />
      @if (withLastStep()) {
        <tedi-card-stepper-step title="Ülevaade" />
      }
    </tedi-card-stepper>
  `,
})
class TestHostComponent {
  activeStep = signal(1);
  headingLevel = signal<CardStepperHeadingLevel>("h4");
  showStepNumber = signal(true);
  showStatusIcon = signal(false);
  showNavigation = signal(false);
  showProgress = signal(true);
  showStepList = signal(true);
  withBottomSlot = signal(false);
  withSubSteps = signal(false);
  withLastStep = signal(true);
  secondCompleted = signal(false);
  secondError = signal(false);
  secondOpened = signal<boolean | undefined>(undefined);
  steps = viewChildren(CardStepperStepComponent);
  descriptionPosition = signal<CardStepperDescriptionPosition>("bottom");
  counterPosition = signal<CardStepperCounterPosition>("inline");
  allowJump = signal<CardStepperAllowJump>(true);
}

describe("CardStepperComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let documentRef: Document;

  function query(selector: string): HTMLElement | null {
    return fixture.nativeElement.querySelector(selector);
  }

  function queryAll(selector: string): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll(selector));
  }

  function queryModal(selector: string): HTMLElement | null {
    return documentRef.body.querySelector(selector);
  }

  function queryAllModal(selector: string): HTMLElement[] {
    return Array.from(documentRef.body.querySelectorAll(selector));
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    documentRef = TestBed.inject(DOCUMENT);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it("should expose the card as a labelled group", () => {
    const card = query("tedi-card-stepper")!;

    expect(card.getAttribute("role")).toBe("group");
    expect(card.getAttribute("aria-label")).toBe("Taotluse sammud");
  });

  it("should render only the active step on the card", () => {
    expect(query(".tedi-card-stepper__title")?.textContent?.trim()).toContain(
      "Dokumendid",
    );
    expect(query(".tedi-card-stepper__indicator")?.textContent?.trim()).toBe(
      "2",
    );
  });

  it("should render the counter visibly and spell it out for screen readers", () => {
    const counter = query(".tedi-card-stepper__counter")!;

    expect(counter.querySelector("[aria-hidden]")?.textContent?.trim()).toBe(
      "2 / 4",
    );
    expect(counter.querySelector(".sr-only")?.textContent).toContain(
      "card-stepper.status:2,4",
    );
  });

  it("should render one progress segment per step, filled up to the active one", () => {
    const segments = queryAll(".tedi-card-stepper__segment");
    const done = queryAll(".tedi-card-stepper__segment--done");

    expect(segments.length).toBe(4);
    expect(done.length).toBe(2);
  });

  it("should hide the progress bar when asked", () => {
    host.showProgress.set(false);
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__progress")).toBeNull();
  });

  it("should render the label as an h4 by default and switch the heading element", () => {
    expect(query(".tedi-card-stepper__title")?.tagName).toBe("H4");

    host.headingLevel.set("h2");
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__title")?.tagName).toBe("H2");
  });

  it("should drop the step number when asked", () => {
    host.showStepNumber.set(false);
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__indicator")).toBeNull();
    expect(query(".tedi-card-stepper__main")?.classList).toContain(
      "tedi-card-stepper__main--no-lead",
    );
  });

  it("should move the counter above the label", () => {
    host.counterPosition.set("top");
    fixture.detectChanges();

    expect(
      query(".tedi-card-stepper__top .tedi-card-stepper__counter"),
    ).toBeTruthy();
    expect(
      query(".tedi-card-stepper__trail .tedi-card-stepper__counter"),
    ).toBeNull();
  });

  it("should move the counter below the label and out of the controls", () => {
    host.counterPosition.set("bottom");
    fixture.detectChanges();

    expect(
      query(".tedi-card-stepper__body .tedi-card-stepper__counter"),
    ).toBeTruthy();
    expect(
      query(".tedi-card-stepper__trail .tedi-card-stepper__counter"),
    ).toBeNull();
  });

  it("should move the description above the label", () => {
    host.descriptionPosition.set("top");
    fixture.detectChanges();

    expect(
      query(".tedi-card-stepper__top .tedi-card-stepper__description"),
    ).toBeTruthy();
  });

  it("should announce the status icon", () => {
    host.showStatusIcon.set(true);
    host.secondCompleted.set(true);
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__status-icon")).toBeTruthy();
    expect(query(".tedi-card-stepper__title .sr-only")?.textContent).toContain(
      "vertical-stepper.completed",
    );
  });

  it("should show the completed icon when a step is both completed and in error", () => {
    host.showStatusIcon.set(true);
    host.secondCompleted.set(true);
    host.secondError.set(true);
    fixture.detectChanges();

    const icons = Array.from(
      fixture.nativeElement.querySelectorAll(".tedi-card-stepper__status-icon"),
      (icon: Element) => icon.textContent?.trim(),
    );

    expect(icons).toEqual(["check"]);
  });

  it("should keep the title text apart from the status icon so only the text is truncated", () => {
    host.showStatusIcon.set(true);
    host.secondCompleted.set(true);
    fixture.detectChanges();

    const text = query(".tedi-card-stepper__title-text");

    expect(text?.textContent?.trim()).toBe("Dokumendid");
    expect(text?.querySelector(".tedi-card-stepper__status-icon")).toBeNull();
    expect(query(".tedi-card-stepper__status-icon")).toBeTruthy();
  });

  it("should project the step's bottom content only for the active step", () => {
    host.withBottomSlot.set(true);
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__bottom-slot .bottom-slot")).toBeTruthy();

    host.activeStep.set(0);
    fixture.detectChanges();

    expect(query(".tedi-card-stepper__bottom-slot")).toBeNull();
  });

  it("should announce the active step in a live region", () => {
    const status = query('[role="status"]');

    expect(status?.getAttribute("aria-live")).toBe("polite");
    expect(status?.getAttribute("aria-atomic")).toBe("true");
    expect(status?.textContent?.trim()).toBe("card-stepper.status:2,4");

    host.activeStep.set(3);
    fixture.detectChanges();

    expect(query('[role="status"]')?.textContent?.trim()).toBe(
      "card-stepper.status:4,4",
    );
  });

  describe("bottom edge", () => {
    function stepper(): HTMLElement {
      return query("tedi-card-stepper")!;
    }

    it("should let the progress bar form the bottom edge", () => {
      expect(stepper().classList).toContain(
        "tedi-card-stepper--progress-flush",
      );
    });

    it("should close the card with a border when a bottom slot follows the progress bar", () => {
      host.withBottomSlot.set(true);
      fixture.detectChanges();

      expect(stepper().classList).not.toContain(
        "tedi-card-stepper--progress-flush",
      );
    });

    it("should close the card with a border without a progress bar", () => {
      host.showProgress.set(false);
      fixture.detectChanges();

      expect(stepper().classList).not.toContain(
        "tedi-card-stepper--progress-flush",
      );
    });
  });

  describe("activeStep clamping", () => {
    it("should clamp an index past the last step back into the model", () => {
      host.activeStep.set(99);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(3);
      expect(query(".tedi-card-stepper__title")?.textContent?.trim()).toBe(
        "Ülevaade",
      );
    });

    it("should clamp the model down when the step count shrinks", () => {
      host.activeStep.set(3);
      fixture.detectChanges();
      expect(host.activeStep()).toBe(3);

      host.withLastStep.set(false);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(2);
    });

    it("should fold a fractional index onto a real step", () => {
      host.activeStep.set(1.5);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(1);
      expect(query(".tedi-card-stepper__title")?.textContent?.trim()).toBe(
        "Dokumendid",
      );
    });

    it("should fall back to the first step for a non-finite index", () => {
      host.activeStep.set(Number.NaN);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(0);
      expect(query(".tedi-card-stepper__title")?.textContent?.trim()).toBe(
        "Isikuandmed",
      );
    });

    it("should clamp a negative index back into the model", () => {
      host.activeStep.set(-5);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(0);
      expect(query(".tedi-card-stepper__title")?.textContent?.trim()).toBe(
        "Isikuandmed",
      );
    });
  });

  describe("navigation arrows", () => {
    beforeEach(() => {
      host.showNavigation.set(true);
      fixture.detectChanges();
    });

    it("should replace the step number with the back arrow", () => {
      expect(query(".tedi-card-stepper__indicator")).toBeNull();
      expect(query(".tedi-card-stepper__nav-previous")).toBeTruthy();
    });

    it("should step backwards", () => {
      query(".tedi-card-stepper__nav-previous")?.click();
      fixture.detectChanges();

      expect(host.activeStep()).toBe(0);
    });

    it("should skip disabled steps when stepping forwards", () => {
      query(".tedi-card-stepper__nav-next")?.click();
      fixture.detectChanges();

      expect(host.activeStep()).toBe(3);
    });

    it("should keep a disabled step unreachable from both the arrows and the list", async () => {
      host.activeStep.set(1);
      fixture.detectChanges();

      // "Puudub" sits at index 2 with [disabled]="true".
      query(".tedi-card-stepper__nav-next")?.click();
      fixture.detectChanges();

      expect(host.activeStep()).toBe(3);

      query('[aria-haspopup="dialog"]')!.click();
      fixture.detectChanges();
      await wait(20);
      fixture.detectChanges();

      expect(
        queryAllModal("tedi-vertical-stepper-item")[2].querySelector(
          "button,a",
        ),
      ).toBeNull();
    });

    it("should disable the arrows at the ends", () => {
      host.activeStep.set(0);
      fixture.detectChanges();

      expect(
        (query(".tedi-card-stepper__nav-previous") as HTMLButtonElement)
          .disabled,
      ).toBe(true);

      host.activeStep.set(3);
      fixture.detectChanges();

      expect(
        (query(".tedi-card-stepper__nav-next") as HTMLButtonElement).disabled,
      ).toBe(true);
    });
  });

  describe("step list", () => {
    // The sheet renders in an overlay, so it only exists once asked for.
    async function openList(): Promise<void> {
      query('[aria-haspopup="dialog"]')!.click();
      fixture.detectChanges();
      await wait(20);
      fixture.detectChanges();
    }

    function listItems(): HTMLElement[] {
      return queryAllModal(
        ".tedi-vertical-stepper__list > tedi-vertical-stepper-item",
      );
    }

    it("should not render the list before it is asked for", () => {
      expect(queryModal(".tedi-sheet__panel")).toBeNull();
    });

    it("should list every step once opened", async () => {
      await openList();

      expect(listItems().length).toBe(4);
    });

    it("should mark the active step as current and disabled steps as disabled", async () => {
      await openList();

      expect(listItems()[1].classList).toContain(
        "tedi-vertical-stepper-item--selected",
      );
      expect(listItems()[2].classList).toContain(
        "tedi-vertical-stepper-item--disabled",
      );
    });

    it("should jump to a step and close the list", async () => {
      const openButton = query('[aria-haspopup="dialog"]')!;
      await openList();

      expect(openButton.getAttribute("aria-expanded")).toBe("true");

      listItems()[3].querySelector("button")?.click();
      fixture.detectChanges();
      await wait(SHEET_CLOSE_MS);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(3);
      expect(openButton.getAttribute("aria-expanded")).toBe("false");
      expect(queryModal(".tedi-sheet__panel")).toBeNull();
    });

    it("should make no step navigable when jumping is off", async () => {
      host.allowJump.set(false);
      fixture.detectChanges();
      await openList();

      expect(
        queryAllModal(
          "tedi-vertical-stepper-item .tedi-vertical-stepper-item__link",
        ).length,
      ).toBe(0);
      expect(queryAllModal("button[item-title]").length).toBe(0);
      expect(
        listItems()[1]
          .querySelector("[item-title]")
          ?.getAttribute("aria-current"),
      ).toBe("step");
    });

    it("should describe a step's own title button with its status", async () => {
      host.withSubSteps.set(true);
      host.secondCompleted.set(true);
      fixture.detectChanges();
      await openList();

      const title = queryModal("button[item-title]")!;
      const status = document.getElementById(
        title.getAttribute("aria-describedby")!,
      );

      expect(status?.textContent).toContain("vertical-stepper.completed");
    });

    it("should only offer completed steps when jumping is restricted", async () => {
      host.allowJump.set("completed");
      fixture.detectChanges();
      await openList();

      const links = queryAllModal(
        "tedi-vertical-stepper-item .tedi-vertical-stepper-item__link",
      );

      expect(links.length).toBe(1);
      expect(links[0].textContent).toContain("Isikuandmed");
    });

    it("should show steps allowJump excludes as disabled, but never the active step", async () => {
      host.activeStep.set(0);
      host.allowJump.set("completed-or-next");
      fixture.detectChanges();
      await openList();

      const disabled = listItems().map((item) =>
        item.classList.contains("tedi-vertical-stepper-item--disabled"),
      );

      // Isikuandmed (active), Dokumendid (next), Puudub (disabled), Ülevaade (excluded)
      expect(disabled).toEqual([false, false, true, true]);
    });

    it("should treat the step the next arrow goes to as next, skipping disabled steps", async () => {
      host.allowJump.set("completed-or-next");
      fixture.detectChanges();
      await openList();

      // From Dokumendid, the next arrow skips Puudub (disabled) and lands on Ülevaade.
      const last = listItems()[3];

      expect(last.classList).not.toContain(
        "tedi-vertical-stepper-item--disabled",
      );
      expect(last.querySelector("button")?.textContent).toContain("Ülevaade");
    });

    it("should keep a completed step's status while jumping is off", async () => {
      host.allowJump.set(false);
      fixture.detectChanges();
      await openList();

      const first = listItems()[0];

      expect(first.classList).toContain("tedi-vertical-stepper-item--disabled");
      expect(first.classList).toContain(
        "tedi-vertical-stepper-item--completed",
      );
      expect(listItems()[1].classList).not.toContain(
        "tedi-vertical-stepper-item--disabled",
      );
    });

    it("should offer sub-steps as selection buttons", async () => {
      host.withSubSteps.set(true);
      fixture.detectChanges();
      await openList();

      const subItems = queryAllModal(".tedi-vertical-stepper-item--sub-item");

      expect(subItems.length).toBe(2);
      expect(
        subItems.every((item) => item.querySelector("button") !== null),
      ).toBe(true);
    });

    it("should keep a navigable step with sub-steps selectable alongside its toggle", async () => {
      host.withSubSteps.set(true);
      host.activeStep.set(0);
      fixture.detectChanges();
      await openList();

      const parent = listItems()[1];
      const title =
        parent.querySelector<HTMLButtonElement>("button[item-title]");

      expect(title?.textContent?.trim()).toBe("Dokumendid");
      expect(
        parent.querySelector(".tedi-vertical-stepper-item__toggle"),
      ).toBeTruthy();

      title!.click();
      fixture.detectChanges();
      await wait(SHEET_CLOSE_MS);
      fixture.detectChanges();

      expect(host.activeStep()).toBe(1);
      expect(queryModal(".tedi-sheet__panel")).toBeNull();
    });

    it("should defer current to a sub-step that claims it", async () => {
      host.withSubSteps.set(true);
      fixture.detectChanges();
      await openList();

      expect(listItems()[1].classList).not.toContain(
        "tedi-vertical-stepper-item--selected",
      );
    });

    it("should not show a sub-step as selected once its step is no longer active", async () => {
      host.withSubSteps.set(true);
      host.activeStep.set(0);
      fixture.detectChanges();
      await openList();

      const subItems = queryAllModal(".tedi-vertical-stepper-item--sub-item");

      expect(subItems.length).toBe(2);
      expect(
        subItems.some((item) =>
          item.classList.contains("tedi-vertical-stepper-item--selected"),
        ),
      ).toBe(false);
      expect(listItems()[0].classList).toContain(
        "tedi-vertical-stepper-item--selected",
      );
    });

    it("should size the sheet to the page, not the viewport with its scrollbar", async () => {
      await openList();

      const pane = queryModal(".tedi-sheet__panel")!.closest(
        ".cdk-overlay-pane",
      ) as HTMLElement;

      expect(pane.style.width).toBe("100%");
    });

    it("should treat an explicit undefined opened as the default", () => {
      const step = host.steps()[1];

      host.secondOpened.set(undefined);
      fixture.detectChanges();
      expect(step.opened()).toBeUndefined();

      host.secondOpened.set(false);
      fixture.detectChanges();
      expect(step.opened()).toBe(false);
    });

    it("should disable sub-steps of a step allowJump excludes", async () => {
      host.withSubSteps.set(true);
      host.activeStep.set(0);
      host.allowJump.set("completed");
      fixture.detectChanges();
      await openList();

      const subItems = queryAllModal(".tedi-vertical-stepper-item--sub-item");

      expect(subItems.length).toBe(2);
      expect(
        subItems.every((item) =>
          item.classList.contains("tedi-vertical-stepper-item--disabled"),
        ),
      ).toBe(true);
    });

    it("should keep the active step's sub-steps selectable when jumping is off", async () => {
      host.withSubSteps.set(true);
      host.allowJump.set(false);
      fixture.detectChanges();
      await openList();

      const subItems = queryAllModal(".tedi-vertical-stepper-item--sub-item");

      expect(
        subItems.every((item) => item.querySelector("button") !== null),
      ).toBe(true);
    });

    it("should keep the list button in step with the sheet when clicked while open", async () => {
      const openButton = query('[aria-haspopup="dialog"]')!;
      await openList();

      expect(openButton.getAttribute("aria-controls")).toBe(
        queryModal(".tedi-sheet__panel")!.id,
      );

      openButton.click();
      fixture.detectChanges();
      await wait(SHEET_CLOSE_MS);
      fixture.detectChanges();

      expect(openButton.getAttribute("aria-expanded")).toBe("false");
      expect(queryModal(".tedi-sheet__panel")).toBeNull();

      await openList();

      expect(openButton.getAttribute("aria-expanded")).toBe("true");
      expect(queryModal(".tedi-sheet__panel")).toBeTruthy();
    });

    it("should drop the list button when disabled", () => {
      host.showStepList.set(false);
      fixture.detectChanges();

      expect(query('[aria-haspopup="dialog"]')).toBeNull();
    });
  });
});

@Component({
  standalone: true,
  imports: [CardStepperComponent, CardStepperStepComponent],
  template: `
    <tedi-card-stepper ariaLabel="Sammud">
      <tedi-card-stepper-step title="Isikuandmed" />
      <tedi-card-stepper-step title="Ülevaade" />
    </tedi-card-stepper>
  `,
})
class InsideServiceModalComponent {}

describe("CardStepperComponent inside a service-opened modal", () => {
  let documentRef: Document;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    documentRef = TestBed.inject(DOCUMENT);
    TestBed.inject(ModalService).open(InsideServiceModalComponent, {});
    await new Promise((resolve) => setTimeout(resolve, 50));
  });

  it("should open the step list as its own sheet, not inside the surrounding dialog", async () => {
    expect(documentRef.body.querySelector(".tedi-sheet__panel")).toBeNull();

    (
      documentRef.body.querySelector('[aria-haspopup="dialog"]') as HTMLElement
    ).click();
    await new Promise((resolve) => setTimeout(resolve, 50));

    const list = documentRef.body.querySelector(".tedi-sheet__panel")!;

    expect(list).toBeTruthy();
    expect(list.closest(".tedi-modal")).toBeNull();
    expect(list.querySelectorAll("tedi-vertical-stepper-item").length).toBe(2);
  });
});

@Component({
  standalone: true,
  imports: [CardStepperComponent],
  template: `<tedi-card-stepper ariaLabel="Tühi" />`,
})
class EmptyHostComponent {}

describe("CardStepperComponent without steps", () => {
  let fixture: ComponentFixture<EmptyHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmptyHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(EmptyHostComponent);
  });

  it("should render nothing rather than throw", () => {
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(
      fixture.nativeElement.querySelector(".tedi-card-stepper__main"),
    ).toBeNull();
    expect(
      fixture.nativeElement.querySelector(".tedi-card-stepper__title"),
    ).toBeNull();
  });

  it("should leave the bound index alone when there is nothing to clamp to", () => {
    fixture.detectChanges();
    const stepper = fixture.debugElement.children[0]
      .componentInstance as CardStepperComponent;

    expect(stepper.activeStep()).toBe(0);
  });
});

@Component({
  standalone: true,
  imports: [CardStepperComponent, CardStepperStepComponent],
  template: `
    @if (show()) {
      <tedi-card-stepper ariaLabel="Sammud">
        <tedi-card-stepper-step title="Isikuandmed" />
        <tedi-card-stepper-step title="Dokumendid" />
      </tedi-card-stepper>
    }
  `,
})
class DestroyableHostComponent {
  show = signal(true);
}

describe("CardStepperComponent destroyed with the step list open", () => {
  let fixture: ComponentFixture<DestroyableHostComponent>;
  let documentRef: Document;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestroyableHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();
    documentRef = TestBed.inject(DOCUMENT);
    fixture = TestBed.createComponent(DestroyableHostComponent);
    fixture.detectChanges();

    (
      fixture.nativeElement.querySelector(
        '[aria-haspopup="dialog"]',
      ) as HTMLElement
    ).click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 50));
  });

  async function destroyStepper() {
    fixture.componentInstance.show.set(false);
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  it("should close the sheet instead of stranding it", async () => {
    expect(documentRef.body.querySelector(".tedi-sheet__panel")).toBeTruthy();

    await destroyStepper();

    expect(documentRef.body.querySelector(".tedi-sheet__panel")).toBeNull();
  });

  it("should remove the page-blocking overlay", async () => {
    expect(documentRef.body.querySelector(".tedi-sheet__overlay")).toBeTruthy();

    await destroyStepper();

    expect(documentRef.body.querySelector(".tedi-sheet__overlay")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [
    CardStepperComponent,
    CardStepperStepComponent,
    CardStepperSubStepComponent,
  ],
  template: `
    <tedi-card-stepper
      [(activeStep)]="activeStep"
      [allowJump]="allowJump()"
      ariaLabel="Sammud"
    >
      @if (withFirst()) {
        <tedi-card-stepper-step title="Esimene" />
      }
      <tedi-card-stepper-step title="Teine" />
      <tedi-card-stepper-step title="Kolmas" opened>
        <tedi-card-stepper-sub-step
          title="Alam üks"
          (itemSelect)="picked.set('Alam üks')"
        />
        <tedi-card-stepper-sub-step
          title="Alam kaks"
          [disabled]="subStepsDisabled()"
          (itemSelect)="picked.set('Alam kaks')"
        />
      </tedi-card-stepper-step>
    </tedi-card-stepper>
  `,
})
class StaleSelectionHostComponent {
  activeStep = signal(0);
  withFirst = signal(true);
  picked = signal<string | null>(null);
  subStepsDisabled = signal(false);
  allowJump = signal<CardStepperAllowJump>(true);
}

describe("CardStepperComponent when the steps change while the list is open", () => {
  let fixture: ComponentFixture<StaleSelectionHostComponent>;
  let host: StaleSelectionHostComponent;
  let documentRef: Document;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaleSelectionHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    }).compileComponents();
    documentRef = TestBed.inject(DOCUMENT);
    fixture = TestBed.createComponent(StaleSelectionHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();

    (
      fixture.nativeElement.querySelector(
        '[aria-haspopup="dialog"]',
      ) as HTMLElement
    ).click();
    fixture.detectChanges();
    await wait(20);

    // The sheet lists Esimene / Teine / Kolmas; drop the first one.
    host.withFirst.set(false);
    fixture.detectChanges();
  });

  function listButton(label: string): HTMLElement | undefined {
    return Array.from(
      documentRef.body.querySelectorAll(".tedi-sheet__panel button"),
    ).find((button) => button.textContent?.includes(label)) as
      HTMLElement | undefined;
  }

  async function clickInList(label: string) {
    const control = listButton(label);
    expect(control).toBeTruthy();
    control!.click();
    fixture.detectChanges();
    await wait(SHEET_CLOSE_MS);
  }

  function title() {
    return fixture.nativeElement
      .querySelector(".tedi-card-stepper__title")
      ?.textContent?.trim();
  }

  it("should drop a step that disappeared from the list", () => {
    expect(listButton("Esimene")).toBeUndefined();
  });

  it("should select the step the user clicked, not the one now at that index", async () => {
    await clickInList("Teine");

    expect(title()).toBe("Teine");
  });

  it("should emit for the sub-step the user clicked", async () => {
    await clickInList("Alam kaks");

    expect(host.picked()).toBe("Alam kaks");
  });

  it("should disable a sub-step disabled while the list is open", () => {
    host.subStepsDisabled.set(true);
    fixture.detectChanges();

    expect(listButton("Alam kaks")).toBeUndefined();
    expect(host.picked()).toBeNull();
  });

  it("should disable sub-steps whose step allowJump no longer permits", () => {
    // "Kolmas" is not active and not completed, so `completed` excludes it.
    host.allowJump.set("completed");
    fixture.detectChanges();

    expect(listButton("Alam üks")).toBeUndefined();
  });

  it("should disable a step allowJump no longer permits", () => {
    host.allowJump.set("completed");
    fixture.detectChanges();

    const kolmas = Array.from(
      documentRef.body.querySelectorAll(
        ".tedi-vertical-stepper__list > tedi-vertical-stepper-item",
      ),
    ).find((item) => item.textContent?.includes("Kolmas"))!;

    expect(kolmas.classList).toContain("tedi-vertical-stepper-item--disabled");
  });
});
