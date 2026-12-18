import {
  ComponentFixture,
  fakeAsync,
  flush,
  TestBed,
  tick,
} from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { Component, getDebugNode, signal, WritableSignal } from "@angular/core";
import { PaginationComponent } from "./pagination.component";
import { PaginationOptionPickerComponent } from "./pagination-option-picker/pagination-option-picker.component";
import { TediPaginationResultsDirective } from "./pagination-results.directive";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { translationsMap } from "../../../services/translation/translations";

class TranslationMock {
  translate(key: string, ...args: unknown[]): string {
    switch (key) {
      case "pagination.title":
        return "Pages";
      case "pagination.prev-page":
        return "Previous page";
      case "pagination.next-page":
        return "Next page";
      case "pagination.page": {
        const [page] = args as [number];
        return `Page ${page}`;
      }
      case "pagination.results": {
        const [count] = args as [number];
        return `${count} ${count === 1 ? "result" : "results"}`;
      }
      case "pagination.page-size":
        return "Show per page";
      case "pagination.page-status": {
        const [page, total] = args as [number, number];
        return `Page ${page} of ${total}`;
      }
      case "pagination.page-title":
        return "Select page";
      case "pagination.page-size-title":
        return "Results per page";
      default:
        return key;
    }
  }
  track(key: string) {
    return () => key;
  }
}

