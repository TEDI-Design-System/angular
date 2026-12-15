import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Subject } from "rxjs";
import { ApplicationRef, Component, signal } from "@angular/core";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { By } from "@angular/platform-browser";
import { LiveAnnouncer } from "@angular/cdk/a11y";
import {
  DateTimeFieldComponent,
  DateTimeFieldValue,
  DateTimeRange,
} from "./date-time-field.component";
import type { DateTimeFieldModalData } from "./date-time-field-modal/date-time-field-modal.component";
import { DateRange } from "../../content/calendar/types";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { ModalService } from "../../overlay/modal/modal.service";

class TranslationMock {
  translate(key: string): string {
    return key;
  }
  track(key: string) {
    return () => key;
  }
}

class BreakpointServiceMock {
  private current = signal<string>("lg");

  setBreakpoint(bp: string): void {
    this.current.set(bp);
  }

  currentBreakpoint() {
    return this.current;
  }

  isBelowBreakpoint(bp: string | (() => string)) {
    return () => {
      const target = typeof bp === "function" ? bp() : bp;
      const order = ["xs", "sm", "md", "lg", "xl", "xxl"];
      const ci = order.indexOf(this.current());
      const ti = order.indexOf(target);
      return ci !== -1 && ti !== -1 && ci < ti;
    };
  }

  isAboveBreakpoint(bp: string | (() => string)) {
    return () => {
      const target = typeof bp === "function" ? bp() : bp;
      const order = ["xs", "sm", "md", "lg", "xl", "xxl"];
      const ci = order.indexOf(this.current());
      const ti = order.indexOf(target);
      return ci !== -1 && ti !== -1 && ci >= ti;
    };
  }
}

class ModalServiceStub {
  open = jest.fn();
  closeAll = jest.fn();
}

/** Stands in for a `ModalRef`; `closed` is piped, so it has to be a real Observable. */
function stubModalRef(): {
  closed: Subject<DateTimeFieldValue | undefined>;
  close: jest.Mock;
} {
  const closed = new Subject<DateTimeFieldValue | undefined>();
  return {
    closed,
    close: jest.fn((result?: DateTimeFieldValue) => closed.next(result)),
  };
}

