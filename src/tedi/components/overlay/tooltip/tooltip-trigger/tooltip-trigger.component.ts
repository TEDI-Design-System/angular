import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  Renderer2,
  ViewEncapsulation,
} from "@angular/core";
import { CdkOverlayOrigin } from "@angular/cdk/overlay";
import { TooltipComponent } from "../tooltip.component";

const FOCUSABLE_SELECTOR = "button, a[href], [tabindex]";

@Component({
  selector: "tedi-tooltip-trigger",
  standalone: true,
  template: "<ng-content />",
  styleUrl: "../tooltip.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [CdkOverlayOrigin],
  host: {
    "[class.tedi-tooltip-trigger--clickable]": "tooltip.openWith() === 'click'",
  },
})
export class TooltipTriggerComponent implements AfterViewChecked {
  /**
   * When `false`, the trigger is a pure positioning anchor: it skips making its
   * projected child focusable (no synthesized `tabindex`, focus ring or
   * `aria-describedby`). Use for decorative or externally-controlled origins where
   * focus and ARIA live on another element (e.g. a slider's range input).
   * @default true
   */
  readonly interactive = input(true);

  readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly overlayOrigin = inject(CdkOverlayOrigin, { self: true });
  private renderer = inject(Renderer2);
  readonly tooltip = inject(TooltipComponent);
  private interactiveElement: HTMLElement | null = null;
  private fallbackRoleElement: HTMLElement | null = null;

  private isTouch = false;

  @HostListener("touchstart")
  onTouchStart() {
    this.isTouch = true;
  }

  @HostListener("touchend")
  onTouchEnd() {
    if (this.tooltip.openWith() !== "none") {
      this.tooltip.toggleTooltip();
    }
    setTimeout(() => (this.isTouch = false), 300);
  }

  @HostListener("click")
  onClick() {
    if (this.isTouch) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "click"
    ) {
      this.tooltip.toggleTooltip();
    }
  }

  @HostListener("mouseenter")
  onMouseEnter() {
    if (this.isTouch) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "hover"
    ) {
      this.tooltip.showTooltipOnHover();
    }
  }

  @HostListener("mouseleave")
  onMouseLeave() {
    if (this.isTouch) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "hover"
    ) {
      clearTimeout(this.tooltip.hideTimeout);
      this.tooltip.cancelPendingShow();

      this.tooltip.hideTimeout = setTimeout(() => {
        this.tooltip.hideTooltip();
      }, this.tooltip.timeoutDelay());
    }
  }

  @HostListener("focusin")
  onFocusIn() {
    if (this.isTouch) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "hover"
    ) {
      this.tooltip.showTooltip();
    }
  }

  @HostListener("focusout")
  onFocusOut() {
    if (this.isTouch) return;
    if (this.tooltip.isContentHovered()) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "hover"
    ) {
      this.tooltip.hideTooltip();
    }
  }

  @HostListener("keydown.escape")
  onEscape() {
    this.tooltip.hideTooltip();
  }

  @HostListener("keydown.enter", ["$event"])
  @HostListener("keydown.space", ["$event"])
  onActivateKey(event: KeyboardEvent) {
    const element = this.interactiveElement;

    // Native buttons/anchors already synthesize a `click` from Enter/Space, so
    // handling the key here as well would toggle twice. Only the non-native
    // elements we made focusable ourselves (a `role="button"` span/wrapper)
    // need explicit keyboard activation.
    if (!element || this.isFocusable(element)) return;

    if (
      this.tooltip.openWith() === "both" ||
      this.tooltip.openWith() === "click"
    ) {
      event.preventDefault();
      this.tooltip.toggleTooltip();
    }
  }

  // View hook: host bindings on projected children (RouterLink href) run after content hooks.
  ngAfterViewChecked(): void {
    if (!this.interactive()) return;

    const element = this.host.nativeElement as HTMLElement;
    const firstChild = element.firstChild as HTMLElement | null;

    if (!firstChild) {
      return;
    }

    if (
      firstChild.nodeType === Node.TEXT_NODE &&
      firstChild.textContent?.trim()
    ) {
      const span = this.renderer.createElement("span") as HTMLSpanElement;
      this.renderer.addClass(span, "tedi-tooltip-trigger__text");
      this.renderer.addClass(span, "tedi-tooltip-trigger--focus");
      this.renderer.setAttribute(span, "tabindex", "0");
      this.renderer.setAttribute(span, "role", "button");
      this.renderer.insertBefore(element, span, firstChild);
      this.renderer.appendChild(span, firstChild);
      this.setInteractiveElement(span);
      return;
    }

    const interactive = this.resolveInteractiveElement(firstChild);

    // The `--focus` class is a fallback focus ring for triggers that have no
    // focus styling of their own. Natively focusable elements (a real
    // `<button>`/`<a href>`, e.g. tedi-info-button or tedi-button) already own
    // their `:focus-visible` styles, and the tooltip's generic outline has
    // higher specificity — adding it would override the component's own focus
    // outline. Only synthesise a focus ring for elements that aren't already
    // focusable in their own right.
    if (!this.isFocusable(interactive)) {
      this.renderer.addClass(interactive, "tedi-tooltip-trigger--focus");
      if (!interactive.getAttribute("role")) {
        this.renderer.setAttribute(interactive, "role", "button");
        this.fallbackRoleElement = interactive;
      }
    } else {
      // An anchor whose href arrived after an earlier check, e.g. a late [routerLink].
      this.renderer.removeClass(interactive, "tedi-tooltip-trigger--focus");
      if (this.fallbackRoleElement === interactive) {
        // The consumer may have bound their own role since the fallback was added.
        if (interactive.getAttribute("role") === "button") {
          this.renderer.removeAttribute(interactive, "role");
        }
        this.fallbackRoleElement = null;
      }
    }

    if (!interactive.getAttribute("tabindex")) {
      this.renderer.setAttribute(interactive, "tabindex", "0");
    }

    this.setInteractiveElement(interactive);
  }

  private setInteractiveElement(element: HTMLElement): void {
    this.interactiveElement = element;

    // Only this tooltip's id is toggled: the element may have other descriptions
    // (e.g. a loading button's).
    const id = this.tooltip.descriptionId;
    const visualOnly = this.tooltip.isVisualOnly();
    const ids = (element.getAttribute("aria-describedby") ?? "")
      .split(/\s+/)
      .filter(Boolean);
    if (ids.includes(id) !== visualOnly) return;

    const next = visualOnly
      ? ids.filter((other) => other !== id)
      : [...ids, id];
    if (next.length) {
      this.renderer.setAttribute(element, "aria-describedby", next.join(" "));
    } else {
      this.renderer.removeAttribute(element, "aria-describedby");
    }
  }

  /**
   * The element that actually receives focus and ARIA semantics. When the
   * projected child is itself focusable (a `<button>`/`<a href>`) it is used
   * directly. When it is a non-focusable wrapper that renders its own
   * interactive element (e.g. a `tedi-dropdown` projecting a trigger button),
   * the first focusable descendant is used instead — otherwise focus and the
   * tooltip description would land on the non-interactive wrapper.
   */
  private resolveInteractiveElement(child: HTMLElement): HTMLElement {
    if (this.isFocusable(child)) {
      return child;
    }

    return child.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? child;
  }

  private isFocusable(el: HTMLElement): boolean {
    return (
      el.tagName === "BUTTON" || (el.tagName === "A" && el.hasAttribute("href"))
    );
  }
}