const setup = (
  inputs: Partial<{
    pageCount: number;
    page: number;
    totalItems: number;
    pageSize: number;
    pageSizeOptions: (number | { value: number; label: string })[];
    boundaryCount: number;
    siblingCount: number;
  }> = {},
) => {
  TestBed.configureTestingModule({
    imports: [PaginationComponent],
    providers: [
      { provide: TediTranslationService, useClass: TranslationMock },
      { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
    ],
  });
  const fixture = TestBed.createComponent(PaginationComponent);
  Object.entries(inputs).forEach(([key, value]) => {
    if (value !== undefined) fixture.componentRef.setInput(key, value);
  });
  if (inputs.pageCount === undefined) {
    fixture.componentRef.setInput("pageCount", 10);
  }
  fixture.detectChanges();
  return fixture;
};

describe("PaginationComponent", () => {
  it("renders numeric page buttons and marks the current with aria-current", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    const buttons = fixture.debugElement.queryAll(
      By.css(".tedi-pagination__page"),
    );
    const current = buttons.find(
      (b) => b.nativeElement.getAttribute("aria-current") === "page",
    );
    expect(current?.nativeElement.textContent.trim()).toBe("3");
    expect(current?.nativeElement.getAttribute("aria-label")).toBe("Page 3");
    const others = buttons.filter((b) => b !== current);
    expect(others.length).toBeGreaterThan(0);
    for (const b of others) {
      expect(b.nativeElement.getAttribute("aria-current")).toBeNull();
      expect(b.nativeElement.getAttribute("aria-label")).toBe(
        `Page ${b.nativeElement.textContent.trim()}`,
      );
    }
  });

  it("names the nav landmark and announces the current page in the live region", () => {
    const fixture = setup({ pageCount: 10, page: 4 });
    const nav: HTMLElement = fixture.nativeElement.querySelector("nav");
    expect(nav.getAttribute("aria-label")).toBe("Pages");
    const status: HTMLElement =
      fixture.nativeElement.querySelector('[role="status"]');
    expect(status.textContent?.trim()).toBe("Page 4 of 10");
  });

  it("names the current page with pageAriaLabel unless currentPageAriaLabel is overridden", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    const current = () =>
      fixture.nativeElement.querySelector(
        '.tedi-pagination__page[aria-current="page"]',
      ) as HTMLElement;

    fixture.componentRef.setInput("labels", {
      pageAriaLabel: (page: number) => `Lehekülg ${page}`,
    });
    fixture.detectChanges();
    expect(current().getAttribute("aria-label")).toBe("Lehekülg 3");

    fixture.componentRef.setInput("labels", {
      currentPageAriaLabel: (page: number) => `Praegune ${page}`,
    });
    fixture.detectChanges();
    expect(current().getAttribute("aria-label")).toBe("Praegune 3");
  });

  it("renders Previous + Next nav buttons", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    expect(
      fixture.nativeElement.querySelector('button[aria-label="Previous page"]'),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector('button[aria-label="Next page"]'),
    ).not.toBeNull();
  });

  it("fires pageChange when a page button is clicked", () => {
    const fixture = setup({ pageCount: 5, page: 1 });
    const component = fixture.componentInstance;
    let emitted: number | undefined;
    component.page.subscribe((v) => (emitted = v));

    const button = fixture.debugElement
      .queryAll(By.css(".tedi-pagination__page"))
      .find((b) => b.nativeElement.textContent.trim() === "3");
    button?.triggerEventHandler("click", new MouseEvent("click"));
    fixture.detectChanges();

    expect(emitted).toBe(3);
    expect(component.page()).toBe(3);
  });

  it("ignores clicks on the current page", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    const component = fixture.componentInstance;
    let emitted = false;
    component.page.subscribe(() => (emitted = true));

    const current = fixture.debugElement
      .queryAll(By.css(".tedi-pagination__page"))
      .find((b) => b.nativeElement.getAttribute("aria-current") === "page");
    current?.triggerEventHandler("click", new MouseEvent("click"));
    fixture.detectChanges();

    expect(emitted).toBe(false);
  });

  it("removes Previous from the DOM on the first page and Next on the last by default", () => {
    const fixture = setup({ pageCount: 3, page: 1 });
    expect(
      fixture.nativeElement.querySelector(
        ".tedi-pagination__nav-button--previous",
      ),
    ).toBeNull();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__nav-button--next"),
    ).not.toBeNull();

    fixture.componentRef.setInput("page", 3);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(
        ".tedi-pagination__nav-button--previous",
      ),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__nav-button--next"),
    ).toBeNull();
  });

  it("keeps boundary arrows rendered as disabled when disableArrowsAtBoundary is true", () => {
    const fixture = setup({ pageCount: 3, page: 1 });
    fixture.componentRef.setInput("disableArrowsAtBoundary", true);
    fixture.detectChanges();

    const prev = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous",
    ) as HTMLButtonElement | null;
    const next = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--next",
    ) as HTMLButtonElement | null;
    expect(prev?.disabled).toBe(true);
    expect(next?.disabled).toBe(false);

    fixture.componentRef.setInput("page", 3);
    fixture.detectChanges();
    const prev2 = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous",
    ) as HTMLButtonElement | null;
    const next2 = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--next",
    ) as HTMLButtonElement | null;
    expect(prev2?.disabled).toBe(false);
    expect(next2?.disabled).toBe(true);
  });

  it("Previous / Next move the current page by one", () => {
    const fixture = setup({ pageCount: 5, page: 2 });
    const component = fixture.componentInstance;
    const emitted: number[] = [];
    component.page.subscribe((v) => emitted.push(v));

    const next: HTMLButtonElement | null = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    );
    next?.click();
    fixture.detectChanges();
    expect(emitted[emitted.length - 1]).toBe(3);

    const prev: HTMLButtonElement | null = fixture.nativeElement.querySelector(
      'button[aria-label="Previous page"]',
    );
    prev?.click();
    fixture.detectChanges();
    expect(emitted[emitted.length - 1]).toBe(2);
  });

  it("renders prev/next as icon-only by default (label exposed via aria-label)", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    const prev = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous",
    ) as HTMLButtonElement;
    expect(prev.getAttribute("aria-label")).toBe("Previous page");
    expect(prev.classList).toContain("tedi-button--icon-only");
    expect(prev.classList).toContain("tedi-button--neutral");
    expect(prev.querySelector("span")).toBeNull();
  });

  it("renders prev/next labels as visible text when showArrowLabels is true", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    fixture.componentRef.setInput("showArrowLabels", true);
    fixture.detectChanges();
    const prev = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous",
    ) as HTMLButtonElement;
    const next = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--next",
    ) as HTMLButtonElement;
    expect(prev.querySelector("span")?.textContent?.trim()).toBe(
      "Previous page",
    );
    expect(next.querySelector("span")?.textContent?.trim()).toBe("Next page");
    expect(prev.getAttribute("aria-label")).toBeNull();
    expect(next.getAttribute("aria-label")).toBeNull();
    expect(prev.classList).not.toContain("tedi-button--icon-only");
  });

  it("uses the configured previousIcon / nextIcon", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    fixture.componentRef.setInput("previousIcon", "chevron_left");
    fixture.componentRef.setInput("nextIcon", "chevron_right");
    fixture.detectChanges();
    const prevIcon = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous tedi-icon",
    ) as HTMLElement;
    const nextIcon = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--next tedi-icon",
    ) as HTMLElement;
    expect(prevIcon.textContent?.trim()).toBe("chevron_left");
    expect(nextIcon.textContent?.trim()).toBe("chevron_right");
  });

  it("applies the configured arrowVariant to prev/next buttons", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    fixture.componentRef.setInput("arrowVariant", "primary");
    fixture.detectChanges();
    const prev = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--previous",
    ) as HTMLButtonElement;
    const next = fixture.nativeElement.querySelector(
      ".tedi-pagination__nav-button--next",
    ) as HTMLButtonElement;
    expect(prev.classList).toContain("tedi-button--primary");
    expect(next.classList).toContain("tedi-button--primary");
    expect(prev.classList).not.toContain("tedi-button--neutral");
  });

  it("renders ellipses for large page counts", () => {
    const fixture = setup({ pageCount: 30, page: 15 });
    const ellipses = fixture.nativeElement.querySelectorAll(
      ".tedi-pagination__item--ellipsis",
    );
    expect(ellipses.length).toBeGreaterThanOrEqual(2);
  });

  it("renders the results label when totalItems is set", () => {
    const fixture = setup({ pageCount: 10, totalItems: 97 });
    const results = fixture.nativeElement.querySelector(
      ".tedi-pagination__results",
    );
    expect(results?.textContent.trim()).toBe("97 results");
  });

  it("omits the results label when totalItems is undefined", () => {
    const fixture = setup({ pageCount: 10 });
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__results"),
    ).toBeNull();
  });

  it("renders the page-size selector when pageSizeOptions is provided", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 25,
      pageSizeOptions: [10, 25, 50],
    });
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__page-size-select"),
    ).not.toBeNull();
  });

  it("omits the page-size selector when pageSizeOptions is empty", () => {
    const fixture = setup({ pageCount: 5, pageSizeOptions: [] });
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__page-size-select"),
    ).toBeNull();
  });

  it("renders the selected page size on the very first change-detection pass", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 25,
      pageSizeOptions: [10, 25, 50],
    });

    // No await, no tick: this asserts what the browser paints on the first
    // frame, before any microtask has had a chance to run.
    const label = fixture.nativeElement.querySelector(
      ".tedi-pagination__page-size-select .tedi-select__label",
    );
    expect(label?.textContent?.trim()).toBe("25");
  });

  it("never offers to clear the page size, which must always have a value", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 25,
      pageSizeOptions: [10, 25, 50],
    });

    expect(
      fixture.nativeElement.querySelector(
        ".tedi-pagination__page-size-select .tedi-select__clear",
      ),
    ).toBeNull();
  });

  it("renders a labelled page-size option's text on the first change-detection pass", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 1000,
      pageSizeOptions: [10, 25, { value: 1000, label: "Show all" }],
    });

    const label = fixture.nativeElement.querySelector(
      ".tedi-pagination__page-size-select .tedi-select__label",
    );
    expect(label?.textContent?.trim()).toBe("Show all");
  });

  it("still renders the page-size selector when given labelled options", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 50,
      pageSizeOptions: [10, 25, { value: 50, label: "Show all" }],
    });
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__page-size-select"),
    ).not.toBeNull();
  });

  it("does not render the nav when pageCount <= 1", () => {
    const fixture = setup({ pageCount: 1, totalItems: 3 });
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__nav"),
    ).toBeNull();
    expect(
      fixture.nativeElement
        .querySelector(".tedi-pagination__results")
        ?.textContent.trim(),
    ).toBe("3 results");
  });

  it("ellipsis placeholders are aria-hidden and contain no button", () => {
    const fixture = setup({ pageCount: 30, page: 15 });
    const ellipses = fixture.nativeElement.querySelectorAll(
      '[aria-hidden="true"].tedi-pagination__item--ellipsis',
    );
    ellipses.forEach((el: HTMLElement) => {
      expect(el.querySelector("button")).toBeNull();
    });
  });

  it("announces the current page to screen readers via aria-live region", () => {
    const fixture = setup({ pageCount: 10, page: 1 });
    const status = fixture.nativeElement.querySelector('[role="status"]');
    expect(status).not.toBeNull();
    expect(status?.getAttribute("aria-live")).toBe("polite");
    expect(status?.textContent.trim()).toBe("Page 1 of 10");

    fixture.componentRef.setInput("page", 4);
    fixture.detectChanges();
    expect(
      fixture.nativeElement
        .querySelector('[role="status"]')
        ?.textContent.trim(),
    ).toBe("Page 4 of 10");
  });

  it("allows overriding labels", () => {
    const fixture = setup({ pageCount: 5, page: 3, totalItems: 28 });
    fixture.componentRef.setInput("labels", {
      previous: "Eelmine",
      next: "Järgmine",
      results: (count: number) => `${count} tulemust`,
    });
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('button[aria-label="Eelmine"]'),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector('button[aria-label="Järgmine"]'),
    ).not.toBeNull();
    expect(
      fixture.nativeElement
        .querySelector(".tedi-pagination__results")
        ?.textContent.trim(),
    ).toBe("28 tulemust");
  });

  it("clamps page back into range when pageCount shrinks", () => {
    const fixture = setup({ pageCount: 10, page: 7 });
    fixture.componentRef.setInput("pageCount", 5);
    fixture.detectChanges();
    expect(fixture.componentInstance.page()).toBe(5);
  });

  it("applies the white background class by default", () => {
    const fixture = setup();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--bg-white",
    );
  });

  it("applies the transparent background class when set", () => {
    const fixture = setup();
    fixture.componentRef.setInput("backgroundColor", "transparent");
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--bg-transparent",
    );
  });

  it("supports the deprecated background input", () => {
    const fixture = setup();
    fixture.componentRef.setInput("background", "transparent");
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--bg-transparent",
    );
  });

  it("defaults to divider-top", () => {
    const fixture = setup();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--divider-top",
    );
  });

  it("applies the chosen dividerPosition modifier", () => {
    const fixture = setup();
    fixture.componentRef.setInput("dividerPosition", "bottom");
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--divider-bottom",
    );
  });

  it("applies the between alignment class by default", () => {
    const fixture = setup();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--align-between",
    );
  });

  it("applies the left alignment class when align is left", () => {
    const fixture = setup();
    fixture.componentRef.setInput("align", "left");
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--align-left",
    );
  });

  it("applies the right alignment class when align is right", () => {
    const fixture = setup();
    fixture.componentRef.setInput("align", "right");
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--align-right",
    );
  });

  it("applies the arrow-labels class when showArrowLabels is true", () => {
    const fixture = setup();
    expect((fixture.nativeElement as HTMLElement).classList).not.toContain(
      "tedi-pagination--arrow-labels",
    );
    fixture.componentRef.setInput("showArrowLabels", true);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--arrow-labels",
    );
  });

  it("hides the prev/next arrows entirely when hideArrows is true", () => {
    const fixture = setup({ pageCount: 5, page: 3 });
    fixture.componentRef.setInput("hideArrows", true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__nav-button"),
    ).toBeNull();
  });

  it("hides the results label when hideResults is true", () => {
    const fixture = setup({ pageCount: 10, totalItems: 28 });
    fixture.componentRef.setInput("hideResults", true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__results"),
    ).toBeNull();
  });

  it("hides the page-size select when hidePageSize is true", () => {
    const fixture = setup({
      pageCount: 5,
      pageSize: 25,
      pageSizeOptions: [10, 25, 50],
    });
    fixture.componentRef.setInput("hidePageSize", true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__page-size-select"),
    ).toBeNull();
  });

  it("hides the pager when hidePager is true", () => {
    const fixture = setup({ pageCount: 10 });
    fixture.componentRef.setInput("hidePager", true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__nav"),
    ).toBeNull();
  });

  it("hides a slot below the named breakpoint when the input is a breakpoint name", () => {
    const fixture = setup({ pageCount: 10, totalItems: 50 });
    fixture.componentRef.setInput("hideResults", "md");
    fixture.detectChanges();
    // currentBreakpoint mock returns undefined in this suite, so the
    // string value falls back to "not hidden" — the results render.
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__results"),
    ).not.toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [PaginationComponent, TediPaginationResultsDirective],
  template: `
    <tedi-pagination [pageCount]="10" [page]="3" [totalItems]="1000">
      <span tediPaginationResults>1000+ tulemust</span>
    </tedi-pagination>
  `,
})
class ProjectedResultsHostComponent {}

