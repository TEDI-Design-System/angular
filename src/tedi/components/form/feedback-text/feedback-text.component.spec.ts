import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  FeedbackTextComponent,
  FeedbackTextPosition,
  FeedbackTextType,
} from "./feedback-text.component";

describe("FeedbackTextComponent", () => {
  let fixture: ComponentFixture<FeedbackTextComponent>;
  let element: HTMLElement;
  const text = "Some text";

  beforeEach(() => {
    jest.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [FeedbackTextComponent],
    });

    fixture = TestBed.createComponent(FeedbackTextComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput("text", text);
    fixture.detectChanges();
    jest.runOnlyPendingTimers();
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should create component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should set text input", () => {
    expect(fixture.componentInstance.text()).toBe(text);
  });

  it("should apply default classes", () => {
    expect(element.classList).toContain("tedi-feedback-text");
    expect(element.classList).toContain("tedi-feedback-text--hint");
    expect(element.classList).toContain("tedi-feedback-text--left");
  });

  it("should fall back to default classes when type and position are undefined", () => {
    fixture.componentRef.setInput("type", undefined);
    fixture.componentRef.setInput("position", undefined);
    fixture.detectChanges();

    expect(element.className).not.toContain("undefined");
    expect(element.classList).toContain("tedi-feedback-text--hint");
    expect(element.classList).toContain("tedi-feedback-text--left");
    expect(element.getAttribute("role")).toBeNull();
    expect(
      element.querySelector(".tedi-feedback-text__live")?.textContent?.trim(),
    ).toBe("");
  });

  it("should apply type classes correctly", () => {
    const types: FeedbackTextType[] = ["hint", "valid", "error"];

    for (const type of types) {
      fixture.componentRef.setInput("type", type);
      fixture.detectChanges();

      expect(element.classList).toContain(`tedi-feedback-text--${type}`);
    }
  });

  it("should apply position classes correctly", () => {
    const positions: FeedbackTextPosition[] = ["left", "right"];

    for (const pos of positions) {
      fixture.componentRef.setInput("position", pos);
      fixture.detectChanges();

      expect(element.classList).toContain(`tedi-feedback-text--${pos}`);
    }
  });

  it("should never apply the alert role", () => {
    for (const type of ["hint", "valid", "error"] as FeedbackTextType[]) {
      fixture.componentRef.setInput("type", type);
      fixture.detectChanges();
      expect(element.getAttribute("role")).toBeNull();
    }
  });

  describe("live region", () => {
    const liveRegion = () =>
      element.querySelector<HTMLElement>(".tedi-feedback-text__live");

    const setType = (type: FeedbackTextType) => {
      fixture.componentRef.setInput("type", type);
      fixture.detectChanges();
    };

    it("is a polite region on an inner element, not the host", () => {
      expect(element.getAttribute("aria-live")).toBeNull();
      expect(liveRegion()?.getAttribute("aria-live")).toBe("polite");
    });

    it("keeps a hint out of the live region", () => {
      expect(element.textContent?.trim()).toBe(text);
      expect(liveRegion()?.textContent?.trim()).toBe("");

      fixture.componentRef.setInput("text", "Another hint");
      fixture.detectChanges();

      expect(element.textContent?.trim()).toBe("Another hint");
      expect(liveRegion()?.textContent?.trim()).toBe("");
    });

    it.each<FeedbackTextType>(["error", "valid"])(
      "puts the %s text into the existing live region when the type changes",
      (type) => {
        const region = liveRegion();

        fixture.componentRef.setInput("text", "Changed");
        setType(type);

        expect(liveRegion()).toBe(region);
        expect(region?.textContent?.trim()).toBe("Changed");
        expect(element.textContent?.trim()).toBe("Changed");
      },
    );

    it("moves the text out of the live region when the type changes back to hint", () => {
      setType("error");
      setType("hint");

      expect(liveRegion()?.textContent?.trim()).toBe("");
      expect(element.textContent?.trim()).toBe(text);
    });

    it("renders the first error text of a new instance outside the live region, then moves it in after a delay", () => {
      const errorFixture = TestBed.createComponent(FeedbackTextComponent);
      const errorElement: HTMLElement = errorFixture.nativeElement;
      errorFixture.componentRef.setInput("text", "Error");
      errorFixture.componentRef.setInput("type", "error");
      errorFixture.detectChanges();
      const region = errorElement.querySelector(".tedi-feedback-text__live");
      expect(region?.textContent?.trim()).toBe("");
      expect(errorElement.textContent?.trim()).toBe("Error");

      errorFixture.detectChanges();
      expect(region?.textContent?.trim()).toBe("");

      jest.runOnlyPendingTimers();
      errorFixture.detectChanges();
      expect(region?.textContent?.trim()).toBe("Error");
      expect(errorElement.textContent?.trim()).toBe("Error");
    });
  });

  it("should not contain 'undefined' in class list", () => {
    expect(element.classList.toString()).not.toContain("undefined");
  });
});
