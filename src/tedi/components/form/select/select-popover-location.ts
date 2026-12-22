import { DestroyRef, Directive, ElementRef, inject } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  FlexibleConnectedPositionStrategy,
} from "@angular/cdk/overlay";

type PopoverHost = HTMLElement & { showPopover(): void };

const supportsPopoverLocation = () =>
  typeof (
    FlexibleConnectedPositionStrategy.prototype as unknown as Record<
      string,
      unknown
    >
  )["withPopoverLocation"] === "function";

@Directive({
  selector: "ng-template[tediSelectPopoverLocation]",
  standalone: true,
})
export class SelectPopoverLocationDirective {
  private readonly overlay = inject(CdkConnectedOverlay);
  private readonly document = inject(DOCUMENT);

  constructor() {
    const overlay = this.overlay as CdkConnectedOverlay & {
      usePopover?: unknown;
    };

    if (supportsPopoverLocation()) {
      if (overlay.usePopover === "global") overlay.usePopover = "inline";
      return;
    }

    // Polyfill of CDK 21's `withPopoverLocation('inline')`: remove it once the
    // minimum supported Angular version is 21.
    if (!this.document.body || !("showPopover" in this.document.body)) return;

    const subscription = this.overlay.attach.subscribe(() => this.showInline());
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  private showInline(): void {
    const overlayRef = this.overlay.overlayRef;
    const origin = this.originElement();
    if (!overlayRef || !origin) return;

    const host = overlayRef.hostElement as PopoverHost;
    if (!host.hasAttribute("popover")) {
      host.setAttribute("popover", "manual");
      host.classList.add("tedi-select__popover");
    }
    if (origin.nextElementSibling !== host) origin.after(host);

    try {
      host.showPopover();
    } catch {
      return;
    }
  }

  private originElement(): Element | null {
    const origin = this.overlay.origin as unknown;
    if (origin instanceof CdkOverlayOrigin) {
      return origin.elementRef.nativeElement;
    }
    if (origin instanceof ElementRef) return origin.nativeElement;
    return origin instanceof Element ? origin : null;
  }
}