function configureBaseModule(
  breakpoint: BreakpointServiceMock = new BreakpointServiceMock(),
  modalService: ModalServiceStub = new ModalServiceStub(),
): { breakpoint: BreakpointServiceMock; modalService: ModalServiceStub } {
  TestBed.configureTestingModule({
    imports: [DateTimeFieldComponent],
    providers: [
      { provide: TediTranslationService, useClass: TranslationMock },
      { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      { provide: BreakpointService, useValue: breakpoint },
      { provide: ModalService, useValue: modalService },
    ],
  });
  return { breakpoint, modalService };
}

function createField(inputs: Record<string, unknown> = {}): {
  fixture: ComponentFixture<DateTimeFieldComponent>;
  component: DateTimeFieldComponent;
  el: HTMLElement;
  breakpoint: BreakpointServiceMock;
  modalService: ModalServiceStub;
} {
  const { breakpoint, modalService } = configureBaseModule();
  const fixture = TestBed.createComponent(DateTimeFieldComponent);
  fixture.componentRef.setInput("inputId", "test-dtf");
  for (const [k, v] of Object.entries(inputs)) {
    fixture.componentRef.setInput(k, v);
  }
  fixture.detectChanges();
  return {
    fixture,
    component: fixture.componentInstance,
    el: fixture.nativeElement,
    breakpoint,
    modalService,
  };
}

const pad2 = (n: number): string => String(n).padStart(2, "0");

/** Replace the calendar viewChild with a stub returning `value`. */
function stubCalendar(
  component: DateTimeFieldComponent,
  value: Date | DateRange | null,
): void {
  (component as unknown as { calendar: () => unknown }).calendar = () => ({
    value: () => value,
    focusActiveCell: () => {},
  });
}

describe("DateTimeFieldComponent", () => {
  it("creates the component", () => {
    const { component } = createField();
    expect(component).toBeTruthy();
  });

  describe("input + display", () => {
    it("assigns the inputId to the date-input", () => {
      const { el } = createField();
      const input = el.querySelector("input.tedi-date-input__input");
      expect(input?.id).toBe("test-dtf");
    });

    it("derives a date + time placeholder for et", () => {
      const { component } = createField();
      expect(component.effectivePlaceholder()).toMatch(/tt:mm$/);
    });

    it("formats a single date+time value", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 11, 30),
      });
      expect(component.displayValue()).toContain("11:30");
    });

    it("formats a range value with both ends", () => {
      const { component } = createField({
        mode: "range",
        value: {
          from: new Date(2025, 8, 1, 9, 0),
          to: new Date(2025, 8, 3, 17, 0),
        } as DateRange,
      });
      const display = component.displayValue();
      expect(display).toContain("09:00");
      expect(display).toContain("17:00");
      expect(display).toContain("–");
    });
  });

  describe("opening the picker", () => {
    it("opens the popover on icon click", () => {
      const { component, el, fixture } = createField();
      el.querySelector<HTMLButtonElement>(".tedi-date-input__icon")!.click();
      fixture.detectChanges();
      expect(component.overlayOpen()).toBe(true);
    });

    it("emits openChange when the picker opens", () => {
      const { component, fixture } = createField();
      const spy = jest.fn();
      component.openChange.subscribe(spy);
      component.handleIconClick();
      fixture.detectChanges();
      expect(spy).toHaveBeenCalledWith(true);
    });

    it("resets the multi-step to the date step when closed", () => {
      const { component } = createField({ layout: "multi-step" });
      component.handleIconClick();
      component.goToTimeStep();
      expect(component.step()).toBe("time");
      component.closeOverlay();
      expect(component.step()).toBe("date");
    });

    it("keeps the picked date in the calendar after going back from the time step", () => {
      const { component, fixture } = createField({ layout: "multi-step" });
      component.handleIconClick();
      fixture.detectChanges();
      component.calendar()!.value.set(new Date(2025, 8, 14));
      component.handleCalendarSelect();
      component.goToTimeStep();
      fixture.detectChanges();
      component.goToDateStep();
      fixture.detectChanges();
      expect((component.calendar()!.value() as Date).getDate()).toBe(14);
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("selection", () => {
    it("combines the picked date with the existing time", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 14, 45),
      });
      stubCalendar(component, new Date(2025, 8, 10));
      component.handleCalendarSelect();
      const v = component.value() as Date;
      expect(v.getDate()).toBe(10);
      expect(v.getHours()).toBe(14);
      expect(v.getMinutes()).toBe(45);
    });

    it("combines the picked time with the selected date", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 0, 0) });
      component.handleTimeSelect("09:30");
      const v = component.value() as Date;
      expect(v.getHours()).toBe(9);
      expect(v.getMinutes()).toBe(30);
      expect(v.getDate()).toBe(1);
    });

    it("parses a typed date + time string", () => {
      const { component } = createField();
      component.handleInputChange("01.09.2025 11:30");
      const v = component.value() as Date;
      expect(v.getFullYear()).toBe(2025);
      expect(v.getMonth()).toBe(8);
      expect(v.getDate()).toBe(1);
      expect(v.getHours()).toBe(11);
      expect(v.getMinutes()).toBe(30);
    });

    it("ignores a typed date that fails the disable matchers", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        minDate: new Date(2025, 8, 5),
      });
      component.handleInputChange("01.09.2025 11:30");
      expect((component.value() as Date).getDate()).toBe(1);
      expect((component.value() as Date).getHours()).toBe(10);
    });

    it("clears the value", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 10, 0) });
      component.handleClear();
      expect(component.value()).toBeNull();
    });
  });

  describe("range", () => {
    it("walks the multi-step layout from the calendar to both time pickers", () => {
      const { component, fixture } = createField({
        mode: "range",
        layout: "multi-step",
        availableTimes: ["09:00", "10:00"],
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-calendar")).toBeTruthy();
      expect(document.querySelector("tedi-time-picker")).toBeNull();

      component.goToTimeStep();
      fixture.detectChanges();
      expect(document.querySelector("tedi-calendar")).toBeNull();
      expect(document.querySelectorAll(".tedi-time-picker--slots").length).toBe(
        2,
      );

      component.goToDateStep();
      fixture.detectChanges();
      expect(document.querySelector("tedi-calendar")).toBeTruthy();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps the overlay open after a range slot pick in multi-step", () => {
      const { component } = createField({
        mode: "range",
        layout: "multi-step",
        availableTimes: ["09:00", "10:00"],
      });
      component.handleIconClick();
      component.goToTimeStep();
      (
        component as unknown as { slotPick: { set(v: boolean): void } }
      ).slotPick.set(true);
      component.handleRangeSlotSelect("from", "09:00");
      expect(component.overlayOpen()).toBe(true);
    });

    it("places the time pickers beside a single-month calendar", () => {
      const { component, fixture } = createField({
        mode: "range",
        numberOfMonths: 1,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(
        document.querySelector(".tedi-date-time-field__range--single-month"),
      ).toBeTruthy();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("combines the from time into the range", () => {
      const { component } = createField({
        mode: "range",
        value: { from: new Date(2025, 8, 1, 0, 0) } as DateRange,
      });
      component.handleRangeTimeSelect("from", "08:15");
      const v = component["draft"]() as DateRange;
      expect(v.from.getHours()).toBe(8);
      expect(v.from.getMinutes()).toBe(15);
    });

    it("combines the to time into the range", () => {
      const { component } = createField({
        mode: "range",
        value: { from: new Date(2025, 8, 1, 9, 0) } as DateRange,
      });
      component.handleRangeTimeSelect("to", "18:30");
      const v = component.value() as DateRange;
      expect(v.to?.getHours()).toBe(18);
      expect(v.from.getHours()).toBe(9);
    });

    it("keeps the start time and asks for the end time when a range is picked again", () => {
      const { component } = createField({
        mode: "range",
        value: {
          from: new Date(2025, 8, 1, 9, 0),
          to: new Date(2025, 8, 3, 17, 0),
        } as DateRange,
      });
      stubCalendar(component, { from: new Date(2025, 8, 10) } as DateRange);
      component.handleCalendarSelect();
      stubCalendar(component, {
        from: new Date(2025, 8, 10),
        to: new Date(2025, 8, 12),
      } as DateRange);
      component.handleCalendarSelect();
      expect(component.value()).toEqual({
        from: new Date(2025, 8, 10, 9, 0),
        to: null,
      });
      expect(component.rangeValue().to?.getDate()).toBe(12);
      expect(component.toTime()).toBeNull();
    });
  });

  describe("available times", () => {
    it("resolves single-mode slots from availableTimes", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        availableTimes: ["09:30", "10:00"],
      });
      expect(component.singleAvailableTimes()).toEqual(["09:30", "10:00"]);
    });

    it("defaults to the radio grid variant in multi-step", () => {
      const { component } = createField({
        layout: "multi-step",
        availableTimes: ["09:30"],
      });
      expect(component.resolvedGridVariant()).toBe("radio");
    });

    it("leaves the time to be picked when the new day doesn't offer the existing one", () => {
      const onChange = jest.fn();
      const { component } = createField({
        value: new Date(2025, 8, 1, 14, 45),
        availableTimes: ["09:30", "10:00"],
      });
      component.registerOnChange(onChange);
      stubCalendar(component, new Date(2025, 8, 2));
      component.handleCalendarSelect();
      expect((component["draft"]() as Date).getDate()).toBe(2);
      expect(component.singleTime()).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("keeps the existing time when the new day offers it", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        availableTimes: ["09:30", "10:00"],
      });
      stubCalendar(component, new Date(2025, 8, 2));
      component.handleCalendarSelect();
      const v = component.value() as Date;
      expect([v.getDate(), v.getHours()]).toEqual([2, 10]);
    });
  });

  describe("native picker", () => {
    it("bounds the native input by the date constraints and minute step", () => {
      const { el } = createField({
        useNativePicker: true,
        minDate: new Date(2025, 8, 1, 14, 0),
        maxDate: new Date(2025, 8, 30),
        minuteStep: 15,
      });
      const input = el.querySelector<HTMLInputElement>(
        "input.tedi-date-input__input",
      )!;
      expect(input.getAttribute("min")).toBe("2025-09-01T00:00");
      expect(input.getAttribute("max")).toBe("2025-09-30T23:59");
      expect(input.getAttribute("step")).toBe("900");
    });

    it("uses the tighter of minDate and disablePast", () => {
      const { component } = createField({
        useNativePicker: true,
        minDate: new Date(2000, 0, 1),
        disablePast: true,
        disableFuture: true,
      });
      const today = new Date();
      const iso = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;
      expect(component.nativeMin()).toBe(`${iso}T00:00`);
      expect(component.nativeMax()).toBe(`${iso}T23:59`);
    });

    it("leaves the native input unbounded without constraints", () => {
      const { component } = createField({ useNativePicker: true });
      expect(component.nativeMin()).toBeUndefined();
      expect(component.nativeMax()).toBeUndefined();
      expect(component.nativeStep()).toBeUndefined();
    });

    it("sets a native step only for a minuteStep above 1", () => {
      const { component, fixture } = createField();
      expect(component.nativeStep()).toBeUndefined();
      fixture.componentRef.setInput("minuteStep", 5);
      expect(component.nativeStep()).toBe(300);
      fixture.componentRef.setInput("minuteStep", 7);
      expect(component.nativeStep()).toBeUndefined();
    });

    it("passes an explicit minuteStep to the native time inputs only", () => {
      const { component, fixture } = createField({
        mode: "range",
        useNativeTimePicker: true,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const steps = () =>
        Array.from(
          document.querySelectorAll<HTMLInputElement>(
            ".tedi-time-field__input",
          ),
        ).map((i) => i.getAttribute("step"));
      expect(steps()).toEqual([null, null]);
      fixture.componentRef.setInput("minuteStep", 10);
      fixture.detectChanges();
      expect(steps()).toEqual(["600", "600"]);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("renders a datetime-local input and ISO value", () => {
      const { component, el } = createField({
        useNativePicker: true,
        value: new Date(2025, 8, 1, 11, 30),
      });
      expect(component.useNativePickerEffective()).toBe(true);
      const input = el.querySelector<HTMLInputElement>(
        "input.tedi-date-input__input",
      )!;
      expect(input.type).toBe("datetime-local");
      expect(component.nativeIsoValue()).toBe("2025-09-01T11:30");
    });

    it("parses a native datetime-local string", () => {
      const { component } = createField({ useNativePicker: true });
      component.handleInputChange("2025-09-01T11:30");
      const v = component.value() as Date;
      expect(v.getHours()).toBe(11);
      expect(v.getMinutes()).toBe(30);
    });

    it("ignores a native time the day doesn't offer", () => {
      const { component } = createField({
        useNativePicker: true,
        availableTimes: ["09:00"],
      });
      component.handleInputChange("2025-09-01T13:37");
      expect(component.value()).toBeNull();
      component.handleInputChange("2025-09-01T09:00");
      expect((component.value() as Date).getHours()).toBe(9);
    });

    it("never uses the native picker in range mode", () => {
      const { component } = createField({
        useNativePicker: true,
        mode: "range",
      });
      expect(component.useNativePickerEffective()).toBe(false);
    });
  });

  describe("modal", () => {
    it("opens a modal when modal is enabled", () => {
      const { component, modalService } = createField({ modal: true });
      modalService.open.mockReturnValue(stubModalRef());
      component.handleIconClick();
      expect(modalService.open).toHaveBeenCalled();
    });
  });

  describe("placeholder + layout resolution", () => {
    it("uses an explicit placeholder verbatim", () => {
      const { component } = createField({ placeholder: "custom" });
      expect(component.effectivePlaceholder()).toBe("custom");
    });

    it("has no placeholder for the native picker", () => {
      const { component } = createField({ useNativePicker: true });
      expect(component.effectivePlaceholder()).toBe("");
    });

    it("has no placeholder in range mode", () => {
      const { component } = createField({ mode: "range" });
      expect(component.effectivePlaceholder()).toBe("");
    });

    it("uses an hh:mm hint for non-et locales", () => {
      const { component } = createField({ localeCode: "en-GB" });
      expect(component.effectivePlaceholder()).toMatch(/hh:mm$/);
    });

    it("uses the popover when neither modal nor native applies", () => {
      const { component } = createField();
      expect(component.usePopover()).toBe(true);
      expect(component.useModal()).toBe(false);
    });
  });

  describe("time selection details", () => {
    describe("auto-advance to the time step", () => {
      const pick = (
        inputs: Record<string, unknown>,
        value: Date | DateRange | null,
      ) => {
        const { component, fixture } = createField({
          layout: "multi-step",
          ...inputs,
        });
        const announce = jest
          .spyOn(TestBed.inject(LiveAnnouncer), "announce")
          .mockResolvedValue();
        component.handleIconClick();
        fixture.detectChanges();
        stubCalendar(component, value);
        component.handleCalendarSelect();
        fixture.detectChanges();
        return { component, announce };
      };

      it("moves to the time step and announces it once a date is picked", async () => {
        const { component, announce } = pick(
          { autoAdvanceToTime: true, availableTimes: ["09:30", "10:00"] },
          new Date(2025, 8, 2),
        );
        expect(component.step()).toBe("time");
        await TestBed.inject(ApplicationRef).whenStable();
        expect(
          document
            .querySelector(".tedi-time-picker")
            ?.contains(document.activeElement),
        ).toBe(true);
        expect(announce).toHaveBeenCalledWith(
          "date-time-field.select-time",
          "polite",
        );
        component.closeOverlay();
      });

      it("waits for the end date in range mode", () => {
        const { component } = pick({ mode: "range", autoAdvanceToTime: true }, {
          from: new Date(2025, 8, 2),
        } as DateRange);
        expect(component.step()).toBe("date");
        stubCalendar(component, {
          from: new Date(2025, 8, 2),
          to: new Date(2025, 8, 4),
        } as DateRange);
        component.handleCalendarSelect();
        expect(component.step()).toBe("time");
        component.closeOverlay();
      });

      it("stays on the calendar by default", () => {
        const { component, announce } = pick({}, new Date(2025, 8, 2));
        expect(component.step()).toBe("date");
        expect(announce).not.toHaveBeenCalled();
        component.closeOverlay();
      });

      it("announces a custom selectTimeLabel", () => {
        const { component, announce } = pick(
          { autoAdvanceToTime: true, selectTimeLabel: "Edasi" },
          new Date(2025, 8, 2),
        );
        expect(announce).toHaveBeenCalledWith("Edasi", "polite");
        component.closeOverlay();
      });
    });

    describe("multi-step slot pick", () => {
      const setup = () => {
        const { component, fixture } = createField({
          layout: "multi-step",
          availableTimes: ["09:30", "10:00"],
          value: new Date(2025, 8, 1, 0, 0),
        });
        component.handleIconClick();
        fixture.detectChanges();
        component.goToTimeStep();
        fixture.detectChanges();
        const picker = document.querySelector(
          ".tedi-time-picker--slots",
        ) as HTMLElement;
        return { component, picker };
      };
      const press = (target: HTMLElement, key: string) => {
        const event = new KeyboardEvent("keydown", {
          key,
          bubbles: true,
          cancelable: true,
        });
        target.dispatchEvent(event);
        return event;
      };

      it("closes after a click", () => {
        const { component, picker } = setup();
        picker.dispatchEvent(new Event("pointerdown"));
        component.handleTimeSelect("09:30");
        expect(component.overlayOpen()).toBe(false);
      });

      it("stays open while the arrow keys move the selection", () => {
        const { component, picker } = setup();
        const radio = picker.querySelector("input") as HTMLInputElement;
        expect(press(radio, "ArrowDown").defaultPrevented).toBe(false);
        component.handleTimeSelect("10:00");
        expect(component.overlayOpen()).toBe(true);
        expect((component.value() as Date).getHours()).toBe(10);
        component.closeOverlay();
      });

      it.each(["Enter", " "])(
        "confirms the focused slot and closes on %p",
        (key) => {
          const { component, picker } = setup();
          const radio = picker.querySelectorAll("input")[1] as HTMLInputElement;
          expect(press(radio, key).defaultPrevented).toBe(true);
          expect((component.value() as Date).getHours()).toBe(10);
          expect(component.overlayOpen()).toBe(false);
        },
      );
    });

    it("creates a value from today when no date is selected yet", () => {
      const { component } = createField();
      component.handleTimeSelect("08:15");
      const v = component.value() as Date;
      expect(v.getHours()).toBe(8);
      expect(v.getMinutes()).toBe(15);
    });

    it("holds a 'to' time picked before any date, leaving the start time to be picked", () => {
      const { component } = createField({ mode: "range" });
      component.handleRangeTimeSelect("to", "12:00");
      expect(component.value()).toBeNull();
      expect(component.fromTime()).toBeNull();
      expect(component.toTime()).toBe("12:00");
    });
  });

  describe("overlay dismissal", () => {
    it("closes on Escape", () => {
      const { component } = createField();
      component.handleIconClick();
      const event = new KeyboardEvent("keydown", { key: "Escape" });
      jest.spyOn(event, "preventDefault");
      component.handleOverlayKeydown(event);
      expect(component.overlayOpen()).toBe(false);
      expect(event.preventDefault).toHaveBeenCalled();
    });

    it("closes on an outside click but not an inside one", () => {
      const { component, el } = createField();
      component.handleIconClick();
      const inside = new MouseEvent("click");
      Object.defineProperty(inside, "target", {
        value: el.querySelector("input"),
      });
      component.handleOverlayOutsideClick(inside);
      expect(component.overlayOpen()).toBe(true);

      const outside = new MouseEvent("click");
      Object.defineProperty(outside, "target", { value: document.body });
      component.handleOverlayOutsideClick(outside);
      expect(component.overlayOpen()).toBe(false);
    });
  });

  describe("typed + native edge cases", () => {
    it("commits null on empty input", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 10, 0) });
      component.handleInputChange("");
      expect(component.value()).toBeNull();
    });

    it("parses a date-only string and keeps the existing time", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 14, 30),
      });
      component.handleInputChange("05.09.2025");
      const v = component.value() as Date;
      expect(v.getDate()).toBe(5);
      expect(v.getHours()).toBe(14);
      expect(v.getMinutes()).toBe(30);
    });

    it("ignores an unparseable string", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 10, 0) });
      component.handleInputChange("not a date");
      expect((component.value() as Date).getDate()).toBe(1);
    });

    it("ignores an out-of-range typed time", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 10, 0) });
      component.handleInputChange("01.09.2025 25:99");
      expect((component.value() as Date).getHours()).toBe(10);
    });

    it("ignores typed input while read-only", () => {
      const { component } = createField({ readOnly: true });
      component.handleInputChange("01.09.2025 11:30");
      expect(component.value()).toBeNull();
    });

    it("clears the native value on empty input", () => {
      const { component } = createField({
        useNativePicker: true,
        value: new Date(2025, 8, 1, 10, 0),
      });
      component.handleInputChange("");
      expect(component.value()).toBeNull();
    });

    it("ignores an invalid native datetime string", () => {
      const { component } = createField({ useNativePicker: true });
      component.handleInputChange("2025-13-40T99:99");
      expect(component.value()).toBeNull();
    });

    it("does not clear when the field is disabled", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        inputDisabled: true,
      });
      component.handleClear();
      expect(component.value()).not.toBeNull();
    });
  });

  describe("display edge cases", () => {
    it("formats a range with only a from value", () => {
      const { component } = createField({
        mode: "range",
        value: { from: new Date(2025, 8, 1, 9, 0) } as DateRange,
      });
      const display = component.displayValue();
      expect(display).toContain("09:00");
      expect(display).not.toContain("–");
    });

    it("returns an empty display for a null value", () => {
      const { component } = createField();
      expect(component.displayValue()).toBe("");
    });

    it("uses a custom formatDate when provided", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        formatDate: () => "CUSTOM",
      });
      expect(component.displayValue()).toBe("CUSTOM");
    });
  });

  describe("modal lifecycle", () => {
    it("commits the value returned when the modal closes", () => {
      const { component, modalService } = createField({ modal: true });
      const ref = stubModalRef();
      modalService.open.mockReturnValue(ref);
      component.handleIconClick();
      const result = new Date(2025, 8, 1, 12, 0);
      ref.closed.next(result);
      expect(component.value()).toBe(result);
      expect(component.overlayOpen()).toBe(false);
    });

    it("closes the modal when the field is destroyed, and ignores a later result", () => {
      const { component, fixture, modalService } = createField({ modal: true });
      const ref = stubModalRef();
      modalService.open.mockReturnValue(ref);
      component.handleIconClick();
      const onTouched = jest.fn();
      component.registerOnTouched(onTouched);

      fixture.destroy();
      expect(ref.close).toHaveBeenCalled();
      ref.closed.next(new Date(2025, 8, 1, 12, 0));

      expect(component.value()).toBeNull();
      expect(onTouched).not.toHaveBeenCalled();
    });

    it("keeps the value when the modal is dismissed", () => {
      const existing = new Date(2025, 8, 1, 10, 0);
      const { component, modalService } = createField({
        modal: true,
        value: existing,
      });
      const ref = stubModalRef();
      modalService.open.mockReturnValue(ref);
      component.handleIconClick();
      ref.closed.next(undefined);
      expect(component.value()).toBe(existing);
    });
  });

  describe("breakpoint resolution", () => {
    it("resolves the native picker per breakpoint", () => {
      const { component, breakpoint } = createField({ useNativePicker: "md" });
      expect(component.useNativePickerEffective()).toBe(false);
      breakpoint.setBreakpoint("xs");
      expect(component.useNativePickerEffective()).toBe(true);
    });

    it("resolves the modal per breakpoint", () => {
      const { component, breakpoint } = createField({ modal: "md" });
      expect(component.useModal()).toBe(false);
      breakpoint.setBreakpoint("sm");
      expect(component.useModal()).toBe(true);
    });

    it("narrows the range to one month on small screens", () => {
      const { component, breakpoint } = createField({ mode: "range" });
      expect(component.numberOfMonthsResolved()).toBe(2);
      breakpoint.setBreakpoint("xs");
      expect(component.numberOfMonthsResolved()).toBe(1);
    });

    it("resolves the highest matching breakpoint tier", () => {
      const { component, fixture, breakpoint } = createField({ mode: "range" });
      fixture.componentRef.setInput("numberOfMonths", {
        xs: 1,
        sm: 1,
        md: 2,
        lg: 2,
        xl: 3,
        xxl: 4,
      });
      breakpoint.setBreakpoint("xxl");
      fixture.detectChanges();
      expect(component.numberOfMonthsResolved()).toBe(4);
      breakpoint.setBreakpoint("xl");
      expect(component.numberOfMonthsResolved()).toBe(3);
      breakpoint.setBreakpoint("sm");
      expect(component.numberOfMonthsResolved()).toBe(1);
    });

    it("focuses the input when the native picker has no showPicker", () => {
      const { component, el } = createField({ useNativePicker: true });
      const input = el.querySelector<HTMLInputElement>(
        "input.tedi-date-input__input",
      )!;
      const focusSpy = jest.spyOn(input, "focus");
      component.handleIconClick();
      expect(focusSpy).toHaveBeenCalled();
    });
  });

  describe("ControlValueAccessor + FormFieldControl", () => {
    it("writes a value via writeValue", () => {
      const { component } = createField();
      const date = new Date(2025, 8, 1, 10, 0);
      component.writeValue(date);
      expect(component.value()).toBe(date);
    });

    it("calls onChange when a value commits", () => {
      const { component } = createField();
      const onChange = jest.fn();
      component.registerOnChange(onChange);
      component.handleTimeSelect("10:00");
      expect(onChange).toHaveBeenCalled();
    });

    it("reflects the disabled state", () => {
      const { component } = createField();
      component.setDisabledState(true);
      expect(component.disabled()).toBe(true);
    });

    it("the invalid input toggles the invalid signal", () => {
      const { component, fixture } = createField();
      expect(component.invalid()).toBe(false);
      fixture.componentRef.setInput("invalid", true);
      fixture.detectChanges();
      expect(component.invalid()).toBe(true);
    });

    it("paints its own surface when it stands alone", () => {
      const { component, el } = createField();
      expect(component.paintsSurface()).toBe(true);
      expect(el.classList.contains("tedi-field-surface")).toBe(true);
    });

    it("focus moves focus to the text input", () => {
      const { component, el } = createField();
      const input = el.querySelector(
        ".tedi-date-input__input",
      ) as HTMLInputElement;
      const focusSpy = jest.spyOn(input, "focus");

      component.focus();
      expect(focusSpy).toHaveBeenCalled();
    });

    it("focus does nothing when the field is disabled", () => {
      const { component, el } = createField({ inputDisabled: true });
      const input = el.querySelector(
        ".tedi-date-input__input",
      ) as HTMLInputElement;
      const focusSpy = jest.spyOn(input, "focus");

      component.focus();
      expect(focusSpy).not.toHaveBeenCalled();
    });

    it("reset clears the value", () => {
      const { component } = createField({ value: new Date(2025, 8, 1, 10, 0) });
      component.reset();
      expect(component.value()).toBeNull();
    });

    it("reset does nothing when the field is read-only", () => {
      const value = new Date(2025, 8, 1, 10, 0);
      const { component } = createField({ value, readOnly: true });
      component.reset();
      expect(component.value()).toBe(value);
    });

    it("integrates with a reactive FormControl", () => {
      TestBed.resetTestingModule();
      configureBaseModule();

      @Component({
        standalone: true,
        imports: [DateTimeFieldComponent, ReactiveFormsModule],
        template: `<tedi-date-time-field
          inputId="dtf"
          [formControl]="control"
        />`,
      })
      class HostComponent {
        control = new FormControl<DateTimeFieldValue>(null);
      }

      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const field = fixture.debugElement.query(
        By.directive(DateTimeFieldComponent),
      ).componentInstance as DateTimeFieldComponent;

      const date = new Date(2025, 8, 1, 12, 0);
      fixture.componentInstance.control.setValue(date);
      fixture.detectChanges();
      expect(field.value()).toBe(date);

      field.handleTimeSelect("09:00");
      expect((fixture.componentInstance.control.value as Date).getHours()).toBe(
        9,
      );
    });
  });

  describe("native time input on narrow screens", () => {
    it("resolves to a native input below md and the wheel from md up", () => {
      const { component, breakpoint, fixture } = createField();
      expect(component.useNativeTimeInput()).toBe(false);
      breakpoint.setBreakpoint("sm");
      fixture.detectChanges();
      expect(component.useNativeTimeInput()).toBe(true);
    });

    it("resolves the layout per breakpoint", () => {
      const { component, breakpoint } = createField({
        layout: { xs: "multi-step", md: "side-by-side" },
      });
      expect(component.resolvedLayout()).toBe("side-by-side");
      breakpoint.setBreakpoint("sm");
      expect(component.resolvedLayout()).toBe("multi-step");
    });

    it("owns its clear button and honours clearable", () => {
      const { component, fixture } = createField({
        value: new Date(2025, 8, 1, 9, 0),
      });
      expect(component.ownsClearButton).toBe(true);
      expect(component.canClear()).toBe(true);
      fixture.componentRef.setInput("clearable", false);
      expect(component.canClear()).toBe(false);
    });

    it("keeps the wheel below md in multi-step", () => {
      const { component, breakpoint } = createField({ layout: "multi-step" });
      breakpoint.setBreakpoint("xs");
      expect(component.useNativeTimeInput()).toBe(false);
    });

    it("resolves an explicit useNativeTimePicker per breakpoint", () => {
      const { component, breakpoint } = createField({
        useNativeTimePicker: { xs: false, lg: true },
      });
      expect(component.useNativeTimeInput()).toBe(true);
      breakpoint.setBreakpoint("xs");
      expect(component.useNativeTimeInput()).toBe(false);
    });

    it("renders a native time-field in the popover below md", () => {
      const { component, breakpoint, fixture } = createField();
      breakpoint.setBreakpoint("sm");
      fixture.detectChanges();
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-time-field")).toBeTruthy();
      expect(document.querySelector(".tedi-time-picker--scroll")).toBeNull();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("renders the scroll wheel in the popover from md up", () => {
      const { component, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-time-field")).toBeNull();
      expect(document.querySelector("tedi-time-picker")).toBeTruthy();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps the slot grid (not a native input) when availableTimes is set", () => {
      const { component, breakpoint, fixture } = createField({
        availableTimes: ["09:00", "10:00"],
      });
      breakpoint.setBreakpoint("sm");
      fixture.detectChanges();
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-time-field")).toBeNull();
      expect(document.querySelector(".tedi-time-picker--slots")).toBeTruthy();
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("range time headings", () => {
    it("labels the two ends with distinct start/end headings", () => {
      const { component, fixture } = createField({ mode: "range" });
      component.handleIconClick();
      fixture.detectChanges();
      const headings = Array.from(
        document.querySelectorAll(".tedi-date-time-field__split-heading"),
      ).map((h) => h.textContent?.trim());
      expect(headings).toContain("date-time-field.time-heading-from");
      expect(headings).toContain("date-time-field.time-heading-to");
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("uses scroll wheels for both ends from md up", () => {
      const { component, fixture } = createField({ mode: "range" });
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-time-field")).toBeNull();
      expect(
        document.querySelectorAll(".tedi-time-picker--scroll").length,
      ).toBe(2);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("uses native time inputs for both ends when useNativeTimePicker is set", () => {
      const { component, fixture } = createField({
        mode: "range",
        useNativeTimePicker: true,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelectorAll("tedi-time-field").length).toBe(2);
      expect(document.querySelector(".tedi-time-picker--scroll")).toBeNull();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("shows each end's selected date under its heading", () => {
      const { component, fixture } = createField({
        mode: "range",
        value: {
          from: new Date(2025, 8, 1, 9, 0),
          to: new Date(2025, 8, 5, 17, 0),
        },
      });
      component.handleIconClick();
      fixture.detectChanges();
      const dates = Array.from(
        document.querySelectorAll(".tedi-date-time-field__range-date"),
      ).map((d) => d.textContent?.trim());
      expect(dates.length).toBe(2);
      expect(dates.every((d) => !!d)).toBe(true);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("puts native time inputs in two columns with the date as their hint", () => {
      const { component, fixture } = createField({
        mode: "range",
        useNativeTimePicker: true,
        value: {
          from: new Date(2025, 8, 1, 9, 0),
          to: new Date(2025, 8, 5, 17, 0),
        },
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(
        document.querySelector(".tedi-date-time-field__range-times--native"),
      ).not.toBeNull();
      expect(
        document.querySelector(".tedi-date-time-field__range-date"),
      ).toBeNull();
      const input = document.querySelector(
        ".tedi-date-time-field__native-time input",
      ) as HTMLInputElement;
      const hint = document.getElementById(
        input.getAttribute("aria-describedby") ?? "",
      );
      expect(hint?.textContent?.trim()).toBe(component.fromShortDate());
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("range time button group", () => {
    const value = {
      from: new Date(2025, 9, 12, 9, 30),
      to: new Date(2025, 9, 28, 11, 30),
    };
    const slots = ["09:30", "10:00", "11:30", "15:30"];

    const groupButtons = (): HTMLButtonElement[] =>
      Array.from(
        document.querySelectorAll<HTMLButtonElement>(
          ".tedi-date-time-field-range-switch button",
        ),
      );

    it("stacks both ends by default", () => {
      const { component, fixture } = createField({
        mode: "range",
        availableTimes: slots,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector("tedi-time-field")).toBeNull();
      expect(
        document.querySelector("tedi-date-time-field-range-switch"),
      ).toBeNull();
      expect(document.querySelectorAll(".tedi-time-picker--slots").length).toBe(
        2,
      );
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("shows one picker under a summary of both ends", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelectorAll(".tedi-time-picker--slots").length).toBe(
        1,
      );
      const ends = Array.from(
        document.querySelectorAll(".tedi-date-time-field-range-switch__end"),
      ).map((e) => e.textContent?.replace(/\s+/g, " ").trim());
      expect(ends).toEqual(["12.10.25 09:30", "28.10.25 11:30"]);
      expect(
        document.querySelector(".tedi-date-time-field__split-heading"),
      ).toBeNull();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("sets the end picked in the button group", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const [fromButton, toButton] = groupButtons();
      expect(fromButton.getAttribute("aria-selected")).toBe("true");

      toButton.click();
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("to");
      expect(toButton.getAttribute("aria-selected")).toBe("true");

      component.stepTimePicker()?.selectSlot("15:30");
      fixture.detectChanges();
      const range = component.value() as DateRange;
      expect(range.from.getHours()).toBe(9);
      expect(range.to?.getHours()).toBe(15);
      expect(range.to?.getMinutes()).toBe(30);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps an end active when the pressed item is clicked again", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const [fromButton] = groupButtons();
      fromButton.click();
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("from");
      expect(fromButton.getAttribute("aria-selected")).toBe("true");
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("falls back to the stacked layout without availableTimes", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(component.rangeSwitch()).toBe(false);
      expect(groupButtons().length).toBe(0);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("bolds the active end and describes each tab with its date and time", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const ends = document.querySelectorAll(
        ".tedi-date-time-field-range-switch__end",
      );
      expect(
        ends[0].classList.contains(
          "tedi-date-time-field-range-switch__end--active",
        ),
      ).toBe(true);
      expect(
        ends[1].classList.contains(
          "tedi-date-time-field-range-switch__end--active",
        ),
      ).toBe(false);
      const [fromButton] = groupButtons();
      const describedBy = fromButton.getAttribute("aria-describedby");
      expect(document.getElementById(describedBy!)?.textContent?.trim()).toBe(
        "12.10.25 09:30",
      );
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("spans 9 slot columns under two months", () => {
      const { component } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        numberOfMonths: 2,
      });
      expect(component.slotColumnsResolved()).toBe(9);
    });

    it("reopens on the start time", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
      });
      component.handleIconClick();
      fixture.detectChanges();
      groupButtons()[1].click();
      fixture.detectChanges();
      component.closeOverlay();
      fixture.detectChanges();
      component.handleIconClick();
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("from");
      component.closeOverlay();
      fixture.detectChanges();
    });

    const slotPicker = (): HTMLElement =>
      document.querySelector(".tedi-time-picker--slots") as HTMLElement;

    it("links the start/end tabs to the picker panel", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
        inputId: "booking",
      });
      component.handleIconClick();
      fixture.detectChanges();
      const panel = document.querySelector('[role="tabpanel"]') as HTMLElement;
      const [fromTab, toTab] = groupButtons();
      expect(fromTab.getAttribute("role")).toBe("tab");
      expect(fromTab.getAttribute("aria-controls")).toBe(panel.id);
      expect(panel.getAttribute("aria-labelledby")).toBe(fromTab.id);
      expect(panel.contains(slotPicker())).toBe(true);
      expect(slotPicker().hasAttribute("role")).toBe(false);

      fromTab.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
      );
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("to");
      expect(document.activeElement).toBe(toTab);
      expect(panel.getAttribute("aria-labelledby")).toBe(toTab.id);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("shows each end's own day slots", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: (date: Date) =>
          date.getDate() === 12 ? ["09:30", "10:00"] : ["11:30", "12:00"],
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(component.fromAvailableTimes()).toEqual(["09:30", "10:00"]);
      groupButtons()[1].click();
      fixture.detectChanges();
      expect(
        Array.from(slotPicker().querySelectorAll("label")).map((l) =>
          l.textContent?.trim(),
        ),
      ).toEqual(["11:30", "12:00"]);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps focus in the picker when the end day lacks the clicked slot", async () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: (date: Date) =>
          date.getDate() === 12 ? ["09:30", "10:00"] : ["11:30", "12:00"],
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      (slotPicker().querySelector("input") as HTMLInputElement).focus();
      slotPicker().dispatchEvent(new Event("pointerdown"));
      component.handleRangeSlotSelect("from", "09:30");
      fixture.detectChanges();
      await fixture.whenStable();
      expect(component.activeRangeEnd()).toBe("to");
      expect(slotPicker().contains(document.activeElement)).toBe(true);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("doesn't reuse a pointer pick for a later pick without one", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      slotPicker().dispatchEvent(new Event("pointerdown"));
      component.handleRangeSlotSelect("from", "10:00");
      expect(component.activeRangeEnd()).toBe("to");
      component.activeRangeEnd.set("from");
      component.handleRangeSlotSelect("from", "11:30");
      expect(component.activeRangeEnd()).toBe("from");
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("resolves the end slots from the start day until an end date is set", () => {
      const { component } = createField({
        mode: "range",
        availableTimes: (date: Date) => [`${date.getDate()}:00`],
        value: { from: new Date(2025, 9, 12) },
      });
      expect(component.toAvailableTimes()).toEqual(["12:00"]);
    });

    it("returns to the start time when the calendar starts a new range", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      component.handleIconClick();
      fixture.detectChanges();
      groupButtons()[1].click();
      fixture.detectChanges();
      (component as unknown as { calendar: () => unknown }).calendar = () => ({
        value: () => ({ from: new Date(2025, 10, 1) }),
      });
      component.handleCalendarSelect();
      expect(component.activeRangeEnd()).toBe("from");
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("switches to the end time after a start slot is clicked", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      const announce = jest
        .spyOn(TestBed.inject(LiveAnnouncer), "announce")
        .mockResolvedValue();
      component.handleIconClick();
      fixture.detectChanges();
      slotPicker().dispatchEvent(new Event("pointerdown"));
      component.stepTimePicker()?.selectSlot("10:00");
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("to");
      expect(announce).toHaveBeenCalledWith(
        "date-time-field.range-end-active",
        "polite",
      );
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("stays on the start time when a slot is picked with the keyboard", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
      });
      const announce = jest
        .spyOn(TestBed.inject(LiveAnnouncer), "announce")
        .mockResolvedValue();
      component.handleIconClick();
      fixture.detectChanges();
      slotPicker().dispatchEvent(new Event("pointerdown"));
      const arrow = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      slotPicker().dispatchEvent(arrow);
      expect(arrow.defaultPrevented).toBe(false);
      component.stepTimePicker()?.selectSlot("10:00");
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("from");
      expect((component.value() as DateRange).from.getHours()).toBe(10);
      expect(announce).not.toHaveBeenCalled();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("shows an empty state instead of the slots until both dates are picked", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const panel = () =>
        document.querySelector(".tedi-date-time-field-range-panel")!;
      expect(panel().querySelector("tedi-time-picker")).toBeNull();
      expect(panel().querySelector("tedi-empty-state")?.textContent).toContain(
        "date-time-field.pick-dates-first",
      );

      stubCalendar(component, { from: new Date(2025, 8, 1) } as DateRange);
      component.handleCalendarSelect();
      fixture.detectChanges();
      expect(panel().querySelector("tedi-empty-state")).not.toBeNull();

      stubCalendar(component, {
        from: new Date(2025, 8, 1),
        to: new Date(2025, 8, 3),
      } as DateRange);
      component.handleCalendarSelect();
      fixture.detectChanges();
      expect(panel().querySelector("tedi-empty-state")).toBeNull();
      expect(panel().querySelector("tedi-time-picker")).not.toBeNull();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("stays on the start time when the auto switch is off", () => {
      const { component, fixture } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        availableTimes: slots,
        value,
        rangeTimeAutoSwitch: false,
      });
      component.handleIconClick();
      fixture.detectChanges();
      slotPicker().dispatchEvent(new Event("pointerdown"));
      component.stepTimePicker()?.selectSlot("10:00");
      fixture.detectChanges();
      expect(component.activeRangeEnd()).toBe("from");
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("passes the layout to the modal", () => {
      const { component, modalService } = createField({
        mode: "range",
        rangeTimeLayout: "button-group",
        modal: true,
      });
      modalService.open.mockReturnValue(stubModalRef());
      component.handleIconClick();
      const data = modalService.open.mock.calls[0][1].data;
      expect(data.rangeTimeLayout).toBe("button-group");
      expect(data.rangeTimeAutoSwitch).toBe(true);
    });
  });

  describe("time still to be picked", () => {
    it("holds a picked date until its time is picked", () => {
      const onChange = jest.fn();
      const { component } = createField();
      component.registerOnChange(onChange);
      stubCalendar(component, new Date(2025, 8, 2));
      component.handleCalendarSelect();
      expect((component["draft"]() as Date).getDate()).toBe(2);
      expect(component.singleTime()).toBeNull();
      expect(component.value()).toBeNull();
      expect(onChange).not.toHaveBeenCalled();

      component.handleTimeSelect("14:30");
      const v = component.value() as Date;
      expect([v.getDate(), v.getHours(), v.getMinutes()]).toEqual([2, 14, 30]);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("drops the unfinished pick when the picker closes", () => {
      const { component, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      stubCalendar(component, new Date(2025, 8, 2));
      component.handleCalendarSelect();
      component.closeOverlay();
      expect(component["draft"]()).toBeNull();
      expect(component["pendingTimes"]()).toEqual({});
    });

    it("emits the start once it has a time, and the end once it has one", () => {
      const onChange = jest.fn();
      const { component } = createField({ mode: "range" });
      component.registerOnChange(onChange);
      stubCalendar(component, {
        from: new Date(2025, 9, 12),
        to: new Date(2025, 9, 28),
      } as DateRange);
      component.handleCalendarSelect();
      expect(component.fromDateLabel()).toBe("12.10.25 --:--");
      expect(component.toDateLabel()).toBe("28.10.25 --:--");

      component.handleRangeTimeSelect("from", "09:30");
      expect(onChange).toHaveBeenLastCalledWith({
        from: new Date(2025, 9, 12, 9, 30),
        to: null,
      });
      expect(component.fromDateLabel()).toBe("12.10.25 09:30");
      expect(component.toDateLabel()).toBe("28.10.25 --:--");

      component.handleRangeTimeSelect("to", "11:30");
      expect(onChange).toHaveBeenLastCalledWith({
        from: new Date(2025, 9, 12, 9, 30),
        to: new Date(2025, 9, 28, 11, 30),
      });
    });

    it("drops an end date without a time when the picker closes", () => {
      const { component } = createField({ mode: "range" });
      component.handleIconClick();
      stubCalendar(component, {
        from: new Date(2025, 9, 12),
        to: new Date(2025, 9, 28),
      } as DateRange);
      component.handleCalendarSelect();
      component.handleRangeTimeSelect("from", "09:30");
      component.closeOverlay();
      expect(component.rangeValue().to).toBeUndefined();
      expect(component.inputText()).not.toContain("28.10");
    });

    it("accepts a range value without an end", () => {
      const { component } = createField({ mode: "range" });
      component.writeValue({ from: new Date(2025, 9, 12, 9, 30), to: null });
      expect(component.toDateLabel()).toBe("");
      expect(component.toMinTime()).toBe("09:30");
    });

    it("holds a typed date without a time", () => {
      const onChange = jest.fn();
      const { component } = createField();
      component.registerOnChange(onChange);
      component.handleInputChange("01.09.2025");
      expect((component["draft"]() as Date).getDate()).toBe(1);
      expect(component.singleTime()).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("hands the unfinished pick to the modal", () => {
      const { component, modalService } = createField({ modal: true });
      modalService.open.mockReturnValue(stubModalRef());
      component.handleInputChange("01.09.2025");
      component.handleIconClick();
      const data = modalService.open.mock.calls[0][1]
        .data as DateTimeFieldModalData;
      expect((data.value as Date).getDate()).toBe(1);
      expect(data.pendingTimes).toEqual({ single: true });
    });
  });

  describe("range time header layout", () => {
    it("centres the heading until its end has a date", () => {
      const { component, fixture } = createField({
        mode: "range",
        numberOfMonths: 1,
      });
      component.handleIconClick();
      fixture.detectChanges();
      const centred = () =>
        Array.from(
          document.querySelectorAll(".tedi-date-time-field__range-time-header"),
        ).map((h) =>
          h.classList.contains(
            "tedi-date-time-field__range-time-header--centered",
          ),
        );
      expect(centred()).toEqual([true, true]);
      stubCalendar(component, {
        from: new Date(2025, 8, 1),
        to: new Date(2025, 8, 3),
      });
      component.handleCalendarSelect();
      fixture.detectChanges();
      expect(centred()).toEqual([false, false]);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("puts the back button above the range times in the time step", () => {
      const { component, fixture } = createField({
        mode: "range",
        layout: "multi-step",
        value: {
          from: new Date(2025, 9, 12, 9, 30),
          to: new Date(2025, 9, 28, 11, 30),
        },
      });
      component.handleIconClick();
      fixture.detectChanges();
      component.goToTimeStep();
      fixture.detectChanges();
      const step = document.querySelector(".tedi-date-time-field__time-step");
      expect(step?.firstElementChild?.className).toContain(
        "tedi-date-time-field__time-header",
      );
      expect(
        step?.querySelector(
          ".tedi-date-time-field__time-header .tedi-date-time-field__time-back",
        ),
      ).toBeTruthy();
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("typing over a value", () => {
    const inputEl = (el: HTMLElement) =>
      el.querySelector<HTMLInputElement>("input.tedi-date-input__input")!;

    const type = (
      component: DateTimeFieldComponent,
      fixture: ComponentFixture<DateTimeFieldComponent>,
      text: string,
    ) => {
      for (let i = 1; i <= text.length; i++) {
        component.handleInputChange(text.slice(0, i));
        fixture.detectChanges();
      }
    };

    it("keeps the typed text while a date-only prefix commits, then takes the typed time", () => {
      const { component, fixture, el } = createField({
        value: new Date(2025, 0, 1, 10, 0),
      });

      type(component, fixture, "05.09.2025 14:30");

      expect(component.inputText()).toBe("05.09.2025 14:30");
      const v = component.value() as Date;
      expect([v.getMonth(), v.getDate(), v.getHours(), v.getMinutes()]).toEqual(
        [8, 5, 14, 30],
      );

      component.handleInputFocusOut();
      fixture.detectChanges();
      expect(inputEl(el).value).toBe(component.displayValue());
    });

    it("shows the formatted value again once focus leaves", () => {
      const { component, fixture } = createField({
        value: new Date(2025, 0, 1, 10, 0),
      });
      type(component, fixture, "5.9.2025");
      expect(component.inputText()).toBe("5.9.2025");
      component.handleInputFocusOut();
      expect(component.inputText()).toBe(component.displayValue());
    });

    it("drops the typed text when a form reset writes the same value", () => {
      const { component } = createField();
      component.handleInputChange("garbage");
      component.writeValue(null);
      expect(component.inputText()).toBe("");
    });
  });

  describe("typed times and availableTimes", () => {
    const slots = ["09:30", "10:00"];

    it("rejects a typed time that is not a slot", () => {
      const { component } = createField({ availableTimes: slots });
      component.handleInputChange("01.09.2025 9:31");
      expect(component.value()).toBeNull();
    });

    it("accepts a typed slot without its leading zero", () => {
      const { component } = createField({ availableTimes: slots });
      component.handleInputChange("01.09.2025 9:30");
      expect((component.value() as Date).getHours()).toBe(9);
    });

    it("leaves the time to be picked when the new day does not offer the current one", () => {
      const { component } = createField({
        value: new Date(2025, 8, 1, 10, 0),
        availableTimes: (date: Date) =>
          date.getDate() === 1 ? slots : ["12:00"],
      });
      component.handleInputChange("02.09.2025");
      expect((component.value() as Date).getDate()).toBe(1);
      expect((component["draft"]() as Date).getDate()).toBe(2);
      expect(component["pendingTimes"]()).toEqual({ single: true });
    });
  });

  describe("day constraints", () => {
    const nextWeek = () => {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      return d;
    };

    it("does not commit today when a time is picked before a date and today is not allowed", () => {
      const { component } = createField({ minDate: nextWeek() });
      component.handleTimeSelect("11:30");
      expect(component.value()).toBeNull();
      expect(component.singleTime()).toBe("11:30");
    });

    it("keeps holding a disallowed today when the time is picked again", () => {
      const { component } = createField({ minDate: nextWeek() });
      component.handleTimeSelect("11:30");
      component.handleTimeSelect("12:00");
      expect(component.value()).toBeNull();
      expect(component.singleTime()).toBe("12:00");
    });

    it("keeps holding a disallowed today when a range time is picked again", () => {
      const { component } = createField({ mode: "range", minDate: nextWeek() });
      component.handleRangeTimeSelect("from", "11:30");
      component.handleRangeTimeSelect("from", "12:00");
      component.handleRangeTimeSelect("to", "13:00");
      expect(component.value()).toBeNull();
    });

    it("commits the waiting time with the date picked next", () => {
      const { component } = createField({ minDate: nextWeek() });
      component.handleTimeSelect("11:30");
      const day = nextWeek();
      stubCalendar(component, day);
      component.handleCalendarSelect();
      const v = component.value() as Date;
      expect(v.getDate()).toBe(day.getDate());
      expect(v.getHours()).toBe(11);
      expect(v.getMinutes()).toBe(30);
    });

    it("still commits a month-level pick whose 1st is before minDate", () => {
      const { component } = createField({
        selectionLevel: "months",
        minDate: new Date(2026, 5, 15),
      });
      stubCalendar(component, new Date(2026, 5, 1));
      component.handleCalendarSelect();
      component.handleTimeSelect("10:00");
      expect((component.value() as Date).getHours()).toBe(10);
    });

    it("still commits a time change on a prefilled day the calendar disallows", () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      yesterday.setHours(9, 0, 0, 0);
      const { component } = createField({
        value: yesterday,
        disablePast: true,
      });
      component.handleTimeSelect("11:00");
      expect((component.value() as Date).getHours()).toBe(11);
    });

    it("rejects typed dates from unavailableDays", () => {
      const { component } = createField({
        unavailableDays: [new Date(2025, 8, 1)],
      });
      component.handleInputChange("01.09.2025 11:30");
      expect(component.value()).toBeNull();
    });

    it("rejects typed dates outside availableDays", () => {
      const { component } = createField({
        availableDays: [new Date(2025, 8, 2)],
      });
      component.handleInputChange("01.09.2025 11:30");
      expect(component.value()).toBeNull();
      component.handleInputChange("02.09.2025 11:30");
      expect((component.value() as Date).getDate()).toBe(2);
    });
  });

  describe("range end before start", () => {
    it("leaves an end before the start out of the value", () => {
      const { component } = createField({ mode: "range" });
      stubCalendar(component, {
        from: new Date(2025, 8, 1),
        to: new Date(2025, 8, 1),
      } as DateRange);
      component.handleCalendarSelect();
      component.handleRangeTimeSelect("from", "14:00");
      component.handleRangeTimeSelect("to", "10:00");
      expect((component.value() as DateTimeRange).to).toBeNull();

      component.handleRangeTimeSelect("to", "16:00");
      expect((component.value() as DateTimeRange).to!.getHours()).toBe(16);
    });

    it("asks for the end time again when the start moves past it", () => {
      const value = {
        from: new Date(2025, 8, 1, 10, 0),
        to: new Date(2025, 8, 1, 11, 30),
      };
      const { component } = createField({ mode: "range", value });
      component.handleRangeTimeSelect("from", "15:30");
      expect(component.toTime()).toBeNull();
      expect(component.value()).toEqual({
        from: new Date(2025, 8, 1, 15, 30),
        to: null,
      });

      component.handleRangeTimeSelect("to", "16:00");
      expect(component.value()).toEqual({
        from: new Date(2025, 8, 1, 15, 30),
        to: new Date(2025, 8, 1, 16, 0),
      });
    });
  });

  describe("modal data", () => {
    it("passes the layout-resolved grid variant and the custom labels", () => {
      const { component, modalService } = createField({
        modal: true,
        layout: "multi-step",
        backLabel: "Return",
        selectTimeLabel: "Pick a time",
      });
      modalService.open.mockReturnValue(stubModalRef());
      component.handleIconClick();
      const data: DateTimeFieldModalData =
        modalService.open.mock.calls[0][1].data;
      expect(data.gridVariant).toBe("radio");
      expect(data.backLabel).toBe("Return");
      expect(data.selectTimeLabel).toBe("Pick a time");
    });
  });

  describe("accessibility wiring", () => {
    it("forwards describedBy ids to the input", () => {
      const { component, fixture, el } = createField();
      component.setDescribedBy(["hint-1"]);
      fixture.detectChanges();
      const input = el.querySelector("input.tedi-date-input__input");
      expect(input?.getAttribute("aria-describedby")).toBe("hint-1");
    });

    it("names the popover after date and time", () => {
      const { component, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      const dialog = document.querySelector(".tedi-date-time-field__overlay");
      expect(dialog?.getAttribute("aria-label")).toBe(
        "date-time-field.picker-dialog",
      );
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("labels the native time inputs", () => {
      const { component, fixture } = createField({
        mode: "range",
        useNativeTimePicker: true,
      });
      component.handleIconClick();
      fixture.detectChanges();
      for (const kind of ["from", "to"]) {
        const id = `test-dtf-time-${kind}`;
        expect(document.getElementById(id)).not.toBeNull();
        const label = document.querySelector(`label[for="${id}"]`);
        expect(label?.textContent?.trim()).toBe(
          `date-time-field.time-heading-${kind}`,
        );
      }
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps the start/end headings in range even with timeHeading set", () => {
      const { component, fixture } = createField({
        mode: "range",
        timeHeading: "Visit time",
      });
      component.handleIconClick();
      fixture.detectChanges();
      const headings = Array.from(
        document.querySelectorAll(".tedi-date-time-field__split-heading"),
      ).map((h) => h.textContent?.trim());
      expect(headings).not.toContain("Visit time");
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("overlay height", () => {
    it("recomputes the max height when the window resizes while open", () => {
      const { component, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      const original = window.innerHeight;
      Object.defineProperty(window, "innerHeight", {
        value: 2000,
        configurable: true,
      });
      window.dispatchEvent(new Event("resize"));
      expect(component.overlayMaxHeight()).toBeGreaterThan(1900);
      Object.defineProperty(window, "innerHeight", {
        value: original,
        configurable: true,
      });
      component.closeOverlay();
      fixture.detectChanges();
    });
  });

  describe("name and year bounds", () => {
    it("forwards name to the input", () => {
      const { el } = createField({ name: "visit" });
      expect(
        el.querySelector("input.tedi-date-input__input")?.getAttribute("name"),
      ).toBe("visit");
    });

    it("passes the year bounds to the calendar and the modal", () => {
      const { component, fixture, modalService } = createField({
        minYear: 2020,
        maxYear: 2030,
      });
      component.handleIconClick();
      fixture.detectChanges();
      expect(component.calendar()?.minYear()).toBe(2020);
      expect(component.calendar()?.maxYear()).toBe(2030);
      component.closeOverlay();
      fixture.detectChanges();

      fixture.componentRef.setInput("modal", true);
      fixture.detectChanges();
      modalService.open.mockReturnValue(stubModalRef());
      component.handleIconClick();
      const data: DateTimeFieldModalData =
        modalService.open.mock.calls[0][1].data;
      expect([data.minYear, data.maxYear]).toEqual([2020, 2030]);
    });
  });

  describe("end time bound", () => {
    const slots = ["09:00", "10:00", "11:00", "12:00"];
    const endSlots = () =>
      Array.from(
        document
          .querySelectorAll(
            ".tedi-date-time-field__range-times tedi-time-picker",
          )[1]
          .querySelectorAll<HTMLInputElement>('input[type="radio"]'),
      ).map((i) => i.disabled);

    it("disables end times before the start time on the same day", () => {
      const { component, fixture } = createField({
        mode: "range",
        availableTimes: slots,
        value: {
          from: new Date(2025, 8, 1, 10, 0),
          to: new Date(2025, 8, 1, 11, 0),
        },
      });
      expect(component.toMinTime()).toBe("10:00");
      component.handleIconClick();
      fixture.detectChanges();
      expect(endSlots()).toEqual([true, false, false, false]);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("bounds the end by the start day until an end date is picked", () => {
      const { component } = createField({ mode: "range" });
      stubCalendar(component, { from: new Date(2025, 8, 1) } as DateRange);
      component.handleCalendarSelect();
      component.handleRangeTimeSelect("from", "14:30");
      expect(component.toMinTime()).toBe("14:30");
    });

    it("leaves the end free when the ends fall on different days", () => {
      const { component } = createField({
        mode: "range",
        value: {
          from: new Date(2025, 8, 1, 14, 0),
          to: new Date(2025, 8, 2, 10, 0),
        },
      });
      expect(component.toMinTime()).toBeNull();
    });
  });

  describe("review fixes", () => {
    it("puts the committed value back into a native input whose value is rejected", () => {
      const { el } = createField({
        useNativePicker: true,
        availableTimes: ["09:00"],
        value: new Date(2025, 8, 1, 9, 0),
      });
      const input = el.querySelector<HTMLInputElement>(
        "input.tedi-date-input__input",
      )!;
      input.value = "2025-09-01T10:00";
      input.dispatchEvent(new Event("input"));
      expect(input.value).toBe("2025-09-01T10:00");
      input.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      expect(input.value).toBe("2025-09-01T09:00");
    });

    it("makes the text input read-only in range mode", () => {
      const { el, fixture } = createField();
      const input = () =>
        el.querySelector<HTMLInputElement>("input.tedi-date-input__input")!;
      expect(input().readOnly).toBe(false);
      fixture.componentRef.setInput("mode", "range");
      fixture.detectChanges();
      expect(input().readOnly).toBe(true);
    });

    it("offers no times on a day whose availableTimes is empty", () => {
      const { component, fixture } = createField({ availableTimes: [] });
      component.handleInputChange("01.09.2025 11:30");
      expect(component.value()).toBeNull();
      component.handleIconClick();
      fixture.detectChanges();
      expect(document.querySelector(".tedi-time-picker__empty")).not.toBeNull();
      expect(document.querySelector(".tedi-time-picker__columns")).toBeNull();
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("keeps range times off the native inputs when availableTimes is empty", () => {
      const { component, breakpoint } = createField({
        mode: "range",
        availableTimes: [],
      });
      breakpoint.setBreakpoint("xs");
      expect(component.nativeRangeTimes()).toBe(false);
    });

    it("closes the picker and drops the pick when the field is disabled", () => {
      const { component, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      stubCalendar(component, new Date(2025, 8, 1));
      component.handleCalendarSelect();
      fixture.componentRef.setInput("inputDisabled", true);
      fixture.detectChanges();
      expect(component.overlayOpen()).toBe(false);
      expect(component.singleValue()).toBeNull();
      expect(component.value()).toBeNull();
    });

    it("leaves window alone on destroy when the picker never opened", () => {
      const { fixture } = createField();
      const remove = jest.spyOn(window, "removeEventListener");
      fixture.destroy();
      expect(remove).not.toHaveBeenCalledWith("resize", expect.anything());
      remove.mockRestore();
    });
  });

  describe("held and borrowed dates", () => {
    const nextWeek = () => {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      d.setHours(0, 0, 0, 0);
      return d;
    };

    it("starts the range on the day clicked after a start time held on a disallowed today", () => {
      const { component } = createField({ mode: "range", minDate: nextWeek() });
      component.handleRangeTimeSelect("from", "10:00");
      expect(component.calendarValue()).toBeNull();

      const day = nextWeek();
      stubCalendar(component, { from: day } as DateRange);
      component.handleCalendarSelect();
      const v = component.value() as DateRange;
      expect(v.from.getDate()).toBe(day.getDate());
      expect(v.from.getHours()).toBe(10);
      expect(v.to).toBeNull();
    });

    it("keeps an end time picked before the end date for the end date picked next", () => {
      const { component } = createField({ mode: "range" });
      stubCalendar(component, { from: new Date(2026, 11, 20) } as DateRange);
      component.handleCalendarSelect();
      component.handleRangeTimeSelect("from", "10:00");
      component.handleRangeTimeSelect("to", "12:00");
      expect(component.calendarValue()).toEqual({
        from: new Date(2026, 11, 20, 10, 0),
        to: undefined,
      });

      stubCalendar(component, {
        from: new Date(2026, 11, 20),
        to: new Date(2026, 11, 23),
      });
      component.handleCalendarSelect();
      expect(component.value()).toEqual({
        from: new Date(2026, 11, 20, 10, 0),
        to: new Date(2026, 11, 23, 12, 0),
      });
    });

    it("moves an end time picked before any date onto the start day clicked next", () => {
      const { component } = createField({ mode: "range", minDate: nextWeek() });
      component.handleRangeTimeSelect("to", "12:00");
      expect(component.calendarValue()).toBeNull();
      const day = nextWeek();
      stubCalendar(component, { from: day } as DateRange);
      component.handleCalendarSelect();
      expect(component.rangeValue().to?.getDate()).toBe(day.getDate());
      expect(component.toTime()).toBe("12:00");
      expect(component.fromTime()).toBeNull();
      expect(component.value()).toBeNull();
    });
  });

  describe("calendar month while open", () => {
    it("stays on the month the user navigated to after picks", () => {
      const { component, fixture } = createField({
        mode: "range",
        numberOfMonths: 1,
        value: { from: new Date(2026, 11, 20, 10, 0), to: null },
      });
      component.handleIconClick();
      fixture.detectChanges();
      const feb = new Date(2027, 1, 1);
      component.handleCurrentMonthChange(feb);
      stubCalendar(component, {
        from: new Date(2026, 11, 20),
        to: new Date(2027, 1, 10),
      });
      component.handleCalendarSelect();
      component.handleRangeTimeSelect("to", "12:00");
      fixture.detectChanges();
      expect(component.currentMonth()).toEqual(feb);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("opens on the value's month again after navigating away", () => {
      const { component, fixture } = createField({
        value: new Date(2026, 11, 20, 10, 0),
      });
      component.handleIconClick();
      component.handleCurrentMonthChange(new Date(2027, 3, 1));
      component.closeOverlay();
      component.handleIconClick();
      expect(component.currentMonth()).toEqual(new Date(2026, 11, 1));
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("moves to a typed date outside the shown month", () => {
      const { component } = createField();
      component.handleIconClick();
      component.handleInputChange("05.03.2027 10:00");
      expect(component.currentMonth()).toEqual(new Date(2027, 2, 1));
      component.closeOverlay();
    });
  });

  describe("forms and native inputs", () => {
    it("shows the error state for a formControlName with a failing validator", () => {
      @Component({
        standalone: true,
        imports: [DateTimeFieldComponent, ReactiveFormsModule],
        template: `<form [formGroup]="form">
          <tedi-date-time-field inputId="dtf" formControlName="dt" />
        </form>`,
      })
      class HostComponent {
        form = new FormGroup({
          dt: new FormControl<DateTimeFieldValue>(null, Validators.required),
        });
      }

      configureBaseModule();
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const field = fixture.debugElement.query(
        By.directive(DateTimeFieldComponent),
      ).componentInstance as DateTimeFieldComponent;
      fixture.componentInstance.form.markAllAsTouched();
      fixture.detectChanges();
      expect(field.invalid()).toBe(true);
    });

    it("keeps the value when a native date segment is cleared mid-edit", () => {
      const value = new Date(2025, 8, 1, 9, 0);
      const { component, el } = createField({ useNativePicker: true, value });
      const input = el.querySelector<HTMLInputElement>(
        "input.tedi-date-input__input",
      )!;
      Object.defineProperty(input, "validity", {
        value: { badInput: true },
        configurable: true,
      });
      input.value = "";
      input.dispatchEvent(new Event("input"));
      expect(component.value()).toBe(value);
    });

    it("leaves the time to be picked when the native time input is cleared", () => {
      const value = new Date(2025, 8, 1, 9, 0);
      const { component } = createField({ value });
      component.handleNativeTimeChange(null);
      expect(component.singleTime()).toBeNull();
      expect(component.value()).toBe(value);
    });

    it("leaves a range end's time to be picked when its native input is cleared", () => {
      const value = {
        from: new Date(2025, 8, 1, 9, 0),
        to: new Date(2025, 8, 2, 10, 0),
      };
      const { component } = createField({ mode: "range", value });
      component.handleNativeRangeTimeChange("to", null);
      expect(component.toTime()).toBeNull();
      expect(component.value()).toEqual({ from: value.from, to: null });
    });

    it("marks the field touched when focus leaves it", () => {
      const { component } = createField();
      const onTouched = jest.fn();
      component.registerOnTouched(onTouched);
      component.handleInputFocusOut(
        new FocusEvent("focusout", { relatedTarget: null }),
      );
      expect(onTouched).toHaveBeenCalled();
    });

    it("does not mark the field touched when focus moves to its own button", () => {
      const { component, el } = createField();
      const onTouched = jest.fn();
      component.registerOnTouched(onTouched);
      component.handleInputFocusOut(
        new FocusEvent("focusout", {
          relatedTarget: el.querySelector(".tedi-date-input__icon"),
        }),
      );
      expect(onTouched).not.toHaveBeenCalled();
    });
  });

  describe("picker flow", () => {
    it("disables the multi-step select-time button until a date is picked", () => {
      const { component, fixture } = createField({ layout: "multi-step" });
      component.handleIconClick();
      fixture.detectChanges();
      const button = () =>
        document.querySelector<HTMLButtonElement>(
          ".tedi-date-time-field__select-time-wrapper button",
        )!;
      expect(button().disabled).toBe(true);
      stubCalendar(component, new Date(2025, 8, 1));
      component.handleCalendarSelect();
      fixture.detectChanges();
      expect(button().disabled).toBe(false);
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("does not emit when the modal closes with the current value", () => {
      const value = new Date(2025, 8, 1, 10, 0);
      const { component, modalService } = createField({ modal: true, value });
      const onChange = jest.fn();
      component.registerOnChange(onChange);
      const ref = stubModalRef();
      modalService.open.mockReturnValue(ref);
      component.handleIconClick();
      ref.closed.next(new Date(value));
      expect(onChange).not.toHaveBeenCalled();
      component.handleIconClick();
      ref.closed.next(null);
      expect(onChange).toHaveBeenCalledWith(null);
    });

    it("closes the picker when the native time input switches on", () => {
      const { component, breakpoint, fixture } = createField();
      component.handleIconClick();
      fixture.detectChanges();
      breakpoint.setBreakpoint("sm");
      fixture.detectChanges();
      expect(component.overlayOpen()).toBe(false);
    });

    it("switches to the end time when Enter confirms a start slot", () => {
      const { component } = createField({
        mode: "range",
        availableTimes: ["10:00", "11:00"],
        rangeTimeLayout: "button-group",
        value: {
          from: new Date(2025, 8, 1, 10, 0),
          to: new Date(2025, 8, 2, 10, 0),
        },
      });
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      label.append(radio, "11:00");
      const keydown = new KeyboardEvent("keydown", { key: "Enter" });
      Object.defineProperty(keydown, "target", { value: radio });
      component.handleRangeSlotKeydown("from", keydown);
      expect(component.fromTime()).toBe("11:00");
      expect(component.activeRangeEnd()).toBe("to");
    });
  });

  describe("draft lifetime", () => {
    it("defers touched until the open picker closes", () => {
      const { component } = createField();
      const onTouched = jest.fn();
      component.registerOnTouched(onTouched);
      component.handleIconClick();
      component.handleInputFocusOut(
        new FocusEvent("focusout", { relatedTarget: document.body }),
      );
      expect(onTouched).not.toHaveBeenCalled();
      component.closeOverlay();
      expect(onTouched).toHaveBeenCalled();
    });

    it("opens on the month of a typed date still waiting for its time", () => {
      const { component, el } = createField({
        availableTimes: ["09:00"],
        value: new Date(2026, 0, 10, 10, 0),
      });
      component.handleInputChange("15.06.2026");
      component.handleInputFocusOut(
        new FocusEvent("focusout", {
          relatedTarget: el.querySelector(".tedi-date-input__icon"),
        }),
      );
      component.handleCurrentMonthChange(new Date(2026, 0, 1));
      component.handleIconClick();
      expect(component.currentMonth()).toEqual(new Date(2026, 5, 1));
      component.closeOverlay();
    });

    it("drops a typed date waiting for its time once focus leaves the field", () => {
      const { component } = createField();
      component.handleInputChange("15.06.2026");
      component.handleInputFocusOut(
        new FocusEvent("focusout", { relatedTarget: null }),
      );
      expect(component.calendarValue()).toBeNull();
      expect(component.value()).toBeNull();
    });

    it("keeps a range end waiting for its time when the form writes the same value back", () => {
      @Component({
        standalone: true,
        imports: [DateTimeFieldComponent, ReactiveFormsModule],
        template: `<tedi-date-time-field
          inputId="dtf"
          mode="range"
          [formControl]="control"
        />`,
      })
      class HostComponent {
        control = new FormControl<DateTimeFieldValue>(null);
      }

      configureBaseModule();
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const field = fixture.debugElement.query(
        By.directive(DateTimeFieldComponent),
      ).componentInstance as DateTimeFieldComponent;
      stubCalendar(field, { from: new Date(2025, 8, 1) } as DateRange);
      field.handleCalendarSelect();
      field.handleRangeTimeSelect("from", "10:00");
      stubCalendar(field, {
        from: new Date(2025, 8, 1),
        to: new Date(2025, 8, 3),
      });
      field.handleCalendarSelect();
      const { control } = fixture.componentInstance;
      control.setValue({ ...(control.value as DateTimeRange) });
      expect(control.value).toEqual({
        from: new Date(2025, 8, 1, 10, 0),
        to: null,
      });
      expect(field.rangeValue().to?.getDate()).toBe(3);
    });

    it("drops a typed date waiting for its time when the form writes the same value", () => {
      const { component } = createField();
      component.handleInputChange("15.06.2026");
      component.writeValue(null);
      expect(component.calendarValue()).toBeNull();
    });

    it("focuses the Back button when the time step has no slots", async () => {
      const { component, fixture } = createField({
        layout: "multi-step",
        availableTimes: [],
      });
      component.handleIconClick();
      fixture.detectChanges();
      stubCalendar(component, new Date(2025, 8, 2));
      component.handleCalendarSelect();
      component.goToTimeStep();
      fixture.detectChanges();
      await TestBed.inject(ApplicationRef).whenStable();
      expect(document.activeElement).toBe(
        document.querySelector(".tedi-date-time-field__time-back"),
      );
      component.closeOverlay();
      fixture.detectChanges();
    });

    it("commits a modal result whose shape differs from the current value", () => {
      const { component, modalService, fixture } = createField({
        modal: true,
        value: new Date(2025, 8, 1, 10, 0),
      });
      fixture.componentRef.setInput("mode", "range");
      const ref = stubModalRef();
      modalService.open.mockReturnValue(ref);
      component.handleIconClick();
      const range = { from: new Date(2025, 8, 1, 10, 0), to: null };
      ref.closed.next(range);
      expect(component.value()).toEqual(range);
    });
  });
});