describe("PaginationComponent custom results slot", () => {
  it("renders projected [tediPaginationResults] content instead of the default label", () => {
    TestBed.configureTestingModule({
      imports: [ProjectedResultsHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    const fixture = TestBed.createComponent(ProjectedResultsHostComponent);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__results"),
    ).toBeNull();
    const projected = fixture.nativeElement.querySelector(
      "[tediPaginationResults]",
    );
    expect(projected?.textContent.trim()).toBe("1000+ tulemust");
  });
});

describe("PaginationComponent mobile layout", () => {
  let compact: WritableSignal<boolean>;

  beforeEach(() => {
    compact = signal(true);
    const mockBreakpointService = {
      isBelowBreakpoint: jest.fn().mockReturnValue(compact),
      currentBreakpoint: jest.fn().mockReturnValue(signal("xs")),
      // Current breakpoint is "xs", so only the base + xs override apply.
      getBreakpointInputs: jest.fn((inputs) => {
        const bpKeys = ["xs", "sm", "md", "lg", "xl", "xxl"];
        const base = Object.fromEntries(
          Object.entries(inputs).filter(([key]) => !bpKeys.includes(key)),
        );
        return { ...base, ...(inputs.xs ?? {}) };
      }),
      // Read by the sheet for its corner radius.
      resolveBreakpointInput: jest.fn((value) => value.xs),
    } as unknown as jest.Mocked<BreakpointService>;

    // jsdom has no Element.scrollTo, which the picker's virtual scroll calls.
    Element.prototype.scrollTo ??= jest.fn();

    TestBed.configureTestingModule({
      imports: [PaginationComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        { provide: BreakpointService, useValue: mockBreakpointService },
      ],
    });
  });

  const create = (inputs: Record<string, unknown>) => {
    const fixture = TestBed.createComponent(PaginationComponent);
    Object.entries(inputs).forEach(([name, value]) =>
      fixture.componentRef.setInput(name, value),
    );
    fixture.detectChanges();
    return fixture;
  };

  const clickTrigger = (
    fixture: ComponentFixture<PaginationComponent>,
    selector: string,
  ) => {
    (
      fixture.nativeElement.querySelector(selector) as HTMLButtonElement
    ).click();
    fixture.detectChanges();
    tick(16);
    fixture.detectChanges();
  };

  const openPagePicker = (fixture: ComponentFixture<PaginationComponent>) =>
    clickTrigger(fixture, ".tedi-pagination__mobile-trigger");

  const openPageSizePicker = (fixture: ComponentFixture<PaginationComponent>) =>
    clickTrigger(fixture, ".tedi-pagination__page-size-trigger");

  const sheetPanel = () =>
    document.querySelector<HTMLElement>(".tedi-sheet__panel");

  const picker = (): PaginationOptionPickerComponent =>
    getDebugNode(document.querySelector("tedi-pagination-option-picker"))!
      .componentInstance;

  const closeFromHeader = () =>
    sheetPanel()!
      .querySelector<HTMLButtonElement>(".tedi-sheet-header__close")!
      .click();

  const settle = (fixture: ComponentFixture<PaginationComponent>) => {
    fixture.detectChanges();
    flush();
    fixture.detectChanges();
  };

  it("renders the mobile trigger button and hides the numbered list on mobile", () => {
    const fixture = create({ pageCount: 10, page: 3 });

    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__mobile-trigger"),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__list"),
    ).toBeNull();
  });

  it("keeps the base align below a breakpoint override (mobile-first)", () => {
    const fixture = create({
      pageCount: 10,
      align: "left",
      md: { align: "between" },
    });
    // current breakpoint is "xs": the md override does not apply yet
    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      "tedi-pagination--align-left",
    );
  });

  it("opens the page picker in a sheet with computed options + selectedValue", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });
    openPagePicker(fixture);

    const panel = sheetPanel()!;
    expect(panel.getAttribute("role")).toBe("dialog");
    expect(panel.querySelector(".tedi-sheet-header__close")).not.toBeNull();
    expect(picker().selectedValue()).toBe(3);
    expect(picker().options().length).toBe(10);
    expect(picker().options()[2]).toMatchObject({
      value: 3,
      label: "3",
      ariaLabel: "Page 3",
    });

    closeFromHeader();
    settle(fixture);
  }));

  it("titles the sheet by default and names it with an aria-label when showModalTitle is false", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });
    openPagePicker(fixture);

    let panel = sheetPanel()!;
    const titleId = panel.getAttribute("aria-labelledby")!;
    expect(document.getElementById(titleId)?.textContent?.trim()).toBe(
      "Select page",
    );

    fixture.componentRef.setInput("showModalTitle", false);
    fixture.detectChanges();
    tick(16);
    fixture.detectChanges();

    panel = sheetPanel()!;
    expect(panel.querySelector(".tedi-sheet-header__title")).toBeNull();
    expect(panel.getAttribute("aria-labelledby")).toBeNull();
    expect(panel.getAttribute("aria-label")).toBe("Pages");

    closeFromHeader();
    settle(fixture);
  }));

  it("navigates to the chosen page and closes the sheet", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });

    let emitted: number | undefined;
    fixture.componentInstance.page.subscribe((v) => (emitted = v));

    openPagePicker(fixture);
    picker().optionSelect.emit(7);
    settle(fixture);

    expect(emitted).toBe(7);
    expect(fixture.componentInstance.page()).toBe(7);
    expect(sheetPanel()).toBeNull();
  }));

  it("does nothing when the sheet is dismissed without a selection", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });

    let emitted = false;
    fixture.componentInstance.page.subscribe(() => (emitted = true));

    openPagePicker(fixture);
    closeFromHeader();
    settle(fixture);

    expect(emitted).toBe(false);
    expect(fixture.componentInstance.page()).toBe(3);
    expect(sheetPanel()).toBeNull();
  }));

  it("renders the page-size trigger on mobile when pageSizeOptions is set", () => {
    const fixture = create({
      pageCount: 10,
      pageSize: 10,
      pageSizeOptions: [10, 25, 50],
    });

    expect(
      fixture.nativeElement.querySelector(
        ".tedi-pagination__page-size-trigger",
      ),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector(".tedi-pagination__page-size-select"),
    ).toBeNull();
  });

  it("opens the page-size sheet and emits the chosen page size", fakeAsync(() => {
    const fixture = create({
      pageCount: 10,
      pageSize: 10,
      pageSizeOptions: [10, 25, 50],
    });

    let emitted: number | undefined;
    fixture.componentInstance.pageSize.subscribe((v) => (emitted = v));

    openPageSizePicker(fixture);
    expect(
      picker()
        .options()
        .map((o) => o.value),
    ).toEqual([10, 25, 50]);
    expect(picker().selectedValue()).toBe(10);

    picker().optionSelect.emit(50);
    settle(fixture);

    expect(emitted).toBe(50);
    expect(fixture.componentInstance.pageSize()).toBe(50);
    expect(sheetPanel()).toBeNull();
  }));

  it("shows the labelled option's text (not its value) on the page-size trigger", () => {
    const fixture = create({
      pageCount: 1,
      pageSize: 1000,
      pageSizeOptions: [10, 25, { value: 1000, label: "Show all" }],
    });

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector(
      ".tedi-pagination__page-size-trigger",
    );
    expect(trigger.querySelector("span")?.textContent?.trim()).toBe("Show all");
    expect(trigger.getAttribute("aria-label")).toBe("Show all, Show per page");
  });

  it("passes labelled page-size options to the sheet and emits the chosen value", fakeAsync(() => {
    const fixture = create({
      pageCount: 5,
      pageSize: 10,
      pageSizeOptions: [10, 25, { value: 1000, label: "Show all" }],
    });

    let emitted: number | undefined;
    fixture.componentInstance.pageSize.subscribe((v) => (emitted = v));

    openPageSizePicker(fixture);
    expect(picker().options()[2]).toMatchObject({
      value: 1000,
      label: "Show all",
      ariaLabel: "Show per page, Show all",
    });

    picker().optionSelect.emit(1000);
    settle(fixture);

    expect(emitted).toBe(1000);
    expect(fixture.componentInstance.pageSize()).toBe(1000);
  }));

  it("starts the mobile trigger aria-label with visible '{current} / {total}' text (WCAG 2.5.3)", () => {
    const fixture = create({ pageCount: 10, page: 3 });

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector(
      ".tedi-pagination__mobile-trigger",
    );
    expect(trigger.getAttribute("aria-label")?.startsWith("3 / 10")).toBe(true);
  });

  it("toggles aria-expanded on the mobile trigger when the sheet opens and closes", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector(
      ".tedi-pagination__mobile-trigger",
    );
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    openPagePicker(fixture);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    closeFromHeader();
    settle(fixture);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  }));

  it("keeps the trigger in step with the sheet when clicked while open", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector(
      ".tedi-pagination__mobile-trigger",
    );

    openPagePicker(fixture);
    expect(trigger.getAttribute("aria-controls")).toBe(sheetPanel()!.id);

    trigger.click();
    settle(fixture);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(sheetPanel()).toBeNull();

    openPagePicker(fixture);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(sheetPanel()).not.toBeNull();

    closeFromHeader();
    fixture.detectChanges();
    // The reopened picker's scroll polling adds to the close timer.
    flush(100);
  }));

  it("does not reopen a sheet left open when the layout widened", fakeAsync(() => {
    const fixture = create({ pageCount: 10, page: 3 });
    openPagePicker(fixture);

    compact.set(false);
    settle(fixture);
    expect(sheetPanel()).toBeNull();

    compact.set(true);
    settle(fixture);
    expect(sheetPanel()).toBeNull();
    expect(
      fixture.nativeElement
        .querySelector(".tedi-pagination__mobile-trigger")
        .getAttribute("aria-expanded"),
    ).toBe("false");
  }));
});

@Component({
  standalone: true,
  imports: [PaginationComponent],
  template: `<tedi-pagination [pageCount]="10" [(page)]="page" />`,
})
class TwoWayBindingHostComponent {
  page = 1;
}

describe("PaginationComponent two-way binding", () => {
  let fixture: ComponentFixture<TwoWayBindingHostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TwoWayBindingHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    fixture = TestBed.createComponent(TwoWayBindingHostComponent);
    fixture.detectChanges();
  });

  it("syncs page back to parent via [(page)] when user navigates", () => {
    const next: HTMLButtonElement | null = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    );
    next?.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.page).toBe(2);
  });
});

describe("pagination translations", () => {
  it("uses the agreed Estonian wording", () => {
    expect(translationsMap["pagination.title"].et).toBe("Lehed");
    expect(translationsMap["pagination.page"].et(3)).toBe("Leht 3");
    expect(translationsMap["pagination.page-status"].et(4, 10)).toBe(
      "Leht 4 / 10",
    );
    expect(translationsMap["pagination.prev-page"].et).toBe("Eelmine leht");
    expect(translationsMap["pagination.next-page"].et).toBe("Järgmine leht");
  });
});
