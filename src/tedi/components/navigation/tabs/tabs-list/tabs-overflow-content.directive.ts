import {
  afterRenderEffect,
  ChangeDetectorRef,
  Directive,
  ElementRef,
  inject,
  input,
} from "@angular/core";
import { TabsTriggerComponent } from "../tabs-trigger/tabs-trigger.component";

/**
 * Mirrors a tab trigger's rendered content (icon, label, badges, indicators)
 * into the overflow "More" dropdown item by cloning the trigger's child nodes.
 * Plain DOM cloning is used because triggers project arbitrary consumer markup
 * through `<ng-content>`, so there is no `TemplateRef` to re-render.
 */
@Directive({
  selector: "[tediTabsOverflowContent]",
  standalone: true,
})
export class TabsOverflowContentDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly trigger = input.required<TabsTriggerComponent>({
    alias: "tediTabsOverflowContent",
  });

  constructor() {
    const changeDetector = inject(ChangeDetectorRef);

    afterRenderEffect((onCleanup) => {
      const trigger = this.trigger();
      const source = trigger.host.nativeElement;

      const sync = () =>
        this.host.nativeElement.replaceChildren(...trigger.contentNodes);

      sync();

      const observer = new MutationObserver((records) => {
        const hostOnly = records.every(
          ({ type, target }) => type === "attributes" && target === source,
        );
        if (hostOnly) return;

        sync();
        // The parent menu item also binds its aria-label to the trigger's text.
        changeDetector.markForCheck();
      });

      observer.observe(source, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
      });

      onCleanup(() => observer.disconnect());
    });
  }
}
