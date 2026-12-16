import {
  ElementRef,
  Renderer2,
  afterEveryRender,
  effect,
  inject,
  untracked,
} from "@angular/core";

const splitIds = (value: string | null): string[] =>
  value?.split(/\s+/).filter(Boolean) ?? [];

/**
 * Keeps an id-list attribute such as `aria-describedby` on the host as the
 * consumer's ids, written or bound, followed by the ones `ids` returns.
 * A rewrite by the consumer's binding is merged again after the render.
 */
export function hostIdList(name: string, ids: () => string | null): void {
  const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const renderer = inject(Renderer2);
  let consumerIds: string[] = [];
  /** What we last left on the element; anything else was the consumer. */
  let written: string | null | undefined;

  const sync = (own: string | null) => {
    const current = element.getAttribute(name);
    if (current !== written) consumerIds = splitIds(current);
    const merged =
      [...new Set([...consumerIds, ...splitIds(own)])].join(" ") || null;
    if (merged !== current) {
      if (merged === null) renderer.removeAttribute(element, name);
      else renderer.setAttribute(element, name, merged);
    }
    written = merged;
  };

  effect(() => sync(ids()));
  afterEveryRender(() => sync(untracked(ids)));
}

/**
 * Writes `name` on the host element while `value` returns a string. When it
 * returns null again, the attribute goes back to what it was before, so an
 * attribute the consumer writes or binds on the host is never removed.
 * A `[attr.*]` host binding cannot do this: it runs after the consumer's
 * binding and removes the attribute whenever its own value is null.
 */
export function hostAttribute(name: string, value: () => string | null): void {
  const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const renderer = inject(Renderer2);
  /** The consumer's value while ours is set; undefined while it is not. */
  let previous: string | null | undefined;
  let written: string | null = null;

  effect(() => {
    const next = value();
    const current = element.getAttribute(name);
    // The consumer wrote since our last write: theirs is the one to keep.
    const consumerWrote = previous !== undefined && current !== written;

    if (next !== null) {
      if (previous === undefined || consumerWrote) previous = current;
      renderer.setAttribute(element, name, next);
      written = next;
    } else if (previous !== undefined) {
      if (!consumerWrote) {
        if (previous === null) renderer.removeAttribute(element, name);
        else renderer.setAttribute(element, name, previous);
      }
      previous = undefined;
    }
  });
}
