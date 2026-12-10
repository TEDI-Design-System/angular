const OVERLAY_VIEWPORT_MARGIN = 8;

/**
 * Room for an overlay on the roomier side of `origin`, so a fixed-position panel taller than that
 * scrolls instead of spilling past the viewport, where the page can't scroll to it.
 */
export function overlayMaxHeight(origin: HTMLElement): number {
  const rect = origin.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom - OVERLAY_VIEWPORT_MARGIN;
  const spaceAbove = rect.top - OVERLAY_VIEWPORT_MARGIN;
  return Math.max(spaceBelow, spaceAbove);
}
