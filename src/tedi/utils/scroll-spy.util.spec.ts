import {
  Component,
  computed,
  ElementRef,
  input,
  PLATFORM_ID,
  signal,
  viewChild,
} from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { scrollSpy, ScrollSpyContainer } from "./scroll-spy.util";

type ObserverCallback = (
  entries: { target: Element; isIntersecting: boolean }[],
) => void;

const observers: MockIntersectionObserver[] = [];

class MockIntersectionObserver {
  readonly observed: Element[] = [];
  readonly disconnect = jest.fn();

  constructor(
    readonly callback: ObserverCallback,
    readonly options: IntersectionObserverInit,
  ) {
    observers.push(this);
  }

  observe(element: Element): void {
    this.observed.push(element);
  }

  fire(states: Record<string, boolean>): void {
    this.callback(
      Object.entries(states).map(([id, isIntersecting]) => ({
        target: document.getElementById(id) as Element,
        isIntersecting,
      })),
    );
  }
}

const IDS = ["one", "two", "three"];

const rect = (top: number): DOMRect => ({ top }) as DOMRect;

const lastObserver = () => observers[observers.length - 1];

const setDocumentScroll = (scrollY: number, scrollHeight: number): void => {
  Object.defineProperty(window, "scrollY", {
    value: scrollY,
    configurable: true,
  });
  // Taller than `clientHeight`, as with a horizontal scrollbar.
  Object.defineProperty(window, "innerHeight", {
    value: 515,
    configurable: true,
  });
  Object.defineProperty(document.documentElement, "clientHeight", {
    value: 500,
    configurable: true,
  });
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: scrollHeight,
    configurable: true,
  });
};

const ids = signal<string[]>(IDS);
const scrollContainer = signal<ScrollSpyContainer>(undefined);
const offset = signal(0);

@Component({
  standalone: true,
  template: `
    <div #area></div>
    @for (id of ids(); track id) {
      <section [id]="id"></section>
    }
  `,
})
class HostComponent {
  readonly ids = ids;
  readonly area = viewChild.required<ElementRef<HTMLElement>>("area");
  readonly spy = scrollSpy({ ids, scrollContainer, offset });
}

@Component({
  standalone: true,
  template: `
    @for (id of sections(); track id) {
      <section [id]="id"></section>
    }
  `,
})
class RequiredInputHostComponent {
  readonly sections = input.required<string[]>();
  readonly spy = scrollSpy({ ids: computed(() => this.sections()) });
}

@Component({
  standalone: true,
  template: `<section id="one"></section>
    <section id="two"></section>`,
})
class PlainValuesHostComponent {
  readonly spy = scrollSpy({ ids: ["one", "two"], offset: 16 });
}

