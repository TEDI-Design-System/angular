import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  ViewEncapsulation,
} from "@angular/core";
import { generateUUID } from "../../../helpers/generate-uuid";

@Component({
  selector: "tedi-option-content-meta",
  template: `<ng-content />`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: "tedi-option-content__meta",
    "[id]": "id",
  },
})
export class OptionContentMetaComponent {
  readonly id = `tedi-option-content-meta-${generateUUID()}`;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    let owner: Element | null = null;

    // Inside an option the meta is its description, not part of its name.
    afterNextRender(() => {
      const host = this.host.nativeElement;
      owner = host.closest('[role="option"]');
      if (!owner) return;

      host.setAttribute("aria-hidden", "true");

      const ids = (owner.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter(Boolean);
      if (!ids.includes(this.id)) {
        owner.setAttribute("aria-describedby", [...ids, this.id].join(" "));
      }
    });

    inject(DestroyRef).onDestroy(() => {
      if (!owner) return;
      const ids = (owner.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter((id) => id && id !== this.id);
      if (ids.length) {
        owner.setAttribute("aria-describedby", ids.join(" "));
      } else {
        owner.removeAttribute("aria-describedby");
      }
    });
  }
}
