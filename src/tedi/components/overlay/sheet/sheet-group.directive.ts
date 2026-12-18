import { Directive, forwardRef, InjectionToken, signal } from "@angular/core";
import type { SheetComponent } from "./sheet.component";

/** @internal */
export const SHEET_GROUP = new InjectionToken<SheetGroupDirective>(
  "Sheet group",
);

/** @internal */
export type SheetNavigationDirection = "previous" | "next";

interface SheetGroupState {
  sheets: SheetComponent[];
  active?: SheetComponent;
  direction?: SheetNavigationDirection;
  opener?: HTMLElement;
  switching?: boolean;
  keepFocus?: boolean;
}

interface SheetGroupOpenOptions {
  opener?: HTMLElement;
  focusInside?: boolean;
}

/** Gives descendant sheets shared navigation in the order they were opened. */
@Directive({
  selector: "tedi-sheet-group, [tediSheetGroup]",
  standalone: true,
  providers: [
    {
      provide: SHEET_GROUP,
      useExisting: forwardRef(() => SheetGroupDirective),
    },
  ],
})
export class SheetGroupDirective {
  private readonly value = signal<SheetGroupState>({ sheets: [] });
  private readonly members = new Set<SheetComponent>();
  /** @internal */
  readonly state = this.value.asReadonly();

  /** @internal */
  register(sheet: SheetComponent): void {
    this.members.add(sheet);
  }

  /** @internal */
  unregister(sheet: SheetComponent): void {
    this.members.delete(sheet);
  }

  /** @internal Whether the target is inside the trigger of any sheet in the group, open or not. */
  isTrigger(target: Node): boolean {
    return [...this.members].some((sheet) => sheet.containsTrigger(target));
  }

  /** @internal */
  setOpen(
    sheet: SheetComponent,
    open: boolean,
    { opener, focusInside = true }: SheetGroupOpenOptions = {},
  ): void {
    this.value.update((current) => {
      const index = current.sheets.indexOf(sheet);
      if (open) {
        if (index >= 0) return current;
        return {
          sheets: [...current.sheets, sheet],
          active: sheet,
          opener: current.sheets.length ? current.opener : opener,
          switching: current.sheets.length > 0,
        };
      }

      if (index < 0) return current;
      const sheets = current.sheets.filter((item) => item !== sheet);
      if (current.active !== sheet) return { ...current, sheets };
      return {
        sheets,
        active: sheets[Math.min(index, sheets.length - 1)],
        opener: current.opener,
        switching: sheets.length > 0,
        keepFocus: sheets.length > 0 && !focusInside,
      };
    });
  }

  /** @internal */
  activate(sheet: SheetComponent): void {
    this.value.update((current) =>
      current.sheets.includes(sheet)
        ? {
            ...current,
            active: sheet,
            direction: undefined,
            switching: true,
            keepFocus: undefined,
          }
        : current,
    );
  }

  /** @internal */
  move(direction: SheetNavigationDirection): void {
    this.value.update((current) => {
      const { sheets, active } = current;
      if (!active || sheets.length < 2) return current;
      const offset = direction === "previous" ? -1 : 1;
      const index =
        (sheets.indexOf(active) + offset + sheets.length) % sheets.length;
      return {
        ...current,
        active: sheets[index],
        direction,
        switching: true,
        keepFocus: undefined,
      };
    });
  }
}
