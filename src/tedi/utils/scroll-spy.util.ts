import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import {
  afterRenderEffect,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  isSignal,
  NgZone,
  PLATFORM_ID,
  Signal,
  signal,
  untracked,
} from "@angular/core";

type MaybeSignal<T> = T | Signal<T>;

export type ScrollSpyContainer =
  HTMLElement | ElementRef<HTMLElement> | null | undefined;

export interface ScrollSpyOptions {
  /**
   * Ids of the observed sections, in document order. Sections are looked up when this changes, so
   * pass a signal that updates once sections that render later are in the DOM.
   */
  ids: MaybeSignal<string[]>;
  /**
   * Element whose scroll drives the active id; `undefined` follows the window and `null` observes
   * nothing. Pass a signal such as a `viewChild()` to re-observe when the container changes.
   */
  scrollContainer?: MaybeSignal<ScrollSpyContainer>;
  /**
   * Height in px of anything covering the top of the scroll container, such as a sticky header.
   * @default 0
   */
  offset?: MaybeSignal<number>;
}

export interface ScrollSpy {
  /** Id of the section currently being read; the first id until another section is picked. */
  readonly activeId: Signal<string | undefined>;
  /**
   * Makes the section active and scrolls it to the top of the scroll container. The active id is
   * held until the scroll settles, so it doesn't pass through the sections in between. Does nothing
   * while `scrollContainer` is `null`.
   */
  scrollToSection(id: string): void;
}

/** How long scrolling must pause before a `scrollToSection` scroll counts as finished. */
const SCROLL_IDLE_MS = 100;
/** Sub-pixel rounding tolerance (px) when comparing scroll positions. */
const SCROLL_TOLERANCE = 2;

const read = <T>(value: MaybeSignal<T>): T =>
  isSignal(value) ? value() : value;

const toElement = (container: ScrollSpyContainer) =>
  container instanceof ElementRef ? container.nativeElement : container;

// A negative or NaN offset would build an invalid `rootMargin`.
const toOffset = (offset: number | undefined) => Math.max(0, offset || 0);

/**
 * Tracks which page section is in view, e.g. for `activeId` of `tedi-table-of-contents` or any
 * other in-page navigation. The first section in the top part of the scroll container is active; at
 * the end of the scroll area the last one is. Must be called in an injection context; does nothing
 * on the server.
 */
export function scrollSpy(options: ScrollSpyOptions): ScrollSpy {
  const document = inject(DOCUMENT);
  const zone = inject(NgZone);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  const picked = signal<string | undefined>(undefined);
  // Lazy, so `ids` may derive from a required input.
  const activeId = computed(() => {
    const ids = read(options.ids);
    const id = picked();
    return id !== undefined && ids.includes(id) ? id : ids[0];
  });

  let locked = false;
  let unlockTimer: ReturnType<typeof setTimeout> | undefined;
  let heldContainer: HTMLElement | null | undefined;
  let heldTop = 0;
  let pickActiveNow: (() => void) | undefined;

  const reachedHeldTop = (): boolean => {
    const view = document.defaultView;
    const top = heldContainer ? heldContainer.scrollTop : (view?.scrollY ?? 0);
    const max = heldContainer
      ? heldContainer.scrollHeight - heldContainer.clientHeight
      : document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
    const target = Math.min(Math.max(0, heldTop), Math.max(0, max));
    return Math.abs(top - target) <= SCROLL_TOLERANCE;
  };

  const holdUntilScrollSettles = () => {
    locked = true;
    clearTimeout(unlockTimer);
    zone.runOutsideAngular(() => {
      unlockTimer = setTimeout(() => {
        locked = false;
        // An interrupted scroll stopped somewhere else, so the clicked section may not be in view.
        if (!reachedHeldTop()) pickActiveNow?.();
      }, SCROLL_IDLE_MS);
    });
  };

  const isAtBottom = (container: HTMLElement | undefined): boolean => {
    // `> 0`: an area too short to scroll is at its top, not its bottom.
    if (container) {
      return (
        container.scrollTop > 0 &&
        container.scrollTop + container.clientHeight >=
          container.scrollHeight - SCROLL_TOLERANCE
      );
    }
    const view = document.defaultView;
    // `clientHeight` rather than `innerHeight`, which includes a horizontal scrollbar.
    return (
      !!view &&
      view.scrollY > 0 &&
      document.documentElement.clientHeight + view.scrollY >=
        document.documentElement.scrollHeight - SCROLL_TOLERANCE
    );
  };

  // After render, so the sections' `[id]` bindings are already in the DOM.
  afterRenderEffect((onCleanup) => {
    const ids = read(options.ids);
    const container = toElement(read(options.scrollContainer));
    const offset = toOffset(read(options.offset));
    const view = document.defaultView;

    // A hold belongs to the container whose scroll it waits for.
    if (locked && container !== heldContainer) {
      locked = false;
      clearTimeout(unlockTimer);
    }

    if (!isBrowser || !view || container === null) return;
    if (typeof IntersectionObserver === "undefined") return;

    const visibility = new Map<string, boolean>();

    const pickActive = () => {
      if (locked) return;
      if (isAtBottom(container)) {
        picked.set(ids[ids.length - 1]);
        return;
      }
      const visible = ids.find((id) => visibility.get(id));
      if (visible) picked.set(visible);
    };

    pickActiveNow = pickActive;

    const onScroll = () => {
      if (locked) {
        holdUntilScrollSettles();
        return;
      }
      pickActive();
    };

    const scroller: HTMLElement | Window = container ?? view;

    const observer = zone.runOutsideAngular(() => {
      const created = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) =>
            visibility.set(entry.target.id, entry.isIntersecting),
          );
          pickActive();
        },
        { root: container ?? null, rootMargin: `-${offset}px 0px -55% 0px` },
      );
      scroller.addEventListener("scroll", onScroll, { passive: true });
      return created;
    });

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    onCleanup(() => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScroll);
      pickActiveNow = undefined;
    });
  });

  inject(DestroyRef).onDestroy(() => clearTimeout(unlockTimer));

  const scrollToSection = (id: string): void => {
    if (!isBrowser) return;
    const view = document.defaultView;
    const section = document.getElementById(id);
    if (!view || !section) return;

    const container = toElement(untracked(() => read(options.scrollContainer)));

    if (container === null) return;

    const offset = toOffset(untracked(() => read(options.offset)));
    const behavior: ScrollBehavior = view.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "instant"
      : "smooth";
    const sectionTop = section.getBoundingClientRect().top;
    const top = container
      ? container.scrollTop +
        sectionTop -
        container.getBoundingClientRect().top -
        offset
      : view.scrollY + sectionTop - offset;

    picked.set(id);
    heldContainer = container;
    heldTop = top;
    holdUntilScrollSettles();

    (container ?? view).scrollTo({ top, behavior });
  };

  return { activeId, scrollToSection };
}
