import { booleanAttribute, Directive, inject, input } from "@angular/core";
import { SheetComponent } from "./sheet.component";

/** Opens and closes the surrounding `<tedi-sheet>` on click. */
@Directive({
  standalone: true,
  selector: "[tediSheetTrigger]",
  host: {
    "aria-haspopup": "dialog",
    "[attr.aria-expanded]": "sheet.presented()",
    "[attr.aria-controls]": "sheet.presented() ? sheet.panelId : null",
    "(click)": "sheet.activateFromTrigger(toggle())",
  },
})
export class SheetTriggerDirective {
  /** Let the trigger close the active sheet on a second click.
   * @default true
   */
  readonly toggle = input(true, { transform: booleanAttribute });

  protected readonly sheet = inject(SheetComponent);
}
