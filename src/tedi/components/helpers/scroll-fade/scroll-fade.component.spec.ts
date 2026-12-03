import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Component } from "@angular/core";
import { ScrollFadeComponent } from "./scroll-fade.component";
import { TediTranslationService } from "../../../services";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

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
  imports: [ScrollFadeComponent],
  template: `
    <tedi-scroll-fade
      [fadeSize]="fadeSize"
      [fadePosition]="fadePosition"
      [scrollBar]="scrollBar"
      [ariaLabel]="ariaLabel"
      (scrolledToTop)="onScrolledToTop()"
      (scrolledToBottom)="onScrolledToBottom()"
    >
      <div [style.height.px]="contentHeight">Content</div>
    </tedi-scroll-fade>
  `,
})
class TestHostComponent {
  fadeSize: 0 | 10 | 20 = 20;
  fadePosition: "top" | "bottom" | "both" = "both";
  scrollBar: "default" | "custom" = "custom";
  ariaLabel: string | undefined = undefined;
  contentHeight = 100;
  onScrolledToTop = jest.fn();
  onScrolledToBottom = jest.fn();
}

describe("ScrollFadeComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let scrollFadeEl: HTMLElement;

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
    scrollFadeEl = fixture.nativeElement.querySelector("tedi-scroll-fade");
  });

  it("should render with default classes", () => {
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade")).toBe(true);
  });

  it("should render children content", () => {
    expect(scrollFadeEl.textContent).toContain("Content");
  });

  it("should have inner wrapper element", () => {
    const inner = scrollFadeEl.querySelector(".tedi-scroll-fade__inner");
    expect(inner).toBeTruthy();
  });

  it("should make the scrollable region keyboard focusable", () => {
    const inner = scrollFadeEl.querySelector<HTMLElement>(
      ".tedi-scroll-fade__inner",
    );
    expect(inner?.getAttribute("tabindex")).toBe("0");
  });

  it("should expose the scrollable region with a role and default label", () => {
    const inner = scrollFadeEl.querySelector<HTMLElement>(
      ".tedi-scroll-fade__inner",
    );
    expect(inner?.getAttribute("role")).toBe("group");
    expect(inner?.getAttribute("aria-label")).toBe("scroll-fade.label");
  });

  it("should use a custom aria-label when provided", () => {
    host.ariaLabel = "Kuupäevad";
    fixture.detectChanges();
    const inner = scrollFadeEl.querySelector<HTMLElement>(
      ".tedi-scroll-fade__inner",
    );
    expect(inner?.getAttribute("aria-label")).toBe("Kuupäevad");
  });

  it("should apply custom scrollbar class by default", () => {
    const inner = scrollFadeEl.querySelector(".tedi-scroll-fade__inner");
    expect(
      inner?.classList.contains("tedi-scroll-fade__inner--custom-scroll"),
    ).toBe(true);
  });

  it("should not apply custom scrollbar class when scrollBar is default", () => {
    host.scrollBar = "default";
    fixture.detectChanges();
    const inner = scrollFadeEl.querySelector(".tedi-scroll-fade__inner");
    expect(
      inner?.classList.contains("tedi-scroll-fade__inner--custom-scroll"),
    ).toBe(false);
  });

  it("should not show fade when content does not overflow", () => {
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
      false,
    );
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20")).toBe(
      false,
    );
  });

  it("should respect fadePosition top — never adds bottom fade class", () => {
    host.fadePosition = "top";
    fixture.detectChanges();
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20")).toBe(
      false,
    );
  });

  it("should respect fadePosition bottom — never adds top fade class", () => {
    host.fadePosition = "bottom";
    fixture.detectChanges();
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
      false,
    );
  });

  it("should use fadeSize 10 in class names", () => {
    host.fadeSize = 10;
    fixture.detectChanges();
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-10")).toBe(
      false,
    );
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-10")).toBe(
      false,
    );
  });

  it("should use fadeSize 0 in class names", () => {
    host.fadeSize = 0;
    fixture.detectChanges();
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-0")).toBe(
      false,
    );
    expect(scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-0")).toBe(
      false,
    );
  });

  it("should emit scrolledToTop and scrolledToBottom once on init when content fits", () => {
    expect(host.onScrolledToTop).toHaveBeenCalledTimes(1);
    expect(host.onScrolledToBottom).toHaveBeenCalledTimes(1);
  });

  describe("with overflowing content", () => {
    let innerEl: HTMLElement;

    beforeEach(() => {
      innerEl = scrollFadeEl.querySelector(".tedi-scroll-fade__inner")!;

      Object.defineProperty(innerEl, "scrollHeight", {
        value: 500,
        configurable: true,
      });
      Object.defineProperty(innerEl, "clientHeight", {
        value: 200,
        configurable: true,
      });
      Object.defineProperty(innerEl, "scrollTop", {
        value: 0,
        writable: true,
        configurable: true,
      });
    });

    it("should show bottom fade when content overflows and scrolled to top", () => {
      innerEl.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();

      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        false,
      );
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(true);
    });

    it("should show both fades when scrolled to middle", () => {
      Object.defineProperty(innerEl, "scrollTop", {
        value: 100,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();

      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        true,
      );
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(true);
    });

    it("should show only top fade when scrolled to bottom", () => {
      Object.defineProperty(innerEl, "scrollTop", {
        value: 300,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();

      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        true,
      );
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(false);
    });

    const scrollTo = (scrollTop: number) => {
      Object.defineProperty(innerEl, "scrollTop", {
        value: scrollTop,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
    };

    it("should emit scrolledToTop when scrolling back to the top", () => {
      scrollTo(100);
      host.onScrolledToTop.mockClear();

      scrollTo(0);
      expect(host.onScrolledToTop).toHaveBeenCalledTimes(1);
    });

    it("should emit scrolledToBottom when scrolling to the bottom", () => {
      scrollTo(0);
      host.onScrolledToBottom.mockClear();

      scrollTo(300);
      expect(host.onScrolledToBottom).toHaveBeenCalledTimes(1);
    });

    it("should emit scrolledToBottom once for repeated scroll events at the bottom", () => {
      scrollTo(0);
      host.onScrolledToBottom.mockClear();

      scrollTo(299.5);
      scrollTo(300);
      scrollTo(300);
      expect(host.onScrolledToBottom).toHaveBeenCalledTimes(1);
    });

    it("should emit scrolledToTop once for repeated scroll events at the top", () => {
      scrollTo(100);
      host.onScrolledToTop.mockClear();

      scrollTo(0.5);
      scrollTo(0);
      scrollTo(0);
      expect(host.onScrolledToTop).toHaveBeenCalledTimes(1);
    });

    it("should emit scrolledToBottom once when overscrolling past the bottom", () => {
      scrollTo(0);
      host.onScrolledToBottom.mockClear();

      scrollTo(300);
      scrollTo(303);
      fixture.detectChanges();
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(false);

      scrollTo(300);
      expect(host.onScrolledToBottom).toHaveBeenCalledTimes(1);
    });

    it("should emit scrolledToTop once when overscrolling past the top", () => {
      scrollTo(100);
      host.onScrolledToTop.mockClear();

      scrollTo(0);
      scrollTo(-3);
      fixture.detectChanges();
      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        false,
      );

      scrollTo(0);
      expect(host.onScrolledToTop).toHaveBeenCalledTimes(1);
    });

    it("should emit again after leaving and returning to an edge", () => {
      scrollTo(0);
      host.onScrolledToBottom.mockClear();

      scrollTo(300);
      scrollTo(100);
      scrollTo(300);
      expect(host.onScrolledToBottom).toHaveBeenCalledTimes(2);
    });

    it("should treat a fractional scrollTop near 0 as the top", () => {
      scrollTo(100);
      host.onScrolledToTop.mockClear();

      scrollTo(0.5);
      fixture.detectChanges();

      expect(host.onScrolledToTop).toHaveBeenCalledTimes(1);
      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        false,
      );
    });

    it("should not emit scrolledToTop when in middle", () => {
      host.onScrolledToTop.mockClear();
      Object.defineProperty(innerEl, "scrollTop", {
        value: 100,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      expect(host.onScrolledToTop).not.toHaveBeenCalled();
    });

    it("should not emit scrolledToBottom when in middle", () => {
      host.onScrolledToBottom.mockClear();
      Object.defineProperty(innerEl, "scrollTop", {
        value: 100,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      expect(host.onScrolledToBottom).not.toHaveBeenCalled();
    });

    it("should only show top fade when fadePosition is top and scrolled to middle", () => {
      host.fadePosition = "top";
      fixture.detectChanges();
      Object.defineProperty(innerEl, "scrollTop", {
        value: 100,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();

      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        true,
      );
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(false);
    });

    it("should only show bottom fade when fadePosition is bottom and scrolled to middle", () => {
      host.fadePosition = "bottom";
      fixture.detectChanges();
      Object.defineProperty(innerEl, "scrollTop", {
        value: 100,
        configurable: true,
      });
      innerEl.dispatchEvent(new Event("scroll"));
      fixture.detectChanges();

      expect(scrollFadeEl.classList.contains("tedi-scroll-fade--top-20")).toBe(
        false,
      );
      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(true);
    });
  });
  describe("content resize observation", () => {
    const originalResizeObserver = global.ResizeObserver;
    let resizeCallback: () => void;
    let observed: Element[];

    beforeEach(() => {
      observed = [];
      global.ResizeObserver = class {
        constructor(callback: () => void) {
          resizeCallback = callback;
        }
        observe(target: Element) {
          observed.push(target);
        }
        disconnect() {}
        unobserve() {}
      } as unknown as typeof ResizeObserver;

      fixture = TestBed.createComponent(TestHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
      scrollFadeEl = fixture.nativeElement.querySelector("tedi-scroll-fade");
    });

    afterEach(() => {
      global.ResizeObserver = originalResizeObserver;
    });

    it("should observe both the scroller and the content wrapper", () => {
      const innerEl = scrollFadeEl.querySelector(".tedi-scroll-fade__inner");
      const contentEl = scrollFadeEl.querySelector(
        ".tedi-scroll-fade__content",
      );

      expect(contentEl).not.toBeNull();
      expect(observed).toEqual([innerEl, contentEl]);
    });

    it("should not emit again on resize while content still fits", () => {
      host.onScrolledToTop.mockClear();
      host.onScrolledToBottom.mockClear();

      resizeCallback();
      resizeCallback();

      expect(host.onScrolledToTop).not.toHaveBeenCalled();
      expect(host.onScrolledToBottom).not.toHaveBeenCalled();
    });

    it("should show the bottom fade when content grows while scrolled to the bottom", () => {
      const innerEl = scrollFadeEl.querySelector(
        ".tedi-scroll-fade__inner",
      ) as HTMLElement;
      Object.defineProperty(innerEl, "clientHeight", {
        value: 200,
        configurable: true,
      });
      Object.defineProperty(innerEl, "scrollTop", {
        value: 300,
        configurable: true,
      });
      Object.defineProperty(innerEl, "scrollHeight", {
        value: 500,
        configurable: true,
      });
      resizeCallback();
      fixture.detectChanges();

      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(false);

      Object.defineProperty(innerEl, "scrollHeight", {
        value: 700,
        configurable: true,
      });
      resizeCallback();
      fixture.detectChanges();

      expect(
        scrollFadeEl.classList.contains("tedi-scroll-fade--bottom-20"),
      ).toBe(true);
    });
  });
});