describe("scrollSpy", () => {
  const originalObserver = window.IntersectionObserver;
  const originalScrollTo = window.scrollTo;
  let fixture: ComponentFixture<HostComponent>;

  const render = () => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture.componentInstance.spy;
  };

  beforeEach(() => {
    observers.length = 0;
    ids.set(IDS);
    scrollContainer.set(undefined);
    offset.set(0);
    window.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;
    window.scrollTo = jest.fn();
    setDocumentScroll(0, 5000);
  });

  afterEach(() => {
    window.IntersectionObserver = originalObserver;
    window.scrollTo = originalScrollTo;
    jest.useRealTimers();
  });

  it("starts with the first id active", () => {
    expect(render().activeId()).toBe("one");
  });

  it("observes every rendered section against the window, inset by the offset", () => {
    offset.set(64);
    render();
    expect(lastObserver().observed.map((el) => el.id)).toEqual(IDS);
    expect(lastObserver().options).toEqual({
      root: null,
      rootMargin: "-64px 0px -55% 0px",
    });
  });

  it("accepts plain values instead of signals", () => {
    const plain = TestBed.createComponent(PlainValuesHostComponent);
    plain.detectChanges();
    expect(plain.componentInstance.spy.activeId()).toBe("one");
    expect(lastObserver().observed).toHaveLength(2);
    expect(lastObserver().options.rootMargin).toBe("-16px 0px -55% 0px");
  });

  it("accepts ids derived from a required input", () => {
    const host = TestBed.createComponent(RequiredInputHostComponent);
    host.componentRef.setInput("sections", ["one", "two"]);
    host.detectChanges();
    expect(host.componentInstance.spy.activeId()).toBe("one");
    expect(lastObserver().observed).toHaveLength(2);
  });

  it("makes the first id active once ids that started empty are set", () => {
    ids.set([]);
    const spy = render();
    expect(spy.activeId()).toBeUndefined();

    ids.set(IDS);
    expect(spy.activeId()).toBe("one");
  });

  it("falls back to the first id when the active one is removed", () => {
    const spy = render();
    lastObserver().fire({ three: true });
    expect(spy.activeId()).toBe("three");

    ids.set(["one", "two"]);
    expect(spy.activeId()).toBe("one");
  });

  it("keeps the first section active on a page too short to scroll", () => {
    setDocumentScroll(0, 400);
    const spy = render();
    lastObserver().fire({ one: true, two: true, three: true });
    window.dispatchEvent(new Event("scroll"));
    expect(spy.activeId()).toBe("one");
  });

  it("keeps the first section active in a container too short to scroll", () => {
    const container = document.createElement("div");
    scrollContainer.set(container);
    const spy = render();
    lastObserver().fire({ one: true, two: true });
    expect(spy.activeId()).toBe("one");
  });

  it.each([-8, NaN])("treats an offset of %p as 0", (value) => {
    offset.set(value);
    render();
    expect(lastObserver().options.rootMargin).toBe("-0px 0px -55% 0px");
  });

  it("re-observes when the offset changes", () => {
    render();
    offset.set(48);
    fixture.detectChanges();
    expect(observers[0].disconnect).toHaveBeenCalled();
    expect(lastObserver().options.rootMargin).toBe("-48px 0px -55% 0px");
  });

  it("makes the first visible section active, in document order", () => {
    const spy = render();
    lastObserver().fire({ two: true, three: true });
    expect(spy.activeId()).toBe("two");

    lastObserver().fire({ two: false });
    expect(spy.activeId()).toBe("three");
  });

  it("keeps the active id while no section is visible", () => {
    const spy = render();
    lastObserver().fire({ two: true });
    lastObserver().fire({ two: false });
    expect(spy.activeId()).toBe("two");
  });

  it("makes the last section active at the bottom of the page", () => {
    const spy = render();
    setDocumentScroll(4500, 5000);
    window.dispatchEvent(new Event("scroll"));
    expect(spy.activeId()).toBe("three");
  });

  it("follows a scroll container given as an ElementRef", () => {
    const spy = render();
    const area = fixture.componentInstance.area();
    const el = area.nativeElement;
    Object.defineProperty(el, "clientHeight", { value: 200 });
    Object.defineProperty(el, "scrollHeight", { value: 1000 });
    scrollContainer.set(area);
    fixture.detectChanges();
    expect(lastObserver().options.root).toBe(el);

    el.scrollTop = 800;
    el.dispatchEvent(new Event("scroll"));
    expect(spy.activeId()).toBe("three");
  });

  it("waits while the scroll container is null and re-observes when it changes", () => {
    scrollContainer.set(null);
    render();
    expect(observers).toHaveLength(0);

    scrollContainer.set(document.createElement("div"));
    fixture.detectChanges();
    expect(observers).toHaveLength(1);

    scrollContainer.set(undefined);
    fixture.detectChanges();
    expect(observers[0].disconnect).toHaveBeenCalled();
    expect(lastObserver().options.root).toBeNull();
  });

  it("re-observes when the ids change", () => {
    render();
    ids.set(["one", "two"]);
    fixture.detectChanges();
    expect(observers).toHaveLength(2);
    expect(lastObserver().observed.map((el) => el.id)).toEqual(["one", "two"]);
  });

  it("does nothing without IntersectionObserver", () => {
    window.IntersectionObserver =
      undefined as unknown as typeof IntersectionObserver;
    expect(render().activeId()).toBe("one");
    expect(observers).toHaveLength(0);
  });

  it("does nothing on the server", () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: "server" });
    const spy = render();
    expect(spy.activeId()).toBe("one");
    expect(observers).toHaveLength(0);

    spy.scrollToSection("two");
    expect(spy.activeId()).toBe("one");
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("disconnects and stops listening on destroy", () => {
    const removeListener = jest.spyOn(window, "removeEventListener");
    render();
    const observer = lastObserver();
    fixture.destroy();
    expect(observer.disconnect).toHaveBeenCalled();
    expect(removeListener).toHaveBeenCalledWith("scroll", expect.any(Function));
    removeListener.mockRestore();
  });

  describe("scrollToSection", () => {
    it("makes the section active and smooth-scrolls the window to it, minus the offset", () => {
      setDocumentScroll(100, 5000);
      offset.set(40);
      const spy = render();
      (document.getElementById("three") as HTMLElement).getBoundingClientRect =
        () => rect(900);

      spy.scrollToSection("three");

      expect(spy.activeId()).toBe("three");
      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 960,
        behavior: "smooth",
      });
    });

    it("scrolls the scroll container when one is given", () => {
      const container = document.createElement("div");
      container.scrollTop = 50;
      container.scrollTo = jest.fn();
      container.getBoundingClientRect = () => rect(100);
      scrollContainer.set(container);
      offset.set(32);
      const spy = render();
      (document.getElementById("two") as HTMLElement).getBoundingClientRect =
        () => rect(400);

      spy.scrollToSection("two");

      expect(container.scrollTo).toHaveBeenCalledWith({
        top: 318,
        behavior: "smooth",
      });
      expect(window.scrollTo).not.toHaveBeenCalled();
    });

    it("scrolls a container given as an ElementRef", () => {
      const spy = render();
      const area = fixture.componentInstance.area();
      area.nativeElement.scrollTo = jest.fn();
      scrollContainer.set(area);
      fixture.detectChanges();

      spy.scrollToSection("two");

      expect(area.nativeElement.scrollTo).toHaveBeenCalled();
      expect(window.scrollTo).not.toHaveBeenCalled();
    });

    it("clears the pending hold on destroy", () => {
      jest.useFakeTimers();
      render().scrollToSection("two");
      const pending = jest.getTimerCount();

      fixture.destroy();
      expect(jest.getTimerCount()).toBe(pending - 1);
    });

    it("holds the clicked section until the scroll settles", () => {
      jest.useFakeTimers();
      const spy = render();

      spy.scrollToSection("three");
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("three");

      // Each scroll event while smooth-scrolling extends the hold.
      jest.advanceTimersByTime(80);
      window.dispatchEvent(new Event("scroll"));
      jest.advanceTimersByTime(80);
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("three");

      jest.advanceTimersByTime(100);
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("two");
    });

    it("rechecks the active section when the scroll is interrupted", () => {
      jest.useFakeTimers();
      const spy = render();
      (document.getElementById("three") as HTMLElement).getBoundingClientRect =
        () => rect(900);

      spy.scrollToSection("three");
      setDocumentScroll(300, 5000);
      window.dispatchEvent(new Event("scroll"));
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("three");

      jest.advanceTimersByTime(100);
      expect(spy.activeId()).toBe("two");
    });

    it("keeps the clicked section when the scroll reaches it", () => {
      jest.useFakeTimers();
      const spy = render();
      (document.getElementById("three") as HTMLElement).getBoundingClientRect =
        () => rect(900);

      spy.scrollToSection("three");
      setDocumentScroll(900, 5000);
      window.dispatchEvent(new Event("scroll"));
      lastObserver().fire({ two: true });

      jest.advanceTimersByTime(100);
      expect(spy.activeId()).toBe("three");
    });

    it("keeps the clicked section when the scroll area ends before it", () => {
      jest.useFakeTimers();
      const spy = render();
      (document.getElementById("two") as HTMLElement).getBoundingClientRect =
        () => rect(4800);

      spy.scrollToSection("two");
      setDocumentScroll(4500, 5000);
      window.dispatchEvent(new Event("scroll"));

      jest.advanceTimersByTime(100);
      expect(spy.activeId()).toBe("two");
    });

    it("releases the hold when the scroll container changes", () => {
      const spy = render();
      spy.scrollToSection("three");

      scrollContainer.set(fixture.componentInstance.area());
      fixture.detectChanges();
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("two");
    });

    it("keeps a hold made for a container that is not observed yet", () => {
      const spy = render();
      const area = fixture.componentInstance.area();
      area.nativeElement.scrollTo = jest.fn();
      scrollContainer.set(area);

      spy.scrollToSection("three");
      fixture.detectChanges();
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("three");
    });

    it("keeps the hold when the ids or offset change", () => {
      const spy = render();
      spy.scrollToSection("three");

      offset.set(16);
      ids.set([...IDS]);
      fixture.detectChanges();
      lastObserver().fire({ two: true });
      expect(spy.activeId()).toBe("three");
    });

    it("jumps instantly with prefers-reduced-motion", () => {
      const matchMedia = jest
        .spyOn(window, "matchMedia")
        .mockReturnValue({ matches: true } as MediaQueryList);
      const spy = render();

      spy.scrollToSection("two");

      expect(window.scrollTo).toHaveBeenCalledWith(
        expect.objectContaining({ behavior: "instant" }),
      );
      matchMedia.mockRestore();
    });

    it("does nothing while the scroll container is null", () => {
      scrollContainer.set(null);
      const spy = render();

      spy.scrollToSection("two");

      expect(spy.activeId()).toBe("one");
      expect(window.scrollTo).not.toHaveBeenCalled();
    });

    it("ignores an unknown id", () => {
      const spy = render();
      spy.scrollToSection("missing");
      expect(spy.activeId()).toBe("one");
      expect(window.scrollTo).not.toHaveBeenCalled();
    });
  });
});
