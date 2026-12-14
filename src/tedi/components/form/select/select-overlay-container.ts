import { Directive, ElementRef, Injectable, inject } from "@angular/core";
import { OverlayContainer } from "@angular/cdk/overlay";

const FIXED_CONTAINING_BLOCK_PROPERTIES = [
  "transform",
  "translate",
  "rotate",
  "scale",
  "perspective",
  "filter",
  "backdrop-filter",
] as const;

/**
 * An ancestor with any of these styles becomes the containing block of a
 * `position: fixed` descendant, which would misplace a panel positioned in
 * viewport coordinates.
 */
function createsFixedContainingBlock(style: CSSStyleDeclaration): boolean {
  if (
    FIXED_CONTAINING_BLOCK_PROPERTIES.some((property) => {
      const value = style.getPropertyValue(property);
      return !!value && value !== "none";
    })
  ) {
    return true;
  }

  const contain = style.getPropertyValue("contain");
  if (/paint|layout|strict|content/.test(contain)) return true;

  const containerType = style.getPropertyValue("container-type");
  if (containerType && containerType !== "normal") return true;

  const willChange = style.getPropertyValue("will-change");
  return /transform|translate|rotate|scale|perspective|filter/.test(willChange);
}

/**
 * Renders the select's panel right after the field instead of at the end of
 * `<body>`, so mobile screen readers reach the options in reading order.
 *
 * Falls back to the shared container when an ancestor would become the
 * panel's containing block (a transformed dialog or sheet, for example).
 */
@Injectable()
export class SelectOverlayContainer extends OverlayContainer {
  private readonly rootContainer = inject(OverlayContainer, { skipSelf: true });
  private readonly anchor = inject<ElementRef<Node>>(ElementRef);
  private forceRoot = false;

  override getContainerElement(): HTMLElement {
    return this.canRenderInPlace()
      ? super.getContainerElement()
      : this.rootContainer.getContainerElement();
  }

  /**
   * Builds the container by hand rather than through `super`, which appends it
   * to `<body>` and, in a test environment, clears every other container it
   * finds there, including the shared one other overlays are still using.
   */
  protected override _createContainer() {
    const container = this._document.createElement("div");
    container.classList.add("cdk-overlay-container");

    (this.anchor.nativeElement as ChildNode).after(container);
    this._containerElement = container;
  }

  /** Renders in the shared container from now on, e.g. when the page paints over the in-place pane. */
  useRootContainer(): void {
    this.forceRoot = true;
  }

  private canRenderInPlace(): boolean {
    if (this.forceRoot) return false;

    const view = this._document.defaultView;
    if (!view) return false;

    let element = this.anchor.nativeElement.parentElement;
    while (element && element !== this._document.body) {
      if (createsFixedContainingBlock(view.getComputedStyle(element))) {
        return false;
      }
      element = element.parentElement;
    }
    return true;
  }
}

/** Placed on the select's `cdkConnectedOverlay` template to render its panel in place. */
@Directive({
  selector: "ng-template[tediSelectOverlayContainer]",
  standalone: true,
  providers: [
    SelectOverlayContainer,
    { provide: OverlayContainer, useExisting: SelectOverlayContainer },
  ],
})
export class SelectOverlayContainerDirective {
  private readonly container = inject(SelectOverlayContainer);
  private readonly rootContainer = inject(OverlayContainer, { skipSelf: true });

  /** Re-homes the pane on each open, since a transform (an opening animation) can come and go. */
  placeHost(host: HTMLElement): boolean {
    const target = this.container.getContainerElement();
    if (host.parentElement === target) return false;
    target.appendChild(host);
    return true;
  }

  /**
   * Falls back to the shared container when something in the page, such as a
   * later sibling in a higher stacking context, paints over the in-place pane.
   */
  ensureVisible(host: HTMLElement, pane: HTMLElement): boolean {
    const doc = pane.ownerDocument;
    const view = doc.defaultView;
    if (!view || typeof doc.elementFromPoint !== "function") return false;
    if (host.parentElement === this.rootContainer.getContainerElement()) {
      return false;
    }

    const rect = pane.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const x = Math.min(
      Math.max(rect.left + rect.width / 2, 0),
      view.innerWidth - 1,
    );
    const top = Math.max(rect.top, 0);
    const bottom = Math.min(rect.bottom, view.innerHeight) - 1;
    if (bottom <= top) return false;

    const covered = [0.1, 0.5, 0.9].some((fraction) => {
      const hit = doc.elementFromPoint(x, top + (bottom - top) * fraction);
      return !!hit && !pane.contains(hit);
    });
    if (!covered) return false;

    const focused = doc.activeElement as HTMLElement | null;
    this.container.useRootContainer();
    const moved = this.placeHost(host);
    if (moved && focused && pane.contains(focused)) focused.focus();
    return moved;
  }
}
