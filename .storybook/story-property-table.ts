import {
  AfterViewInit,
  Component,
  ElementRef,
  input,
  OnDestroy,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { componentWrapperDecorator } from "@storybook/angular";

/**
 * The variants of one property as a two-column table. Each row is two
 * projected cells: the value, then the component.
 */
@Component({
  selector: "story-property-table",
  standalone: true,
  host: { class: "story-property-table" },
  template: `
    <div class="story-property-table__grid">
      <div class="story-property-table__head">{{ property() }}</div>
      <div
        class="story-property-table__head story-property-table__head--component"
      >
        Component
      </div>
      <ng-content />
    </div>
  `,
  styles: `
    /* The table answers to its own width, not the window's: Storybook's sidebar narrows it too. */
    .story-property-table {
      display: block;
      container-type: inline-size;
    }

    .story-property-table__grid {
      display: grid;
      grid-template-columns: minmax(6rem, 12.5rem) 1fr;
      overflow: hidden;
      background: var(--general-surface-primary);
      border: var(--tedi-borders-01) solid var(--general-border-primary);
      border-bottom: 0;
      border-radius: var(--card-radius-rounded);
    }

    .story-property-table__grid > * {
      min-width: 0;
      padding: var(--layout-grid-gutters-12) var(--layout-grid-gutters-16);
      border-bottom: var(--tedi-borders-01) solid var(--general-border-primary);
    }

    .story-property-table__head {
      font-size: var(--body-regular-size);
      color: var(--general-text-secondary);
      border-bottom-width: var(--tedi-borders-02);
    }

    .story-property-table__value {
      display: flex;
      align-items: center;
    }

    /* Too narrow for a field beside its value: each value goes above its component. */
    @container (max-width: 36rem) {
      .story-property-table__grid {
        grid-template-columns: 1fr;
      }

      .story-property-table__head--component {
        display: none;
      }

      .story-property-table__value {
        padding-bottom: 0;
        border-bottom: 0;
      }

      /* 16px between the value and its example, so the tag doesn't read as part of the component. */
      .story-property-table__value + * {
        padding-top: var(--layout-grid-gutters-16);
      }
    }

    .story-property-table__phone {
      width: 360px;
      max-width: 100%;
    }

    .story-property-table__field {
      width: 400px;
      max-width: 100%;
    }

    /* Below md the window gives a field its mobile layout, so a desktop example
       would not be one. 767.98px is the core md breakpoint's upper bound. */
    .story-property-table__desktop-note {
      display: none;
    }

    @media (max-width: 767.98px) {
      .story-property-table__desktop-only {
        display: none;
      }

      .story-property-table__desktop-note {
        display: block;
      }
    }

    .story-property-table__frame {
      display: block;
      height: 0;
      border: 0;
    }
  `,
  // The cells are projected, so the styles cannot be scoped to this view.
  encapsulation: ViewEncapsulation.None,
})
export class PropertyTableComponent {
  readonly property = input.required<string>();
}

/**
 * Gives an example outside a table the width of a form field. Apply it with the
 * `fieldWidth` decorator: a story's template is what "Show code" hands the
 * consumer. Only a story with a hand-written snippet uses the element itself.
 */
@Component({
  selector: "story-field-width",
  standalone: true,
  host: { class: "story-field-width" },
  template: `<ng-content />`,
  styles: `
    .story-field-width {
      display: block;
      width: 400px;
      max-width: 100%;
    }
  `,
  encapsulation: ViewEncapsulation.None,
})
export class FieldWidthComponent {}

/**
 * Frames a story at the width of a form field without adding to its snippet.
 * The story's meta imports `FieldWidthComponent` and sets
 * `docs.source.excludeDecorators`.
 */
export const fieldWidth = componentWrapperDecorator(
  (story) => `<story-field-width>${story}</story-field-width>`,
);

/**
 * The steps of a flow, each a titled card, in the format of Figma's behaviour
 * examples. Each step is a projected `li` with a `__title` and a `__card`.
 */
@Component({
  selector: "story-example-steps",
  standalone: true,
  template: `<ol class="story-example-steps">
    <ng-content />
  </ol>`,
  styles: `
    .story-example-steps {
      display: flex;
      flex-direction: column;
      gap: var(--layout-grid-gutters-16);
      padding: 0;
      margin: 0;
      list-style: none;
    }

    .story-example-steps__step {
      display: flex;
      flex-direction: column;
      gap: var(--layout-grid-gutters-08);
    }

    .story-example-steps__title {
      margin: 0;
    }

    .story-example-steps__card {
      padding: var(--layout-grid-gutters-24);
      background: var(--general-surface-primary);
      border: var(--tedi-borders-01) solid var(--general-border-primary);
      border-radius: var(--card-radius-rounded);
    }
  `,
  // The steps are projected, so the styles cannot be scoped to this view.
  encapsulation: ViewEncapsulation.None,
})
export class ExampleStepsComponent {}

/**
 * One example in a card, as in Figma's behaviour examples. Apply it with the
 * `exampleCard` decorator, which keeps it out of the story's snippet.
 */
@Component({
  selector: "story-example-card",
  standalone: true,
  host: { class: "story-example-card" },
  template: `<ng-content />`,
  styles: `
    .story-example-card {
      display: block;
      padding: var(--layout-grid-gutters-24);
      background: var(--general-surface-primary);
      border: var(--tedi-borders-01) solid var(--general-border-primary);
      border-radius: var(--card-radius-rounded);
    }
  `,
  encapsulation: ViewEncapsulation.None,
})
export class ExampleCardComponent {}

/**
 * Frames a story in a card without adding to its snippet. The story's meta
 * imports `ExampleCardComponent` and sets `docs.source.excludeDecorators`.
 * Listed after `fieldWidth`, it goes around it.
 */
export const exampleCard = componentWrapperDecorator(
  (story) => `<story-example-card>${story}</story-example-card>`,
);

/**
 * Shows a story in a phone-wide frame. The field picks its mobile layout from
 * the width of the window, so on a wide page only a frame of its own gives it
 * that layout and the mobile tokens.
 */
@Component({
  selector: "story-mobile-frame",
  standalone: true,
  template: `
    <iframe
      #frame
      class="story-property-table__phone story-property-table__frame"
      [title]="title()"
    ></iframe>
  `,
})
export class MobileFrameComponent implements AfterViewInit, OnDestroy {
  readonly storyId = input.required<string>();
  readonly title = input.required<string>();

  private readonly frame =
    viewChild.required<ElementRef<HTMLIFrameElement>>("frame");
  private observer?: ResizeObserver;
  private themeObserver?: MutationObserver;
  private theme?: string;

  // The toolbar theme is a class on the preview's root, which the frame's own
  // preview only learns from its URL.
  private readonly currentTheme = (): string =>
    Array.from(document.documentElement.classList)
      .find((name) => name.startsWith("tedi-theme--"))
      ?.slice("tedi-theme--".length) ?? "default";

  private readonly load = (): void => {
    this.theme = this.currentTheme();
    this.frame().nativeElement.src = `iframe.html?id=${this.storyId()}&viewMode=story&globals=theme:${this.theme}`;
  };

  // The story renders after the frame has loaded, so its height is followed
  // rather than read once.
  private readonly handleLoad = (): void => {
    const frame = this.frame().nativeElement;
    const view = frame.contentWindow as (Window & typeof globalThis) | null;
    const root = frame.contentDocument?.getElementById("storybook-root");
    if (!view || !root) return;

    this.observer?.disconnect();
    this.observer = new view.ResizeObserver(() => {
      frame.style.height = `${root.offsetHeight}px`;
    });
    this.observer.observe(root);
  };

  ngAfterViewInit(): void {
    const frame = this.frame().nativeElement;

    frame.addEventListener("load", this.handleLoad);
    // Set here rather than bound, which would need a sanitizer bypass.
    this.load();

    this.themeObserver = new MutationObserver(() => {
      if (this.currentTheme() !== this.theme) this.load();
    });
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  ngOnDestroy(): void {
    this.frame().nativeElement.removeEventListener("load", this.handleLoad);
    this.observer?.disconnect();
    this.themeObserver?.disconnect();
  }
}
