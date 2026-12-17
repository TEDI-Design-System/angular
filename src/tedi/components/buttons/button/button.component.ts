import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  PLATFORM_ID,
  Renderer2,
  untracked,
  ViewEncapsulation,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { LiveAnnouncer } from "@angular/cdk/a11y";
import { BaseButtonDirective } from "./base-button.directive";
import { SpinnerComponent } from "../../loader/spinner/spinner.component";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "neutral"
  | "success"
  | "danger"
  | "danger-neutral"
  | "primary-inverted"
  | "secondary-inverted"
  | "neutral-inverted"
  | "primary-button-group"
  | "secondary-button-group";

export type ButtonSize = "default" | "small" | "extra-small";

let loadingDescriptionCounter = 0;

@Component({
  selector: "[tedi-button]",
  standalone: true,
  imports: [SpinnerComponent, TediTranslationPipe],
  template: `
    @if (loading()) {
      <tedi-spinner class="tedi-button__spinner" [size]="16" />
    }
    <ng-content />
    @if (loading()) {
      <!-- aria-hidden keeps it out of the name and browse mode; aria-describedby still reads it. -->
      <span
        class="tedi-button__loading-description"
        aria-hidden="true"
        [id]="loadingDescriptionId"
        >{{ loadingLabel() || ("loading" | tediTranslate) }}</span
      >
    }
  `,
  styleUrl: "./button.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: BaseButtonDirective,
    },
  ],
  host: {
    "[class]": "classes()",
  },
})
export class ButtonComponent {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly injector = inject(Injector);

  /**
   * Specifies the color theme of the button. The color should meet accessibility standards for color contrast.
   *
   * `primary-button-group` and `secondary-button-group` are intended for items inside
   * `tedi-button-group`: they use the small (`button-radius-sm`) corner radius and show
   * their selected state via `aria-pressed`.
   * @default primary
   */
  variant = input<ButtonVariant>("primary");
  /**
   * Defines the size of the button. The `extra-small` size is only intended for icon-only buttons.
   * @default default
   */
  size = input<ButtonSize>("default");
  /**
   * Shows a spinner and blocks clicks, form submits and link navigation, keeping the button focusable.
   * @default false
   */
  loading = input<boolean>(false);
  /**
   * Screen reader text for the loading state, e.g. "Saving".
   * @default the translated `loading` label
   */
  loadingLabel = input<string>();

  classes = computed(() => {
    const classList = [
      "tedi-button",
      `tedi-button--${this.variant()}`,
      `tedi-button--${this.size()}`,
    ];

    if (this.loading()) {
      classList.push("tedi-button--loading");
    }

    return classList.join(" ");
  });

  protected readonly loadingDescriptionId = `tedi-button-loading-${++loadingDescriptionCounter}`;
  private wasLoading = false;
  private initialized = false;
  private observer: MutationObserver | null = null;
  // Latest values written by others while loading, restored when loading ends.
  private consumerAriaDisabled: string | null = null;
  private consumerHref: string | null = null;
  private readonly addedAnchorAttributes = new Set<string>();
  private removingOwnHref = false;

  constructor() {
    // Capture phase: at the target it runs before the consumer's `(click)`,
    // which Angular registers first.
    const element = this.elementRef.nativeElement;
    const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    if (isBrowser) {
      element.addEventListener("click", this.handleClick, true);
      // A middle-click opens a link without firing `click`.
      element.addEventListener("auxclick", this.handleClick, true);
    }
    inject(DestroyRef).onDestroy(() => {
      if (isBrowser) {
        element.removeEventListener("click", this.handleClick, true);
        element.removeEventListener("auxclick", this.handleClick, true);
      }
      this.observer?.disconnect();
      this.unwatchHrefRemoval();
    });

    // Set imperatively rather than as host bindings, so a consumer's own
    // `aria-disabled` survives while the button isn't loading and is restored after.
    effect(() => {
      const loading = this.loading();
      untracked(() => this.applyLoadingState(loading));
    });
  }

  private handleClick = (event: Event): void => {
    if (!this.loading()) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
  };

  private handleMutations = (records: MutationRecord[]): void => {
    this.stashConsumerValues(records);
    this.syncLoadingAttributes();
  };

  private applyLoadingState(loading: boolean): void {
    // Only a switch into loading is announced, not a button that renders loading.
    const isSwitch = this.initialized;
    this.initialized = true;

    if (loading === this.wasLoading) {
      return;
    }

    this.wasLoading = loading;

    if (loading) {
      this.startLoading(isSwitch);
    } else {
      this.stopLoading();
    }
  }

  private startLoading(isSwitch: boolean): void {
    const element = this.elementRef.nativeElement;
    this.consumerAriaDisabled = element.getAttribute("aria-disabled");
    this.consumerHref = this.isAnchor() ? element.getAttribute("href") : null;
    this.syncLoadingAttributes();

    // Bindings like `[attr.aria-disabled]` or `routerLink` can write while loading.
    if (typeof MutationObserver !== "undefined") {
      this.observer = new MutationObserver(this.handleMutations);
      this.observer.observe(element, {
        attributeFilter: [
          "aria-disabled",
          "aria-describedby",
          "href",
          "role",
          "tabindex",
        ],
      });
    }
    if (this.isAnchor()) {
      this.watchHrefRemoval();
    }

    // Assertive: a polite message is dropped while the screen reader reads the focused
    // button's own changes. Focus-only, so buttons loading elsewhere don't interrupt.
    // `getRootNode()`: inside a shadow root, `document.activeElement` is the host.
    if (
      isSwitch &&
      (element.getRootNode() as Document | ShadowRoot).activeElement === element
    ) {
      // Resolved lazily so buttons that never load don't require translation providers.
      this.injector
        .get(LiveAnnouncer)
        .announce(
          this.loadingLabel() ||
            this.injector.get(TediTranslationService).translate("loading"),
          "assertive",
        );
    }
  }

  private stopLoading(): void {
    if (this.observer) {
      this.stashConsumerValues(this.observer.takeRecords());
      this.observer.disconnect();
      this.observer = null;
    }
    this.unwatchHrefRemoval();

    const element = this.elementRef.nativeElement;
    this.setAttribute("aria-disabled", this.consumerAriaDisabled);
    this.setDescribedBy(this.otherDescribedByIds());

    if (this.consumerHref !== null) {
      this.renderer.setAttribute(element, "href", this.consumerHref);
      this.consumerHref = null;
    }
    this.addedAnchorAttributes.forEach((name) =>
      this.renderer.removeAttribute(element, name),
    );
    this.addedAnchorAttributes.clear();
  }

  /** Discards the records of its own writes, so the observer only reports outside ones. */
  private syncLoadingAttributes(): void {
    if (this.observer) {
      this.stashConsumerValues(this.observer.takeRecords());
    }

    const element = this.elementRef.nativeElement;

    // No `aria-busy`: screen readers don't announce it on a button, and JAWS may
    // suppress the busy element's own name and description (TEDI-Design-System/react#70).
    if (element.getAttribute("aria-disabled") !== "true") {
      this.renderer.setAttribute(element, "aria-disabled", "true");
    }

    // Other ids (e.g. a tooltip's) can share `aria-describedby`, so only this id is toggled.
    const describedBy = this.otherDescribedByIds();
    if (describedBy.length === this.describedByIds().length) {
      this.setDescribedBy([...describedBy, this.loadingDescriptionId]);
    }

    // Without `href` a loading link can't be opened from the context menu ("Open link in
    // new tab"), so the link role and the tab stop it loses with `href` are set explicitly.
    if (this.consumerHref !== null) {
      for (const [name, value] of [
        ["role", "link"],
        ["tabindex", "0"],
      ]) {
        if (!element.hasAttribute(name)) {
          this.renderer.setAttribute(element, name, value);
          this.addedAnchorAttributes.add(name);
        }
      }
      if (element.hasAttribute("href")) {
        // Not the consumer's removal, so `watchHrefRemoval` keeps their value.
        this.removingOwnHref = true;
        this.renderer.removeAttribute(element, "href");
        this.removingOwnHref = false;
      }
    }

    this.observer?.takeRecords();
  }

  private stashConsumerValues(records: MutationRecord[]): void {
    const element = this.elementRef.nativeElement;

    for (const { attributeName } of records) {
      if (attributeName === "aria-disabled") {
        this.consumerAriaDisabled = element.getAttribute("aria-disabled");
      } else if (attributeName === "href" && this.isAnchor()) {
        this.consumerHref = element.getAttribute("href");
      } else if (attributeName) {
        // A `role` or `tabindex` written by others is theirs, so loading doesn't remove it.
        this.addedAnchorAttributes.delete(attributeName);
      }
    }
  }

  /**
   * A bound `href` cleared while loading removes an attribute that is already gone, which a
   * `MutationObserver` doesn't report. Angular's renderer calls `removeAttribute`, so it is
   * wrapped on this element while loading.
   */
  private watchHrefRemoval(): void {
    const element = this.elementRef.nativeElement;
    const removeAttribute = element.removeAttribute;
    element.removeAttribute = (name: string) => {
      if (name.toLowerCase() === "href" && !this.removingOwnHref) {
        this.consumerHref = null;
      }
      removeAttribute.call(element, name);
    };
  }

  private unwatchHrefRemoval(): void {
    Reflect.deleteProperty(this.elementRef.nativeElement, "removeAttribute");
  }

  private isAnchor(): boolean {
    return this.elementRef.nativeElement.tagName === "A";
  }

  private describedByIds(): string[] {
    return (
      this.elementRef.nativeElement.getAttribute("aria-describedby") ?? ""
    )
      .split(/\s+/)
      .filter(Boolean);
  }

  private otherDescribedByIds(): string[] {
    return this.describedByIds().filter(
      (id) => id !== this.loadingDescriptionId,
    );
  }

  private setDescribedBy(ids: string[]): void {
    this.setAttribute("aria-describedby", ids.length ? ids.join(" ") : null);
  }

  private setAttribute(name: string, value: string | null): void {
    const element = this.elementRef.nativeElement;
    if (value === null) {
      this.renderer.removeAttribute(element, name);
    } else {
      this.renderer.setAttribute(element, name, value);
    }
  }
}
