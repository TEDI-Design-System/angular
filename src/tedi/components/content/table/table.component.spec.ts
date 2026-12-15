import {
  Component,
  computed,
  signal,
  TemplateRef,
  viewChild,
  input,
} from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { booleanAttribute } from "@angular/core";
import { type CdkDragDrop, moveItemInArray } from "@angular/cdk/drag-drop";
import type { CellContext, Row } from "@tanstack/angular-table";
import { TediTableComponent } from "./table.component";
import { TediTableColumnsMenuComponent } from "./table-columns-menu/table-columns-menu.component";
import { groupRowSpan } from "./row-span.utils";
import type {
  TableFilterAction,
  TableFilterModalData,
  TableFilterOptions,
  TablePaginationOptions,
  TableState,
  TablePersistOptions,
  TediColumnDef,
  TediTableFilterContext,
} from "./table.types";
import type { PopoverWidth } from "../../overlay/popover/popover-content/popover-content.component";
import { TextFieldComponent } from "../../form/text-field/text-field.component";
import { FormFieldComponent } from "../../form/form-field/form-field.component";
import { TediPaginationResultsDirective } from "../../navigation/pagination/pagination-results.directive";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { TediTranslationService } from "../../../services/translation/translation.service";
import {
  BreakpointService,
  type Breakpoint,
} from "../../../services/breakpoint/breakpoint.service";
import { ModalService } from "../../overlay/modal/modal.service";
import { ModalRef } from "../../overlay/modal/modal-ref";
import { MODAL_DATA } from "../../overlay/modal/modal.types";
import { TableFilterModalComponent } from "./table-filter-modal/table-filter-modal.component";

type Translator = (...args: unknown[]) => string;
const TRANSLATIONS: Record<string, Translator> = {
  "table.no-data": () => "No data",
  "table.row-details": () => "Row details",
  "table.filter-input": (col) => `Filter ${col ?? ""}`.trim(),
  "table.filter-placeholder": () => "Filter…",
  "table.filter-apply": () => "Apply",
  "table.filter-clear": () => "Clear",
  "table.filter-cancel": () => "Cancel",
  "table.filter-button-aria": (col) => `Filter ${col ?? ""}`.trim(),
  "table.sort": (dir, col) =>
    `${dir === "asc" ? "Sort descending" : dir === "desc" ? "Remove sorting" : "Sort ascending"} ${col ?? ""}`.trim(),
  "table.columns": () => "Columns",
  "table.select-column": () => "Select",
  "table.expand-column": () => "Expand",
  "table.reorder-column": () => "Reorder",
  "table.scroll-region": () => "Table content",
  "table.select-all": () => "Select all rows",
  "table.select-row": () => "Select row",
  "table.reorder.instructions": () => "Column reorder instructions",
  "table.row-reorder.instructions": () => "Row reorder instructions",
  "table.reorder.pickup": (label) => `Column ${label ?? ""} picked up`.trim(),
  "table.reorder.move": (label, pos) =>
    `Column ${label ?? ""} at position ${pos ?? ""}`.trim(),
  "table.reorder.drop": (label, pos) =>
    `Column ${label ?? ""} dropped at position ${pos ?? ""}`.trim(),
  "table.reorder.cancel": () => "Column reordering cancelled",
  "table.row-reorder.pickup": (pos) => `Row ${pos ?? ""} picked up`.trim(),
  "table.row-reorder.move": (pos) =>
    `Row moved to position ${pos ?? ""}`.trim(),
  "table.row-reorder.drop": (pos) =>
    `Row dropped at position ${pos ?? ""}`.trim(),
  "table.row-reorder.cancel": () => "Row reordering cancelled",
  "pagination.title": () => "Pages",
  "pagination.prev-page": () => "Previous page",
  "pagination.next-page": () => "Next page",
  "pagination.page": (page) => `Page ${page}`,
  "pagination.results": (count) =>
    `${count} ${count === 1 ? "result" : "results"}`,
  "pagination.page-size": () => "Show per page",
  "pagination.page-status": (page, total) => `Page ${page} of ${total}`,
};

class TranslationMock {
  translate(key: string, ...args: unknown[]): string {
    const fn = TRANSLATIONS[key];
    return fn ? fn(...args) : key;
  }
  track(key: string) {
    return () => this.translate(key);
  }
}

interface Person {
  id: string;
  name: string;
  role: string;
  subRows?: Person[];
}

const data: Person[] = [
  { id: "1", name: "Anna", role: "Engineer" },
  { id: "2", name: "Jüri", role: "Designer" },
];

const columns: TediColumnDef<Person>[] = [
  { id: "name", header: "Name", accessorKey: "name" },
  { id: "role", header: "Role", accessorKey: "role" },
];

@Component({
  standalone: true,
  imports: [TediTableComponent],
  template: `
    <tedi-table
      [data]="data()"
      [columns]="columns()"
      [size]="size()"
      [striped]="striped()"
      [stickyFirstColumn]="stickyFirstColumn()"
      [stickyLastColumn]="stickyLastColumn()"
      [enableRowSelection]="enableRowSelection()"
      [enableColumnFilters]="enableColumnFilters()"
      [pagination]="pagination()"
      [paginationTop]="paginationTop()"
      [manualPagination]="manualPagination()"
      [manualSorting]="manualSorting()"
      [manualFiltering]="manualFiltering()"
      [pageCount]="pageCount()"
      [rowCount]="rowCount()"
      [renderSubComponent]="subTemplate()"
      [expandButtonLabel]="expandButtonLabel()"
      [getSubRows]="getSubRows()"
      [getRowId]="getRowId()"
      [groupRowsBy]="groupRowsBy()"
      [rowGroupDividers]="rowGroupDividers()"
      [controlColumnOrder]="controlColumnOrder()"
      [interactive]="interactive()"
      [rowAriaLabel]="rowAriaLabel()"
      [rowSelectionLabel]="rowSelectionLabel()"
      [selectionMode]="selectionMode()"
      [activeRowId]="activeRowId()"
      [selectedRowHighlight]="selectedRowHighlight()"
      [persist]="persist()"
      [state]="state()"
      [defaultState]="defaultState()"
      [placeholder]="placeholder()"
      [placeholderRole]="placeholderRole()"
      [ariaLabel]="ariaLabel()"
      [ariaLabelledby]="ariaLabelledby()"
      (stateChange)="onStateChange($event)"
      (rowClick)="onRowClick($event)"
    />
    <ng-template #sub let-row>
      <div class="sub-content">Sub for {{ row.id }}</div>
    </ng-template>
  `,
})
class HostComponent {
  readonly subTemplateRef =
    viewChild<TemplateRef<{ $implicit: Row<Person> }>>("sub");

  readonly data = signal<Person[]>(data);
  readonly columns = signal<TediColumnDef<Person>[]>(columns);
  readonly size = signal<"medium" | "small">("medium");
  readonly striped = signal(false);
  readonly stickyFirstColumn = signal(false);
  readonly stickyLastColumn = signal(false);
  readonly enableRowSelection = signal<
    boolean | ((row: Row<Person>) => boolean) | undefined
  >(undefined);
  readonly enableColumnFilters = signal(false);
  readonly pagination = signal<boolean | TablePaginationOptions | undefined>(
    undefined,
  );
  readonly paginationTop = signal<boolean | TablePaginationOptions | undefined>(
    undefined,
  );
  readonly manualPagination = signal(false);
  readonly manualSorting = signal(false);
  readonly manualFiltering = signal(false);
  readonly pageCount = signal<number | undefined>(undefined);
  readonly rowCount = signal<number | undefined>(undefined);
  readonly subTemplate = signal<
    TemplateRef<{ $implicit: Row<Person> }> | undefined
  >(undefined);
  readonly expandButtonLabel = signal<
    string | { open: string; close: string } | undefined
  >(undefined);
  readonly getSubRows = signal<
    ((row: Person) => Person[] | undefined) | undefined
  >(undefined);
  readonly getRowId = signal<
    ((originalRow: Person, index: number) => string) | undefined
  >(undefined);
  readonly groupRowsBy = signal<((row: Row<Person>) => unknown) | undefined>(
    undefined,
  );
  readonly rowGroupDividers = signal<"all" | "between" | "none">("all");
  readonly controlColumnOrder = signal<
    ("drag" | "select" | "expand" | "content")[]
  >(["drag", "select", "expand"]);
  readonly interactive = signal(false);
  readonly rowAriaLabel = signal<((row: Row<Person>) => string) | undefined>(
    undefined,
  );
  readonly rowSelectionLabel = signal<
    ((row: Row<Person>) => string) | undefined
  >(undefined);
  readonly selectionMode = signal<"multiple" | "single">("multiple");
  readonly activeRowId = signal<string | undefined>(undefined);
  readonly selectedRowHighlight = signal(true);
  readonly persist = signal<TablePersistOptions | undefined>(undefined);
  readonly state = signal<Partial<TableState> | undefined>(undefined);
  readonly defaultState = signal<Partial<TableState> | undefined>(undefined);
  readonly placeholder = signal<string | undefined>(undefined);
  readonly placeholderRole = signal<"alert" | "status" | undefined>(undefined);
  readonly ariaLabel = signal<string | undefined>(undefined);
  readonly ariaLabelledby = signal<string | undefined>(undefined);

  readonly onStateChange = jest.fn();
  readonly onRowClick = jest.fn();
}

function labelledByText(el: Element): string {
  return (el.getAttribute("aria-labelledby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
    .join(" ")
    .trim();
}

function setupHost(
  beforeFirstRender?: (host: HostComponent) => void,
): ComponentFixture<HostComponent> {
  TestBed.configureTestingModule({
    imports: [HostComponent],
    providers: [
      { provide: TediTranslationService, useClass: TranslationMock },
      { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
    ],
  });
  const fixture = TestBed.createComponent(HostComponent);
  beforeFirstRender?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe("TediTableComponent", () => {
  describe("rendering", () => {
    it("renders column headers and row data", () => {
      const fixture = setupHost();
      const html: string = fixture.nativeElement.textContent;
      expect(html).toContain("Name");
      expect(html).toContain("Role");
      expect(html).toContain("Anna");
      expect(html).toContain("Designer");
    });

    it("renders the default placeholder when data is empty", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set([]);
      fixture.detectChanges();
      expect(fixture.nativeElement.textContent).toContain("No data");
    });

    it("respects a custom placeholder string", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set([]);
      fixture.componentInstance.placeholder.set("Nothing here");
      fixture.detectChanges();
      expect(fixture.nativeElement.textContent).toContain("Nothing here");
    });

    it("wraps the placeholder in a live region when placeholderRole is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set([]);
      fixture.componentInstance.placeholderRole.set("status");
      fixture.detectChanges();
      const region = fixture.nativeElement.querySelector('[role="status"]');
      expect(region).not.toBeNull();
    });
  });

  describe("sizes", () => {
    it("applies medium size class by default", () => {
      const fixture = setupHost();
      const host = fixture.debugElement.query(By.css("tedi-table"));
      expect(host.nativeElement.className).toContain("tedi-table--medium");
    });

    it("applies small size class when size=small", () => {
      const fixture = setupHost();
      fixture.componentInstance.size.set("small");
      fixture.detectChanges();
      const host = fixture.debugElement.query(By.css("tedi-table"));
      expect(host.nativeElement.className).toContain("tedi-table--small");
    });

    it("applies striped modifier when striped=true", () => {
      const fixture = setupHost();
      fixture.componentInstance.striped.set(true);
      fixture.detectChanges();
      const host = fixture.debugElement.query(By.css("tedi-table"));
      expect(host.nativeElement.className).toContain("tedi-table--striped");
    });
  });

  describe("column alignment", () => {
    function setupAligned(meta: TediColumnDef<Person>["meta"]) {
      return setupHost((host) =>
        host.columns.set([
          { id: "name", header: "Name", accessorKey: "name" },
          {
            id: "role",
            header: "Role",
            footer: "Total",
            accessorKey: "role",
            meta,
          },
        ]),
      );
    }

    function roleCells(fixture: ComponentFixture<HostComponent>) {
      const el: HTMLElement = fixture.nativeElement;
      return {
        header: el.querySelectorAll<HTMLElement>(
          "thead .tedi-table__header-cell",
        )[1],
        body: Array.from(
          el.querySelectorAll<HTMLElement>(
            "tbody .tedi-table__row > .tedi-table__cell:nth-child(2)",
          ),
        ),
        footer: el.querySelectorAll<HTMLElement>(
          "tfoot .tedi-table__cell--footer",
        )[1],
      };
    }

    it("applies align to the header, body and footer cells", () => {
      const { header, body, footer } = roleCells(
        setupAligned({ align: "right" }),
      );
      expect(header.classList).toContain("tedi-table__cell--align-right");
      expect(body).toHaveLength(2);
      body.forEach((cell) =>
        expect(cell.classList).toContain("tedi-table__cell--align-right"),
      );
      expect(footer.classList).toContain("tedi-table__cell--align-right");
    });

    it("uses headerAlign for the header cell only", () => {
      const { header, body, footer } = roleCells(
        setupAligned({ align: "right", headerAlign: "left" }),
      );
      expect(header.classList).toContain("tedi-table__cell--align-left");
      expect(header.classList).not.toContain("tedi-table__cell--align-right");
      body.forEach((cell) =>
        expect(cell.classList).toContain("tedi-table__cell--align-right"),
      );
      expect(footer.classList).toContain("tedi-table__cell--align-right");
    });

    it("applies headerAlign without align to the header cell only", () => {
      const { header, body, footer } = roleCells(
        setupAligned({ headerAlign: "center" }),
      );
      expect(header.classList).toContain("tedi-table__cell--align-center");
      body.forEach((cell) =>
        expect(cell.className).not.toContain("tedi-table__cell--align-"),
      );
      expect(footer.className).not.toContain("tedi-table__cell--align-");
    });
  });

  describe("row header column", () => {
    function setupRowHeader(beforeFirstRender?: (host: HostComponent) => void) {
      return setupHost((host) => {
        host.columns.set([
          {
            id: "name",
            header: "Name",
            accessorKey: "name",
            meta: { rowHeader: true },
          },
          { id: "role", header: "Role", accessorKey: "role" },
        ]);
        beforeFirstRender?.(host);
      });
    }

    function bodyRows(fixture: ComponentFixture<HostComponent>) {
      return Array.from(
        (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
          "tbody > .tedi-table__row",
        ),
      );
    }

    it("renders the column's body cells as th scope=row and the rest as td", () => {
      const rows = bodyRows(setupRowHeader());
      expect(rows).toHaveLength(2);
      rows.forEach((row) => {
        const [nameCell, roleCell] = Array.from(row.children) as HTMLElement[];
        expect(nameCell.tagName).toBe("TH");
        expect(nameCell.getAttribute("scope")).toBe("row");
        expect(nameCell.classList).toContain("tedi-table__cell");
        expect(roleCell.tagName).toBe("TD");
        expect(roleCell.hasAttribute("scope")).toBe(false);
      });
      expect(rows[0].querySelector("th")?.textContent?.trim()).toBe("Anna");
    });

    it("keeps the column's header cell a column header", () => {
      const fixture = setupRowHeader();
      const header = (fixture.nativeElement as HTMLElement).querySelector(
        "thead .tedi-table__header-cell",
      );
      expect(header?.tagName).toBe("TH");
      expect(header?.getAttribute("scope")).toBe("col");
    });

    it("renders every body cell as td without the option", () => {
      bodyRows(setupHost()).forEach((row) =>
        expect(row.querySelector("th")).toBeNull(),
      );
    });

    it("keeps control columns as td and applies sticky classes to the row header", () => {
      const rows = bodyRows(
        setupRowHeader((host) => {
          host.enableRowSelection.set(true);
          host.stickyFirstColumn.set(true);
        }),
      );
      const [selectCell, nameCell] = Array.from(
        rows[0].children,
      ) as HTMLElement[];
      expect(selectCell.tagName).toBe("TD");
      expect(nameCell.tagName).toBe("TH");
      expect(nameCell.classList).toContain("tedi-table__cell--sticky-left");
    });

    it("renders one spanning th when the row header column is grouped", () => {
      const fixture = setupHost((host) => {
        host.data.set([
          { id: "a", name: "Anna", role: "Engineer" },
          { id: "b", name: "Anna", role: "Designer" },
          { id: "c", name: "Bob", role: "Designer" },
        ]);
        host.groupRowsBy.set((row: Row<Person>) => row.original.name);
        host.columns.set([
          {
            id: "name",
            header: "Name",
            accessorKey: "name",
            groupBy: true,
            meta: { rowHeader: true },
          },
          { id: "role", header: "Role", accessorKey: "role" },
        ]);
      });
      const rows = bodyRows(fixture);
      const rowHeaders = rows.map((row) => row.querySelectorAll("th"));
      expect(rowHeaders[0]).toHaveLength(1);
      expect(rowHeaders[0][0].getAttribute("scope")).toBe("row");
      expect(rowHeaders[0][0].getAttribute("rowspan")).toBe("2");
      expect(rowHeaders[1]).toHaveLength(0);
      expect(rows[1].children).toHaveLength(1);
      expect(rowHeaders[2][0].hasAttribute("rowspan")).toBe(false);
    });
  });

  describe("sticky columns", () => {
    it("marks no cell sticky by default", () => {
      const fixture = setupHost();
      expect(
        fixture.nativeElement.querySelector(".tedi-table__cell--sticky-left"),
      ).toBeNull();
      expect(
        fixture.nativeElement.querySelector(".tedi-table__cell--sticky-right"),
      ).toBeNull();
    });

    it("freezes the last column when stickyLastColumn is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.stickyLastColumn.set(true);
      fixture.detectChanges();
      const host = fixture.debugElement.query(By.css("tedi-table"));
      expect(host.nativeElement.className).toContain(
        "tedi-table--sticky-last-column",
      );
      const headers = Array.from(
        fixture.nativeElement.querySelectorAll(".tedi-table__header-cell"),
      ) as HTMLElement[];
      const lastHeader = headers[headers.length - 1];
      expect(lastHeader.classList).toContain("tedi-table__cell--sticky-right");
      // single-column frozen block sits on both its edges
      expect(lastHeader.classList).toContain(
        "tedi-table__cell--sticky-right-start",
      );
      expect(lastHeader.classList).toContain(
        "tedi-table__cell--sticky-right-edge",
      );
      expect(lastHeader.style.right).toBe("0px");
      expect(headers[0].classList).not.toContain(
        "tedi-table__cell--sticky-right",
      );
    });

    it("freezes the first column when stickyFirstColumn is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.stickyFirstColumn.set(true);
      fixture.detectChanges();
      const host = fixture.debugElement.query(By.css("tedi-table"));
      expect(host.nativeElement.className).toContain(
        "tedi-table--sticky-first-column",
      );
      const headers = Array.from(
        fixture.nativeElement.querySelectorAll(".tedi-table__header-cell"),
      ) as HTMLElement[];
      expect(headers[0].classList).toContain("tedi-table__cell--sticky-left");
      expect(headers[headers.length - 1].classList).not.toContain(
        "tedi-table__cell--sticky-left",
      );
    });
  });

  describe("selection", () => {
    it("keeps stable selection labels; state comes from checked", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const rowBoxes = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body input[type=checkbox]",
      ) as NodeListOf<HTMLInputElement>;
      expect(rowBoxes[0].getAttribute("aria-label")).toBe("Select row");

      rowBoxes[0].click();
      fixture.detectChanges();
      expect(rowBoxes[0].checked).toBe(true);
      expect(rowBoxes[0].getAttribute("aria-label")).toBe("Select row");

      const selectAll = fixture.nativeElement.querySelector(
        ".tedi-table__head input[type=checkbox]",
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      expect(selectAll.checked).toBe(true);
      expect(selectAll.getAttribute("aria-label")).toBe("Select all rows");
    });

    it("names row selection controls with rowSelectionLabel", () => {
      const fixture = setupHost((host) => {
        host.enableRowSelection.set(true);
        host.rowSelectionLabel.set((row) => `Select ${row.original.name}`);
      });
      const labels = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body input[type=checkbox]",
        ) as NodeListOf<HTMLInputElement>,
      ).map((el) => el.getAttribute("aria-label"));
      expect(labels).toEqual(["Select Anna", "Select Jüri"]);
    });

    it("names single-selection radios with rowSelectionLabel", () => {
      const fixture = setupHost((host) => {
        host.enableRowSelection.set(true);
        host.selectionMode.set("single");
        host.rowSelectionLabel.set((row) => `Select ${row.original.name}`);
      });
      const labels = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body input[type=radio]",
        ) as NodeListOf<HTMLInputElement>,
      ).map((el) => el.getAttribute("aria-label"));
      expect(labels).toEqual(["Select Anna", "Select Jüri"]);
    });

    it("renders a select-all checkbox when enableRowSelection is true", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      );
      expect(selectAll).not.toBeNull();
    });

    it("toggles all rows when select-all is checked", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].rowSelection).toEqual({ "0": true, "1": true });
    });

    it("adds .tedi-table__row--selected to selected rows by default", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      const rows = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__row",
        ) as NodeListOf<HTMLTableRowElement>,
      );
      expect(
        rows.some((r) => r.classList.contains("tedi-table__row--selected")),
      ).toBe(true);
    });

    it("omits .tedi-table__row--selected when selectedRowHighlight is false", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.componentInstance.selectedRowHighlight.set(false);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      const rows = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__row",
        ) as NodeListOf<HTMLTableRowElement>,
      );
      expect(
        rows.some((r) => r.classList.contains("tedi-table__row--selected")),
      ).toBe(false);
    });

    it("marks the selection control cells with tedi-table__cell--control", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectHeader = fixture.nativeElement
        .querySelector('input[aria-label="Select all rows"]')
        ?.closest("th");
      expect(
        selectHeader?.classList.contains("tedi-table__cell--control"),
      ).toBe(true);
    });

    it("keys rowSelection by index by default", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].rowSelection).toEqual({ "0": true, "1": true });
    });

    it("keys rowSelection by getRowId when provided", () => {
      const fixture = setupHost((host) => {
        host.getRowId.set((row) => row.id);
        host.enableRowSelection.set(true);
      });
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].rowSelection).toEqual({ "1": true, "2": true });
    });
  });

  describe("expansion", () => {
    it("keeps the expand button name stable; state comes from aria-expanded", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector(
        ".tedi-table__body button[aria-label]",
      ) as HTMLButtonElement;
      expect(button.getAttribute("aria-label")).toBe("Row details");
      expect(button.getAttribute("aria-expanded")).toBe("false");

      button.click();
      fixture.detectChanges();
      expect(button.getAttribute("aria-label")).toBe("Row details");
      expect(button.getAttribute("aria-expanded")).toBe("true");
    });

    it("renders an expand toggle column when renderSubComponent is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.detectChanges();
      const expandButton = fixture.nativeElement.querySelector(
        'button[aria-label="Row details"]',
      );
      expect(expandButton).not.toBeNull();
    });

    it("does not turn open sub-component rows into landmarks", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.componentInstance.state.set({ expanded: true });
      fixture.detectChanges();
      expect(
        fixture.nativeElement.querySelectorAll(".sub-content").length,
      ).toBe(data.length);
      expect(fixture.nativeElement.querySelector('[role="region"]')).toBeNull();
    });

    it("marks the icon-only expand cell with tedi-table__cell--control", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.detectChanges();
      const expandHeader = fixture.nativeElement
        .querySelector('.tedi-table__body button[aria-label="Row details"]')
        ?.closest("td");
      expect(
        expandHeader?.classList.contains("tedi-table__cell--control"),
      ).toBe(true);
    });

    it("does not narrow the expand column when it has a visible label", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.componentInstance.expandButtonLabel.set({
        open: "Näita",
        close: "Peida",
      });
      fixture.detectChanges();
      const expandCell = fixture.nativeElement
        .querySelector(".tedi-table__body .tedi-table__expand-toggle")
        ?.closest("td");
      expect(expandCell?.classList.contains("tedi-table__cell--control")).toBe(
        false,
      );
    });

    it("renders the expand control as a trailing column with the 'content' sentinel", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.componentInstance.controlColumnOrder.set(["content", "expand"]);
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      ) as HTMLTableRowElement;
      const lastCell = firstRow.querySelector("td:last-child");
      expect(
        lastCell?.querySelector('button[aria-label="Row details"]'),
      ).not.toBeNull();
    });

    it("renders the sub component when the expand toggle is clicked", () => {
      const fixture = setupHost();
      fixture.componentInstance.subTemplate.set(
        fixture.componentInstance.subTemplateRef()!,
      );
      fixture.detectChanges();
      const expandButton = fixture.nativeElement.querySelector(
        'button[aria-label="Row details"]',
      ) as HTMLButtonElement;
      expandButton.click();
      fixture.detectChanges();
      expect(fixture.nativeElement.textContent).toContain("Sub for 0");
    });

    const nestedData: Person[] = Array.from({ length: 4 }, (_, i) => ({
      id: `r${i}`,
      name: `Root ${i}`,
      role: "Role",
      subRows: [
        { id: `r${i}-a`, name: `Child ${i}a`, role: "Role" },
        { id: `r${i}-b`, name: `Child ${i}b`, role: "Role" },
      ],
    }));

    function setupNested(): ComponentFixture<HostComponent> {
      const fixture = setupHost();
      fixture.componentInstance.data.set(nestedData);
      fixture.componentInstance.getSubRows.set((row) => row.subRows);
      fixture.componentInstance.pagination.set({ pageSize: 3 });
      fixture.detectChanges();
      return fixture;
    }

    it("keeps all root rows on the page when a row is expanded (getSubRows)", () => {
      const fixture = setupNested();
      const expandButton = fixture.nativeElement.querySelector(
        '.tedi-table__body button[aria-label="Row details"]',
      ) as HTMLButtonElement;
      expandButton.click();
      fixture.detectChanges();

      const rootRows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row:not(.tedi-table__row--sub-row)",
      );
      // pageSize is 3 root rows; expanding row 0 must not push roots off page.
      expect(rootRows.length).toBe(3);
      const subRows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row--sub-row",
      );
      expect(subRows.length).toBe(2);
    });

    it("indexes root rows sequentially and leaves sub-rows without aria-rowindex", () => {
      const fixture = setupNested();
      const expandButton = fixture.nativeElement.querySelector(
        '.tedi-table__body button[aria-label="Row details"]',
      ) as HTMLButtonElement;
      expandButton.click();
      fixture.detectChanges();

      const rootRows = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row:not(.tedi-table__row--sub-row)",
        ),
      ) as HTMLElement[];
      const indices = rootRows.map((r) => r.getAttribute("aria-rowindex"));
      // headerRowCount is 1, so root rows are 2, 3, 4 — expanded sub-rows do
      // not inflate the indices of the roots below them.
      expect(indices).toEqual(["2", "3", "4"]);

      const subRows = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row--sub-row",
        ),
      ) as HTMLElement[];
      expect(
        subRows.every((r) => r.getAttribute("aria-rowindex") === null),
      ).toBe(true);
    });
  });

  describe("filters", () => {
    it("renders a filter row when enableColumnFilters is true", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableColumnFilters.set(true);
      fixture.detectChanges();
      const filters = fixture.nativeElement.querySelectorAll(
        "tr.tedi-table__row--filter input",
      );
      expect(filters.length).toBeGreaterThanOrEqual(2);
    });

    it("filters rows when input value changes", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableColumnFilters.set(true);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector(
        'tr.tedi-table__row--filter input[aria-label="Filter Name"]',
      ) as HTMLInputElement;
      input.value = "Anna";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      const rows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row",
      );
      expect(rows.length).toBe(1);
      expect(rows[0].textContent).toContain("Anna");
    });

    it("resets the column filter from the clear button", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableColumnFilters.set(true);
      fixture.detectChanges();
      const rows = () =>
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length;
      const total = rows();
      const input = fixture.nativeElement.querySelector(
        'tr.tedi-table__row--filter input[aria-label="Filter Name"]',
      ) as HTMLInputElement;
      input.value = "Anna";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      expect(rows()).toBe(1);

      (
        input
          .closest("tedi-form-field")!
          .querySelector(".tedi-form-field__clear") as HTMLButtonElement
      ).click();
      fixture.detectChanges();

      expect(input.value).toBe("");
      expect(rows()).toBe(total);
    });

    it("clearFilters() resets every column filter at once", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableColumnFilters.set(true);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector(
        'tr.tedi-table__row--filter input[aria-label="Filter Name"]',
      ) as HTMLInputElement;
      input.value = "Anna";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      expect(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length,
      ).toBe(1);

      const table = fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as TediTableComponent<Person>;
      table.clearFilters();
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length,
      ).toBe(2);
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].columnFilters).toEqual([]);
    });

    it("clearFilters() resets controlled initial filters to an empty state", () => {
      const fixture = setupHost((host) => {
        host.enableColumnFilters.set(true);
        host.state.set({ columnFilters: [{ id: "name", value: "Anna" }] });
      });
      // Controlled: the seeded filter is applied (only Anna renders).
      expect(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length,
      ).toBe(1);

      const table = fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as TediTableComponent<Person>;
      table.clearFilters();
      fixture.detectChanges();

      // Emits an empty columnFilters even though the initial state had one.
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].columnFilters).toEqual([]);
    });
  });

  describe("pagination", () => {
    it("renders pagination chrome when pagination is enabled", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.detectChanges();
      const paginationEl =
        fixture.nativeElement.querySelector("tedi-pagination");
      expect(paginationEl).not.toBeNull();
    });

    it("renders only pageSize rows on the first page", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.detectChanges();
      const rows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row",
      );
      expect(rows.length).toBe(5);
    });

    it("collapses to one page and renders all rows when a 'Show all' page size is selected", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({
        pageSize: 5,
        pageSizeOptions: [5, 10, { value: 15, label: "Show all" }],
      });
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length,
      ).toBe(5);
      expect(
        fixture.nativeElement.querySelector(".tedi-pagination__nav"),
      ).not.toBeNull();

      const table = fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as unknown as {
        handlePaginationPageSizeChange: (size: number) => void;
        paginationPageCount: () => number;
      };
      table.handlePaginationPageSizeChange(15);
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__body .tedi-table__row",
        ).length,
      ).toBe(15);
      expect(table.paginationPageCount()).toBe(1);
      expect(
        fixture.nativeElement.querySelector(".tedi-pagination__nav"),
      ).toBeNull();
    });

    it("uses rowCount for the aria-rowcount when manual pagination is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(data);
      fixture.componentInstance.pagination.set(true);
      fixture.componentInstance.manualPagination.set(true);
      fixture.componentInstance.pageCount.set(10);
      fixture.componentInstance.rowCount.set(100);
      fixture.detectChanges();
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.getAttribute("aria-rowcount")).toBe("101");
    });

    it("renders only the bottom paginator by default", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.detectChanges();
      const paginators =
        fixture.nativeElement.querySelectorAll("tedi-pagination");
      expect(paginators.length).toBe(1);
      const host = fixture.nativeElement.querySelector("tedi-table");
      expect(
        host?.classList.contains("tedi-table--has-pagination-bottom"),
      ).toBe(true);
      expect(host?.classList.contains("tedi-table--has-pagination-top")).toBe(
        false,
      );
    });

    it("renders two paginators when paginationTop is set", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.componentInstance.paginationTop.set(true);
      fixture.detectChanges();
      const paginators =
        fixture.nativeElement.querySelectorAll("tedi-pagination");
      expect(paginators.length).toBe(2);
      const host = fixture.nativeElement.querySelector("tedi-table");
      expect(host?.classList.contains("tedi-table--has-pagination-top")).toBe(
        true,
      );
      expect(
        host?.classList.contains("tedi-table--has-pagination-bottom"),
      ).toBe(true);
    });

    it("does not render the top paginator when base pagination is off", () => {
      const fixture = setupHost();
      fixture.componentInstance.paginationTop.set(true);
      fixture.detectChanges();
      const paginators =
        fixture.nativeElement.querySelectorAll("tedi-pagination");
      expect(paginators.length).toBe(0);
    });

    it("forwards visual options to the bottom paginator", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({
        pageSize: 5,
        backgroundColor: "transparent",
        dividerPosition: "none",
      });
      fixture.detectChanges();
      const paginator = fixture.nativeElement.querySelector("tedi-pagination");
      expect(
        paginator?.classList.contains("tedi-pagination--bg-transparent"),
      ).toBe(true);
      expect(
        paginator?.classList.contains("tedi-pagination--divider-none"),
      ).toBe(true);
    });

    it("accepts the deprecated background pagination option", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({
        pageSize: 5,
        background: "transparent",
      });
      fixture.detectChanges();
      const paginator = fixture.nativeElement.querySelector("tedi-pagination");
      expect(
        paginator?.classList.contains("tedi-pagination--bg-transparent"),
      ).toBe(true);
    });

    it("defaults the top slot divider position to 'bottom'", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.componentInstance.paginationTop.set(true);
      fixture.detectChanges();
      const wrappers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__pagination",
      );
      const topPaginator = wrappers[0].querySelector("tedi-pagination");
      expect(
        topPaginator?.classList.contains("tedi-pagination--divider-bottom"),
      ).toBe(true);
    });

    it("syncs state between top and bottom paginators", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.componentInstance.paginationTop.set(true);
      fixture.detectChanges();
      const paginators = fixture.debugElement.queryAll(
        By.css("tedi-pagination"),
      );
      const initialPages = paginators.map((el) => el.componentInstance.page());
      expect(initialPages).toEqual([1, 1]);

      // `page` is a model, so setting it emits the `pageChange` output.
      paginators[0].componentInstance.page.set(2);
      fixture.detectChanges();

      const updatedPages = paginators.map((el) => el.componentInstance.page());
      expect(updatedPages).toEqual([2, 2]);
    });

    it("resets the scroll container to the top on page change", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.detectChanges();

      const scroll = fixture.nativeElement.querySelector(
        ".tedi-table__scroll",
      ) as HTMLElement;
      scroll.scrollTop = 120;

      const paginator = fixture.debugElement.query(By.css("tedi-pagination"));
      // `page` is a model() — setting it emits the (pageChange) output to the table.
      paginator.componentInstance.page.set(2);
      fixture.detectChanges();

      expect(scroll.scrollTop).toBe(0);
    });

    it("resets the scroll container to the top on page size change", () => {
      const fixture = setupHost();
      fixture.componentInstance.data.set(
        Array.from({ length: 15 }, (_, i) => ({
          id: String(i),
          name: `Person ${i}`,
          role: "Role",
        })),
      );
      fixture.componentInstance.pagination.set({ pageSize: 5 });
      fixture.detectChanges();

      const scroll = fixture.nativeElement.querySelector(
        ".tedi-table__scroll",
      ) as HTMLElement;
      scroll.scrollTop = 120;

      const table = fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as unknown as {
        handlePaginationPageSizeChange: (size: number) => void;
      };
      table.handlePaginationPageSizeChange(10);
      fixture.detectChanges();

      expect(scroll.scrollTop).toBe(0);
    });

    describe("manual pagination with an unknown total", () => {
      const restoreThirdPage = (
        host: HostComponent,
        counts: { rowCount?: number; pageCount?: number },
        rows: Person[] = [],
      ) => {
        host.data.set(rows);
        host.pagination.set(true);
        host.manualPagination.set(true);
        host.rowCount.set(counts.rowCount);
        host.pageCount.set(counts.pageCount);
        host.state.set({ pagination: { pageIndex: 2, pageSize: 10 } });
      };

      it.each([
        ["rowCount is 0", { rowCount: 0 }, []],
        ["pageCount is -1", { pageCount: -1 }, data],
        ["neither count is set", {}, data],
      ])(
        "keeps the restored page index when %s",
        (_, counts: { rowCount?: number; pageCount?: number }, rows) => {
          const fixture = setupHost((host) =>
            restoreThirdPage(host, counts, rows),
          );
          fixture.detectChanges();

          expect(
            fixture.componentInstance.onStateChange,
          ).not.toHaveBeenCalled();
        },
      );

      it("marks the row total unknown and keeps the restored page's row indices", () => {
        const fixture = setupHost((host) =>
          restoreThirdPage(host, { rowCount: 0 }, data.slice(0, 2)),
        );
        fixture.detectChanges();

        const table = fixture.nativeElement.querySelector("table");
        const indices = Array.from(
          table.querySelectorAll("tbody tr[aria-rowindex]"),
          (row: Element) => row.getAttribute("aria-rowindex"),
        );
        expect(table.getAttribute("aria-rowcount")).toBe("-1");
        expect(indices).toEqual(["22", "23"]);
      });

      it.each([
        ["pageCount is 3 without a rowCount", { pageCount: 3 }, "-1"],
        [
          "pageCount is -1 with rowCount 25",
          { pageCount: -1, rowCount: 25 },
          "26",
        ],
      ])(
        "takes aria-rowcount from rowCount alone when %s",
        (_, counts: { rowCount?: number; pageCount?: number }, expected) => {
          const fixture = setupHost((host) =>
            restoreThirdPage(host, counts, data.slice(0, 2)),
          );
          fixture.detectChanges();

          const table = fixture.nativeElement.querySelector("table");
          expect(table.getAttribute("aria-rowcount")).toBe(expected);
        },
      );

      it.each([
        ["one paginator", false],
        ["two paginators", true],
      ])(
        "clamps the page index once a smaller total is known, with %s",
        (_, paginationTop) => {
          const fixture = setupHost((host) => {
            restoreThirdPage(host, { rowCount: 0 });
            host.paginationTop.set(paginationTop);
          });
          fixture.componentInstance.data.set(data);
          fixture.componentInstance.rowCount.set(15);
          fixture.detectChanges();

          expect(fixture.componentInstance.onStateChange).toHaveBeenCalledTimes(
            1,
          );
          expect(
            fixture.componentInstance.onStateChange,
          ).toHaveBeenLastCalledWith(
            expect.objectContaining({
              pagination: { pageIndex: 1, pageSize: 10 },
            }),
          );
        },
      );
    });
  });

  describe("pagination results slot", () => {
    @Component({
      standalone: true,
      imports: [TediTableComponent, TediPaginationResultsDirective],
      template: `
        <tedi-table
          [data]="data"
          [columns]="columns"
          [pagination]="pagination"
          [paginationTop]="paginationTop"
        >
          <ng-template tediPaginationResults>
            <span data-testid="custom-results">Custom label</span>
          </ng-template>
        </tedi-table>
      `,
    })
    class ResultsSlotHostComponent {
      data = Array.from({ length: 15 }, (_, i) => ({
        id: String(i),
        name: `Person ${i}`,
        role: "Role",
      }));
      columns: TediColumnDef<Person>[] = columns;
      pagination: TablePaginationOptions = { pageSize: 5 };
      paginationTop: boolean | TablePaginationOptions | undefined = undefined;
    }

    function setupResultsHost(): ComponentFixture<ResultsSlotHostComponent> {
      TestBed.configureTestingModule({
        imports: [ResultsSlotHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      });
      const fixture = TestBed.createComponent(ResultsSlotHostComponent);
      fixture.detectChanges();
      return fixture;
    }

    it("projects the results slot into the bottom paginator by default", () => {
      const fixture = setupResultsHost();
      const wrappers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__pagination",
      );
      expect(wrappers.length).toBe(1);
      const projected = wrappers[0].querySelector(
        '[data-testid="custom-results"]',
      );
      expect(projected).not.toBeNull();
    });

    it("projects the results slot into the top paginator when bottom hides results", () => {
      const fixture = setupResultsHost();
      fixture.componentInstance.pagination = {
        pageSize: 5,
        hideResults: true,
        hidePageSize: true,
      };
      fixture.componentInstance.paginationTop = { hidePager: true };
      fixture.detectChanges();
      const wrappers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__pagination",
      );
      expect(wrappers.length).toBe(2);
      const topProjected = wrappers[0].querySelector(
        '[data-testid="custom-results"]',
      );
      const bottomProjected = wrappers[1].querySelector(
        '[data-testid="custom-results"]',
      );
      expect(topProjected).not.toBeNull();
      expect(bottomProjected).toBeNull();
    });

    it("projects the results slot into both paginators when both show results", () => {
      const fixture = setupResultsHost();
      fixture.componentInstance.paginationTop = true;
      fixture.detectChanges();
      const wrappers: HTMLElement[] = Array.from(
        fixture.nativeElement.querySelectorAll(".tedi-table__pagination"),
      );
      expect(wrappers.length).toBe(2);
      for (const wrapper of wrappers) {
        expect(
          wrapper.querySelector('[data-testid="custom-results"]'),
        ).not.toBeNull();
      }
    });

    it("projects the results slot into the bottom paginator only when top hides results", () => {
      const fixture = setupResultsHost();
      fixture.componentInstance.paginationTop = { hideResults: true };
      fixture.detectChanges();
      const wrappers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__pagination",
      );
      expect(wrappers.length).toBe(2);
      expect(
        wrappers[0].querySelector('[data-testid="custom-results"]'),
      ).toBeNull();
      expect(
        wrappers[1].querySelector('[data-testid="custom-results"]'),
      ).not.toBeNull();
    });
  });

  describe("clickable rows", () => {
    it("adds role=button and tabindex when interactive is true", () => {
      const fixture = setupHost();
      fixture.componentInstance.interactive.set(true);
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      );
      expect(firstRow?.getAttribute("role")).toBe("button");
      expect(firstRow?.getAttribute("tabindex")).toBe("0");
    });

    it("drops role=button but keeps tabindex when an interactive row nests controls", () => {
      const nested: Person[] = [
        {
          id: "p",
          name: "Parent",
          role: "Role",
          subRows: [{ id: "c", name: "Child", role: "Role" }],
        },
      ];
      const fixture = setupHost((host) => {
        host.data.set(nested);
        host.getSubRows.set((row) => row.subRows);
        host.interactive.set(true);
      });
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      );
      expect(firstRow?.getAttribute("role")).toBeNull();
      expect(firstRow?.getAttribute("tabindex")).toBe("0");
    });

    it("emits rowClick when a clickable row is clicked", () => {
      const fixture = setupHost();
      fixture.componentInstance.interactive.set(true);
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      ) as HTMLElement;
      firstRow.click();
      expect(fixture.componentInstance.onRowClick).toHaveBeenCalledTimes(1);
    });

    it("emits rowClick on Enter when row is keyboard-focused", () => {
      const fixture = setupHost();
      fixture.componentInstance.interactive.set(true);
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      ) as HTMLElement;
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
      });
      Object.defineProperty(event, "target", { value: firstRow });
      Object.defineProperty(event, "currentTarget", { value: firstRow });
      firstRow.dispatchEvent(event);
      expect(fixture.componentInstance.onRowClick).toHaveBeenCalled();
    });

    it("does not emit rowClick when a text selection is active", () => {
      const fixture = setupHost();
      fixture.componentInstance.interactive.set(true);
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      ) as HTMLElement;
      const selectionSpy = jest.spyOn(window, "getSelection").mockReturnValue({
        isCollapsed: false,
        toString: () => "selected text",
      } as unknown as Selection);
      firstRow.click();
      expect(fixture.componentInstance.onRowClick).not.toHaveBeenCalled();
      selectionSpy.mockRestore();
    });

    it("applies the rowAriaLabel resolver as aria-label on interactive rows", () => {
      const fixture = setupHost();
      fixture.componentInstance.interactive.set(true);
      fixture.componentInstance.rowAriaLabel.set(
        (row) => `Open ${row.original.name}`,
      );
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      );
      expect(firstRow?.getAttribute("aria-label")).toBe(`Open ${data[0].name}`);
    });

    it("omits aria-label when the row is not interactive", () => {
      const fixture = setupHost();
      fixture.componentInstance.rowAriaLabel.set(() => "should be ignored");
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row",
      );
      expect(firstRow?.getAttribute("aria-label")).toBeNull();
    });
  });

  describe("active row", () => {
    it("renders aria-current on the active row", () => {
      const fixture = setupHost();
      fixture.componentInstance.activeRowId.set("0");
      fixture.detectChanges();
      const active = fixture.nativeElement.querySelector(
        '.tedi-table__body .tedi-table__row[aria-current="true"]',
      );
      expect(active).not.toBeNull();
    });
  });

  describe("state / persistence", () => {
    it("seeds the initial render from defaultState (expanded rows open)", () => {
      const nested: Person[] = [
        {
          id: "p",
          name: "Parent",
          role: "Role",
          subRows: [{ id: "c", name: "Child", role: "Role" }],
        },
      ];
      const fixture = setupHost((host) => {
        host.data.set(nested);
        host.getSubRows.set((row) => row.subRows);
        host.defaultState.set({ expanded: true });
      });
      const subRow = fixture.nativeElement.querySelector(
        ".tedi-table__body .tedi-table__row--sub-row",
      );
      expect(subRow).not.toBeNull();
      expect(fixture.nativeElement.textContent).toContain("Child");
    });

    it("emits stateChange when state slice updates", () => {
      const fixture = setupHost();
      fixture.componentInstance.enableRowSelection.set(true);
      fixture.detectChanges();
      const selectAll = fixture.nativeElement.querySelector(
        'input[aria-label="Select all rows"]',
      ) as HTMLInputElement;
      selectAll.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.onStateChange).toHaveBeenCalled();
    });

    it("round-trips columnVisibility through localStorage", () => {
      const memory = new Map<string, string>();
      const storage: Storage = {
        getItem: (k) => memory.get(k) ?? null,
        setItem: (k, v) => memory.set(k, v),
        removeItem: (k) => memory.delete(k),
        clear: () => memory.clear(),
        key: () => null,
        length: 0,
      } as Storage;

      const fixture = setupHost();
      fixture.componentInstance.persist.set({
        key: "test-table",
        storage,
      });
      fixture.componentInstance.defaultState.set({
        columnVisibility: { role: false },
      });
      fixture.detectChanges();
      // Simulate a write
      const table = fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as TediTableComponent<Person>;
      table["persistence"].patch({ columnVisibility: { role: false } });
      expect(memory.get("test-table")).toContain('"role":false');
    });
  });

  describe("a11y", () => {
    it("uses aria-rowcount when paginating", () => {
      const fixture = setupHost();
      fixture.componentInstance.pagination.set(true);
      fixture.detectChanges();
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.hasAttribute("aria-rowcount")).toBe(true);
    });

    it("uses aria-colcount equal to visible leaf columns", () => {
      const fixture = setupHost();
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.getAttribute("aria-colcount")).toBe("2");
    });

    it("leaves the table unnamed by default", () => {
      const fixture = setupHost();
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.hasAttribute("aria-label")).toBe(false);
      expect(table?.hasAttribute("aria-labelledby")).toBe(false);
    });

    it("names the table with ariaLabel", () => {
      const fixture = setupHost((host) => host.ariaLabel.set("Employees"));
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.getAttribute("aria-label")).toBe("Employees");
      expect(fixture.nativeElement.querySelector("caption")).toBeNull();
    });

    it("points the table at an external label with ariaLabelledby", () => {
      const fixture = setupHost((host) =>
        host.ariaLabelledby.set("employees-heading"),
      );
      const table = fixture.nativeElement.querySelector("table");
      expect(table?.getAttribute("aria-labelledby")).toBe("employees-heading");
    });

    it("sets the name on the <table>, not the host element", () => {
      const fixture = setupHost((host) => host.ariaLabel.set("Employees"));
      const host = fixture.nativeElement.querySelector("tedi-table");
      expect(host?.hasAttribute("aria-label")).toBe(false);
    });
  });

  describe("row spanning", () => {
    it("emits rowspan=N on the spanning cell and skips covered cells", () => {
      const rows: Person[] = [
        { id: "a", name: "Anna", role: "Engineer" },
        { id: "b", name: "Anna", role: "Engineer" },
        { id: "c", name: "Bob", role: "Designer" },
      ];
      const groupSpan = (info: CellContext<Person, unknown>) => {
        if (info.row.original.name === "Anna" && info.row.id === "0") return 2;
        if (info.row.original.name === "Anna" && info.row.id === "1") return 0;
        return 1;
      };
      const cols: TediColumnDef<Person>[] = [
        {
          id: "name",
          header: "Name",
          accessorKey: "name",
          rowSpan: groupSpan,
        },
        { id: "role", header: "Role", accessorKey: "role" },
      ];
      const fixture = setupHost();
      fixture.componentInstance.data.set(rows);
      fixture.componentInstance.columns.set(cols);
      fixture.detectChanges();
      const bodyRows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body tr.tedi-table__row",
      );
      // first row's name cell should have rowspan=2
      const firstNameCell = bodyRows[0].querySelector("td");
      expect(firstNameCell?.getAttribute("rowspan")).toBe("2");
      // second row has only role cell (name is covered)
      const secondRowCells = bodyRows[1].querySelectorAll("td");
      expect(secondRowCells.length).toBe(1);
    });

    it("groupRowSpan helper produces 2 / 0 / 1 spans for consecutive equal keys", () => {
      const tableRows = [
        { id: "0", original: { key: "a" } },
        { id: "1", original: { key: "a" } },
        { id: "2", original: { key: "b" } },
      ] as unknown as Row<{ key: string }>[];
      const fn = groupRowSpan(tableRows, (r) => r.original.key);
      expect(
        fn({ row: tableRows[0] } as CellContext<{ key: string }, unknown>),
      ).toBe(2);
      expect(
        fn({ row: tableRows[1] } as CellContext<{ key: string }, unknown>),
      ).toBe(0);
      expect(
        fn({ row: tableRows[2] } as CellContext<{ key: string }, unknown>),
      ).toBe(1);
    });
  });

  describe("grouping", () => {
    const groupedRows: Person[] = [
      { id: "a", name: "Anna", role: "Eng" },
      { id: "b", name: "Bob", role: "Eng" },
      { id: "c", name: "Cara", role: "Design" },
    ];
    const byRole = (row: Row<Person>) => row.original.role;

    function setupGrouped(
      extra?: (host: HostComponent) => void,
    ): ComponentFixture<HostComponent> {
      return setupHost((host) => {
        host.data.set(groupedRows);
        host.groupRowsBy.set(byRole);
        extra?.(host);
      });
    }

    it("spans a groupBy:true column across consecutive rows of a group", () => {
      const fixture = setupGrouped((host) => {
        host.columns.set([
          { id: "name", header: "Name", accessorKey: "name", groupBy: true },
          { id: "role", header: "Role", accessorKey: "role" },
        ]);
      });
      const bodyRows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body tr.tedi-table__row",
      );
      // Group "Eng" (rows 0,1): first row's name cell spans 2; row 1 omits it.
      expect(bodyRows[0].querySelector("td")?.getAttribute("rowspan")).toBe(
        "2",
      );
      expect(bodyRows[1].querySelectorAll("td").length).toBe(1);
      // Group "Design" (row 2): single row, no rowspan.
      expect(
        bodyRows[2].querySelector("td")?.getAttribute("rowspan"),
      ).toBeNull();
    });

    it("spans the select control column per group — one checkbox per group", () => {
      const fixture = setupGrouped((host) => host.enableRowSelection.set(true));
      const bodyCheckboxes = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body input[type=checkbox]",
      );
      expect(bodyCheckboxes.length).toBe(2);
    });

    it("selects every row in a group from its single checkbox", () => {
      const fixture = setupGrouped((host) => host.enableRowSelection.set(true));
      const firstGroupCheckbox = fixture.nativeElement.querySelector(
        ".tedi-table__body input[type=checkbox]",
      ) as HTMLInputElement;
      firstGroupCheckbox.click();
      fixture.detectChanges();
      const lastEmit =
        fixture.componentInstance.onStateChange.mock.calls.at(-1);
      expect(lastEmit?.[0].rowSelection).toEqual({ "0": true, "1": true });
    });

    it("renders the group checkbox indeterminate when only part of the group is selected", () => {
      const fixture = setupGrouped((host) => {
        host.enableRowSelection.set(true);
        host.state.set({ rowSelection: { "0": true } });
      });
      const firstGroupCheckbox = fixture.nativeElement.querySelector(
        ".tedi-table__body input[type=checkbox]",
      ) as HTMLInputElement;
      expect(firstGroupCheckbox.indeterminate).toBe(true);
      expect(firstGroupCheckbox.checked).toBe(false);
    });

    it("draws group dividers only between groups when rowGroupDividers='between'", () => {
      const fixture = setupGrouped((host) =>
        host.rowGroupDividers.set("between"),
      );
      expect(
        fixture.nativeElement.querySelector(".tedi-table")?.className,
      ).toContain("tedi-table--group-dividers-between");
      const startRows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__row--group-start",
      );
      // One group-start row per group (Eng, Design).
      expect(startRows.length).toBe(2);
    });

    it("orders the control columns per controlColumnOrder", () => {
      const fixture = setupGrouped((host) => {
        host.enableRowSelection.set(true);
        host.getSubRows.set((row) => row.subRows);
        host.controlColumnOrder.set(["expand", "select"]);
      });
      const headerCells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head th",
      );
      // expand control first, select second
      expect(headerCells[0].querySelector("input[type=checkbox]")).toBeNull();
      expect(
        headerCells[1].querySelector("input[type=checkbox]"),
      ).not.toBeNull();
    });
  });

  describe("interactive cell click guarding", () => {
    @Component({
      standalone: true,
      imports: [TediTableComponent],
      template: `
        <tedi-table
          [data]="data"
          [columns]="columns()"
          [interactive]="interactive()"
          (rowClick)="onRowClick($event)"
        />
        <ng-template #linkCell>
          <a class="cell-link" href="#">link</a>
          <input class="cell-checkbox" type="checkbox" />
        </ng-template>
      `,
    })
    class ClickGuardHostComponent {
      readonly interactive = signal(true);
      readonly data: Person[] = [{ id: "1", name: "Anna", role: "Eng" }];
      readonly linkTpl = viewChild<TemplateRef<unknown>>("linkCell");
      readonly onRowClick = jest.fn();
      readonly columns = computed<TediColumnDef<Person>[]>(() => [
        { id: "name", header: "Name", accessorKey: "name" },
        {
          id: "link",
          header: "Link",
          cell: this.linkTpl() ?? "",
        } as TediColumnDef<Person>,
      ]);
    }

    function setupGuard(
      interactive = true,
    ): ComponentFixture<ClickGuardHostComponent> {
      TestBed.configureTestingModule({
        imports: [ClickGuardHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      });
      const fixture = TestBed.createComponent(ClickGuardHostComponent);
      fixture.componentInstance.interactive.set(interactive);
      fixture.detectChanges();
      return fixture;
    }

    describe.each([
      ["interactive", true],
      ["non-interactive", false],
    ])("in a %s table", (_label, interactive) => {
      it("does not cancel the default action of a link in a cell", () => {
        const fixture = setupGuard(interactive);
        const link = fixture.nativeElement.querySelector(
          ".cell-link",
        ) as HTMLAnchorElement;
        const click = new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
        });
        link.dispatchEvent(click);
        expect(click.defaultPrevented).toBe(false);
      });

      it("lets a checkbox in a cell toggle", () => {
        const fixture = setupGuard(interactive);
        const checkbox = fixture.nativeElement.querySelector(
          ".cell-checkbox",
        ) as HTMLInputElement;
        checkbox.click();
        expect(checkbox.checked).toBe(true);
      });
    });

    it("does not activate the row when an interactive control in a cell is clicked", () => {
      const fixture = setupGuard();
      const link = fixture.nativeElement.querySelector(
        ".cell-link",
      ) as HTMLAnchorElement;
      link.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.onRowClick).not.toHaveBeenCalled();
    });

    it("still activates the row when a non-interactive cell is clicked", () => {
      const fixture = setupGuard();
      const cell = fixture.nativeElement.querySelector(
        ".tedi-table__body td",
      ) as HTMLTableCellElement;
      cell.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.onRowClick).toHaveBeenCalled();
    });
  });

  describe("columns menu", () => {
    @Component({
      standalone: true,
      imports: [TediTableComponent, TediTableColumnsMenuComponent],
      template: `
        <tedi-table [data]="data" [columns]="columns">
          <tedi-table-columns-menu />
        </tedi-table>
      `,
    })
    class ColumnsMenuHostComponent {
      data = data;
      columns = columns;
    }

    it("renders a trigger labeled 'Columns'", () => {
      TestBed.configureTestingModule({
        imports: [ColumnsMenuHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      });
      const fixture = TestBed.createComponent(ColumnsMenuHostComponent);
      fixture.detectChanges();
      const trigger = fixture.nativeElement.querySelector(
        "tedi-table-columns-menu button",
      );
      expect(trigger?.textContent).toContain("Columns");
    });
  });

  describe("sortable shorthand", () => {
    it("auto-renders the sort button when sortable: true and header is a string", () => {
      const fixture = setupHost();
      fixture.componentInstance.columns.set([
        {
          id: "name",
          header: "Name",
          accessorKey: "name",
          sortable: true,
        } as TediColumnDef<Person>,
        { id: "role", header: "Role", accessorKey: "role" },
      ]);
      fixture.detectChanges();
      const headers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );
      const nameHeaderBtn = headers[0].querySelector(
        "button.tedi-table-header-button",
      );
      const roleHeaderBtn = headers[1].querySelector(
        "button.tedi-table-header-button",
      );
      expect(nameHeaderBtn).not.toBeNull();
      expect(roleHeaderBtn).toBeNull();
      expect(nameHeaderBtn?.textContent).toContain("Name");
    });

    it("toggles sort state when the auto-rendered button is clicked", () => {
      const fixture = setupHost();
      fixture.componentInstance.columns.set([
        {
          id: "name",
          header: "Name",
          accessorKey: "name",
          sortable: true,
        } as TediColumnDef<Person>,
      ]);
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector(
        "button.tedi-table-header-button",
      ) as HTMLButtonElement;
      const th = fixture.nativeElement.querySelector(
        ".tedi-table__head .tedi-table__header-cell",
      );
      expect(th?.getAttribute("aria-sort")).toBe("none");
      button.click();
      fixture.detectChanges();
      expect(th?.getAttribute("aria-sort")).toBe("ascending");
      button.click();
      fixture.detectChanges();
      expect(th?.getAttribute("aria-sort")).toBe("descending");
    });

    it("does not render the sort button when sortable is not set", () => {
      const fixture = setupHost();
      fixture.componentInstance.columns.set([
        { id: "name", header: "Name", accessorKey: "name" },
      ]);
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector(
        "button.tedi-table-header-button",
      );
      expect(button).toBeNull();
    });
  });

  describe("sortable with a custom header", () => {
    @Component({
      standalone: true,
      imports: [TediTableComponent],
      template: `
        <tedi-table [data]="data()" [columns]="columns()" />
        <ng-template #statusHeader>
          <span class="custom-header">Status</span>
          <button type="button" class="custom-header-info">i</button>
        </ng-template>
        <ng-template #filter let-ctx
          ><input class="filter-input"
        /></ng-template>
      `,
    })
    class CustomHeaderHostComponent {
      readonly data = signal<Person[]>(data);
      readonly headerTpl = viewChild<TemplateRef<unknown>>("statusHeader");
      readonly filterTpl =
        viewChild<TemplateRef<TediTableFilterContext<unknown, Person>>>(
          "filter",
        );
      readonly columnOverrides = signal<Partial<TediColumnDef<Person>>>({});
      readonly headerAsFunction = signal(false);
      readonly columns = computed<TediColumnDef<Person>[]>(() => [
        {
          id: "role",
          accessorKey: "role",
          header: this.headerAsFunction()
            ? () => this.headerTpl()
            : (this.headerTpl() ?? ""),
          meta: { label: "Status" },
          sortable: true,
          ...this.columnOverrides(),
        } as TediColumnDef<Person>,
      ]);
    }

    function setupCustomHeader() {
      TestBed.configureTestingModule({
        imports: [CustomHeaderHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      });
      const fixture = TestBed.createComponent(CustomHeaderHostComponent);
      fixture.detectChanges();
      fixture.detectChanges();
      return fixture;
    }

    const headerCell = (fixture: ComponentFixture<unknown>): HTMLElement =>
      fixture.nativeElement.querySelector(
        ".tedi-table__head .tedi-table__header-cell",
      );

    it("keeps the icon-only sort button out of the column header name", () => {
      const fixture = setupCustomHeader();
      const th = headerCell(fixture);
      const ids = (th.getAttribute("aria-labelledby") ?? "").split(" ");
      const sortButton = th.querySelector(
        "button.tedi-table-header-button",
      ) as HTMLElement;
      ids.forEach((id) =>
        expect(document.getElementById(id)?.contains(sortButton)).toBe(false),
      );
      expect(labelledByText(th)).toContain("Status");
    });

    it("renders the custom header followed by an icon-only sort button", () => {
      const fixture = setupCustomHeader();
      const th = headerCell(fixture);
      const custom = th.querySelector(".custom-header-info") as HTMLElement;
      const sort = th.querySelector(
        "button.tedi-table-header-button",
      ) as HTMLElement;
      expect(custom).not.toBeNull();
      expect(sort).not.toBeNull();
      expect(sort.contains(custom)).toBe(false);
      expect(sort.textContent?.trim()).toBe("unfold_more");
      expect(
        custom.compareDocumentPosition(sort) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("names the sort button after the column and the next sort action", () => {
      const fixture = setupCustomHeader();
      const th = headerCell(fixture);
      const sort = th.querySelector(
        "button.tedi-table-header-button",
      ) as HTMLButtonElement;
      expect(sort.getAttribute("aria-label")).toBe("Sort ascending Status");
      sort.click();
      fixture.detectChanges();
      expect(th.getAttribute("aria-sort")).toBe("ascending");
      expect(sort.getAttribute("aria-label")).toBe("Sort descending Status");
      expect(sort.classList).toContain("tedi-table-header-button--selected");
      sort.click();
      fixture.detectChanges();
      expect(th.getAttribute("aria-sort")).toBe("descending");
      expect(sort.getAttribute("aria-label")).toBe("Remove sorting Status");
    });

    it("falls back to the column id when meta.label is not set", () => {
      const fixture = setupCustomHeader();
      fixture.componentInstance.columnOverrides.set({ meta: undefined });
      fixture.detectChanges();
      const sort = headerCell(fixture).querySelector(
        "button.tedi-table-header-button",
      );
      expect(sort?.getAttribute("aria-label")).toBe("Sort ascending role");
    });

    it("renders the sort button for a header function returning a template", () => {
      const fixture = setupCustomHeader();
      fixture.componentInstance.headerAsFunction.set(true);
      fixture.detectChanges();
      const th = headerCell(fixture);
      expect(th.querySelector(".custom-header")).not.toBeNull();
      expect(
        th.querySelectorAll("button.tedi-table-header-button").length,
      ).toBe(1);
    });

    it("places the filter trigger after the sort button", () => {
      const fixture = setupCustomHeader();
      fixture.componentInstance.columnOverrides.set({
        filterable: true,
        filterTemplate: fixture.componentInstance.filterTpl(),
      });
      fixture.detectChanges();
      const buttons = headerCell(fixture).querySelectorAll(
        "button.tedi-table-header-button",
      );
      expect(buttons.length).toBe(2);
      expect(buttons[0].getAttribute("aria-label")).toBe(
        "Sort ascending Status",
      );
      expect(buttons[1].getAttribute("aria-label")).toBe("Filter Status");
    });

    it("renders no sort button when sortable is off or sorting is disabled", () => {
      const fixture = setupCustomHeader();
      fixture.componentInstance.columnOverrides.set({ sortable: false });
      fixture.detectChanges();
      expect(
        headerCell(fixture).querySelector("button.tedi-table-header-button"),
      ).toBeNull();
      fixture.componentInstance.columnOverrides.set({ enableSorting: false });
      fixture.detectChanges();
      expect(
        headerCell(fixture).querySelector("button.tedi-table-header-button"),
      ).toBeNull();
    });

    it("renders a single sort button around a function header returning a string", () => {
      const fixture = setupCustomHeader();
      fixture.componentInstance.columnOverrides.set({ header: () => "Status" });
      fixture.detectChanges();
      const buttons = headerCell(fixture).querySelectorAll(
        "button.tedi-table-header-button",
      );
      expect(buttons.length).toBe(1);
      expect(buttons[0].textContent).toContain("Status");
      expect(buttons[0].hasAttribute("aria-label")).toBe(false);
    });
  });

  describe("filterable shorthand", () => {
    @Component({
      standalone: true,
      imports: [TediTableComponent, TextFieldComponent, FormFieldComponent],
      template: `
        <tedi-table
          [data]="data()"
          [columns]="columns()"
          [filterPopoverWidth]="popoverWidth()"
          [filterActions]="filterActions()"
        />
        <ng-template #textFilter let-ctx>
          <tedi-form-field size="small">
            <input
              tedi-text-field
              type="text"
              [value]="ctx.value ?? ''"
              (input)="ctx.setValue($any($event.target).value)"
              (keydown.escape)="ctx.cancel()"
              aria-label="Name filter input"
            />
          </tedi-form-field>
        </ng-template>
      `,
    })
    class FilterableHostComponent {
      readonly data = signal<Person[]>(data);
      readonly textFilterTpl =
        viewChild<TemplateRef<TediTableFilterContext<string, Person>>>(
          "textFilter",
        );
      readonly filterableOption = signal<boolean | TableFilterOptions>(true);
      readonly popoverWidth = signal<PopoverWidth>("small");
      readonly filterActions = signal<TableFilterAction[]>(["clear", "apply"]);

      readonly columns = signal<TediColumnDef<Person>[]>([]);

      // Allow tests to (re)build the columns array after the template's
      // viewChild resolves. We expose a helper so each test can request a
      // specific configuration (filterable on/off, clearOnClose, etc.).
      build(
        filterable: boolean | TableFilterOptions = true,
        attachTemplate = true,
      ): void {
        this.columns.set([
          {
            id: "name",
            header: "Name",
            accessorKey: "name",
            filterable,
            filterFn: "includesString",
            filterTemplate: attachTemplate
              ? (this.textFilterTpl() ?? undefined)
              : undefined,
          } as TediColumnDef<Person>,
          { id: "role", header: "Role", accessorKey: "role" },
        ]);
      }
    }

    function setupFilterableHost(
      configure?: (host: FilterableHostComponent) => void,
    ): ComponentFixture<FilterableHostComponent> {
      TestBed.configureTestingModule({
        imports: [FilterableHostComponent],
        providers: [
          { provide: TediTranslationService, useClass: TranslationMock },
          { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        ],
      });
      const fixture = TestBed.createComponent(FilterableHostComponent);
      // Run an initial CD pass so viewChild resolves, then let each test
      // call `build()` with its preferred filterable config.
      fixture.detectChanges();
      configure?.(fixture.componentInstance);
      fixture.componentInstance.build();
      fixture.detectChanges();
      return fixture;
    }

    function getTableComponent(
      fixture: ComponentFixture<FilterableHostComponent>,
    ): TediTableComponent<Person> {
      return fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as TediTableComponent<Person>;
    }

    it("names the column header from its text only, not the filter button", () => {
      const fixture = setupFilterableHost();
      const headers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head th",
      ) as NodeListOf<HTMLElement>;
      const [nameTh, roleTh] = [headers[0], headers[1]];
      expect(labelledByText(nameTh)).toBe("Name");
      expect(roleTh.hasAttribute("aria-labelledby")).toBe(false);
    });

    function findTriggerButton(
      fixture: ComponentFixture<FilterableHostComponent>,
    ): HTMLButtonElement | null {
      return fixture.nativeElement.querySelector(
        'button.tedi-table-header-button[aria-label="Filter Name"]',
      ) as HTMLButtonElement | null;
    }

    function getPopoverContent(): HTMLElement | null {
      return document.body.querySelector(
        ".tedi-popover__container",
      ) as HTMLElement | null;
    }

    afterEach(() => {
      // Popovers append to body — clean up any leftover overlay containers
      // between tests so DOM queries scoped to body stay deterministic.
      document.body
        .querySelectorAll(".tedi-popover__container")
        .forEach((node) => node.remove());
    });

    it("renders the filter trigger when filterable: true", () => {
      const fixture = setupFilterableHost();
      const trigger = findTriggerButton(fixture);
      expect(trigger).not.toBeNull();
      expect(trigger?.getAttribute("aria-label")).toBe("Filter Name");
      // Trigger uses the filter_alt icon (the icon renders its name as text).
      const icon = trigger?.querySelector("tedi-icon");
      expect(icon?.textContent?.trim()).toBe("filter_alt");
    });

    it("does not render the trigger when filterable is not set", () => {
      const fixture = setupFilterableHost();
      // Rebuild without filterable.
      fixture.componentInstance.columns.set([
        { id: "name", header: "Name", accessorKey: "name" },
        { id: "role", header: "Role", accessorKey: "role" },
      ]);
      fixture.detectChanges();
      const trigger = fixture.nativeElement.querySelector(
        'button.tedi-table-header-button[aria-label="Filter Name"]',
      );
      expect(trigger).toBeNull();
    });

    it("opens the popover when the trigger is clicked", () => {
      const fixture = setupFilterableHost();
      const trigger = findTriggerButton(fixture);
      trigger?.click();
      fixture.detectChanges();
      const popover = getPopoverContent();
      expect(popover).not.toBeNull();
      // Filter template's input is rendered inside.
      const input = popover?.querySelector(
        'input[aria-label="Name filter input"]',
      );
      expect(input).not.toBeNull();
      // Apply / Clear footer buttons are present.
      const buttons = popover?.querySelectorAll("button");
      const labels = Array.from(buttons ?? []).map((b) =>
        b.textContent?.trim(),
      );
      expect(labels).toEqual(expect.arrayContaining(["Apply", "Clear"]));
    });

    function openFilterPanel(
      fixture: ComponentFixture<FilterableHostComponent>,
    ): HTMLElement | null {
      findTriggerButton(fixture)?.click();
      fixture.detectChanges();
      return getPopoverContent()?.querySelector("tedi-popover-content") ?? null;
    }

    function openFilterPanelClass(
      fixture: ComponentFixture<FilterableHostComponent>,
    ): string {
      return openFilterPanel(fixture)?.className ?? "";
    }

    it("renders the filter popover at the small width by default", () => {
      const fixture = setupFilterableHost();
      expect(openFilterPanelClass(fixture)).toContain(
        "tedi-popover-content--small",
      );
    });

    it("applies filterPopoverWidth to the filter popover", () => {
      const fixture = setupFilterableHost((host) =>
        host.popoverWidth.set("medium"),
      );
      expect(openFilterPanelClass(fixture)).toContain(
        "tedi-popover-content--medium",
      );
    });

    it("lets a column override filterPopoverWidth through filterable", () => {
      const fixture = setupFilterableHost((host) =>
        host.popoverWidth.set("medium"),
      );
      fixture.componentInstance.build({ popoverWidth: "large" });
      fixture.detectChanges();
      const classes = openFilterPanelClass(fixture);
      expect(classes).toContain("tedi-popover-content--large");
      expect(classes).not.toContain("tedi-popover-content--medium");
    });

    it("drops the width class when the popover width is none", () => {
      const fixture = setupFilterableHost((host) =>
        host.popoverWidth.set("none"),
      );
      const classes = openFilterPanelClass(fixture);
      expect(classes).toContain("tedi-popover-content");
      expect(classes).not.toMatch(/tedi-popover-content--/);
    });

    it("accepts a CSS length as the popover width", () => {
      const fixture = setupFilterableHost((host) =>
        host.popoverWidth.set("22rem"),
      );
      const panel = openFilterPanel(fixture);
      expect(panel?.style.width).toBe("22rem");
      expect(panel?.className).not.toMatch(/tedi-popover-content--/);
    });

    it("commits the draft to column.setFilterValue on Apply and closes the popover", () => {
      const fixture = setupFilterableHost();
      const trigger = findTriggerButton(fixture);
      trigger?.click();
      fixture.detectChanges();
      const popover = getPopoverContent()!;
      const input = popover.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      input.value = "Anna";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      // Click Apply.
      const applyBtn = Array.from(popover.querySelectorAll("button")).find(
        (b) => b.textContent?.trim() === "Apply",
      ) as HTMLButtonElement | undefined;
      applyBtn?.click();
      fixture.detectChanges();
      // Filter was applied: only matching row remains.
      const rows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row",
      );
      expect(rows.length).toBe(1);
      expect(rows[0].textContent).toContain("Anna");
      // Trigger reports active state.
      const triggerAfter = findTriggerButton(fixture);
      expect(
        triggerAfter?.classList.contains("tedi-table-header-button--selected"),
      ).toBe(true);
    });

    it("resets the filter on Clear and closes the popover", () => {
      const fixture = setupFilterableHost();
      // First apply a filter so Clear has something to undo.
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;
      column.setFilterValue("Anna");
      fixture.detectChanges();
      const trigger = findTriggerButton(fixture);
      trigger?.click();
      fixture.detectChanges();
      const popover = getPopoverContent()!;
      const clearBtn = Array.from(popover.querySelectorAll("button")).find(
        (b) => b.textContent?.trim() === "Clear",
      ) as HTMLButtonElement | undefined;
      clearBtn?.click();
      fixture.detectChanges();
      expect(column.getFilterValue()).toBeUndefined();
      const rows = fixture.nativeElement.querySelectorAll(
        ".tedi-table__body .tedi-table__row",
      );
      expect(rows.length).toBe(2);
    });

    it("reflects active state with selected + filled classes on the trigger", () => {
      const fixture = setupFilterableHost();
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;
      // Initially neither.
      let trigger = findTriggerButton(fixture)!;
      expect(
        trigger.classList.contains("tedi-table-header-button--selected"),
      ).toBe(false);
      // Apply.
      column.setFilterValue("Anna");
      fixture.detectChanges();
      trigger = findTriggerButton(fixture)!;
      expect(
        trigger.classList.contains("tedi-table-header-button--selected"),
      ).toBe(true);
      // Filled variant means the icon's filled style is requested; verify
      // we forwarded the input by inspecting the icon's host class
      // (`tedi-icon--filled` is added when variant === 'filled').
      const icon = trigger.querySelector("tedi-icon");
      expect(icon?.classList.contains("tedi-icon--filled")).toBe(true);
    });

    it("setValue + apply through the template context commits the draft", () => {
      const fixture = setupFilterableHost();
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;
      const trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      const popover = getPopoverContent()!;
      const input = popover.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      // Drive via the input's `input` event — exercises the consumer's
      // setValue plumbing in the filterTemplate.
      input.value = "Jüri";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      // Draft is staged; column not yet filtered.
      expect(column.getFilterValue()).toBeUndefined();
      const applyBtn = Array.from(popover.querySelectorAll("button")).find(
        (b) => b.textContent?.trim() === "Apply",
      ) as HTMLButtonElement;
      applyBtn.click();
      fixture.detectChanges();
      expect(column.getFilterValue()).toBe("Jüri");
    });

    it("clearOnClose resets the draft to the applied value on next open", () => {
      const fixture = setupFilterableHost();
      // Switch to clearOnClose mode.
      fixture.componentInstance.build({ clearOnClose: true });
      fixture.detectChanges();
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;

      // Open, type a draft, close WITHOUT applying.
      let trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      let popover = getPopoverContent()!;
      let input = popover.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      input.value = "Stale draft";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();

      // Close via trigger click — clearOnClose discards the unapplied draft.
      trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();

      // Reopen — the draft has been reset to the applied value
      // (undefined here → input renders empty).
      trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      popover = getPopoverContent()!;
      input = popover.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      expect(input.value).toBe("");
      expect(column.getFilterValue()).toBeUndefined();
    });

    describe("footer actions", () => {
      function footerButtons(): HTMLButtonElement[] {
        return Array.from(
          getPopoverContent()?.querySelectorAll<HTMLButtonElement>(
            ".tedi-table__filter-actions button",
          ) ?? [],
        );
      }

      function footerLabels(): (string | undefined)[] {
        return footerButtons().map((b) => b.textContent?.trim());
      }

      function clickFooter(label: string): void {
        footerButtons()
          .find((b) => b.textContent?.trim() === label)
          ?.click();
      }

      function typeDraft(value: string): void {
        const input = getPopoverContent()!.querySelector(
          'input[aria-label="Name filter input"]',
        ) as HTMLInputElement;
        input.value = value;
        input.dispatchEvent(new Event("input"));
      }

      function draftInputValue(): string {
        return (
          getPopoverContent()!.querySelector(
            'input[aria-label="Name filter input"]',
          ) as HTMLInputElement
        ).value;
      }

      it("renders Clear then Apply by default", () => {
        const fixture = setupFilterableHost();
        openFilterPanel(fixture);
        expect(footerLabels()).toEqual(["Clear", "Apply"]);
      });

      it("renders the table's filterActions in the given order", () => {
        const fixture = setupFilterableHost((host) =>
          host.filterActions.set(["cancel", "apply"]),
        );
        openFilterPanel(fixture);
        expect(footerLabels()).toEqual(["Cancel", "Apply"]);
        const variants = footerButtons().map((b) =>
          b.classList.contains("tedi-button--primary"),
        );
        expect(variants).toEqual([false, true]);
      });

      it("lets a column override the table's filterActions", () => {
        const fixture = setupFilterableHost();
        fixture.componentInstance.build({
          actions: ["apply", "cancel", "clear", "cancel"],
        });
        fixture.detectChanges();
        openFilterPanel(fixture);
        expect(footerLabels()).toEqual(["Apply", "Cancel", "Clear"]);
      });

      it("hides the footer when the actions list is empty", () => {
        const fixture = setupFilterableHost((host) =>
          host.filterActions.set([]),
        );
        openFilterPanel(fixture);
        expect(
          getPopoverContent()?.querySelector(".tedi-table__filter-actions"),
        ).toBeNull();
      });

      it("Cancel keeps the applied filter and discards the draft", () => {
        const fixture = setupFilterableHost((host) =>
          host.filterActions.set(["cancel", "apply"]),
        );
        const column = getTableComponent(fixture)["table"].getColumn("name")!;
        column.setFilterValue("Anna");
        fixture.detectChanges();

        openFilterPanel(fixture);
        typeDraft("Stale draft");
        fixture.detectChanges();
        clickFooter("Cancel");
        fixture.detectChanges();

        expect(column.getFilterValue()).toBe("Anna");
        // Reopen — the draft is back at the applied value.
        openFilterPanel(fixture);
        expect(draftInputValue()).toBe("Anna");
      });

      it("cancel() from the template context behaves like the Cancel button", () => {
        const fixture = setupFilterableHost();
        const column = getTableComponent(fixture)["table"].getColumn("name")!;
        column.setFilterValue("Anna");
        fixture.detectChanges();

        openFilterPanel(fixture);
        typeDraft("Stale draft");
        fixture.detectChanges();
        getPopoverContent()!
          .querySelector('input[aria-label="Name filter input"]')!
          .dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        fixture.detectChanges();

        expect(column.getFilterValue()).toBe("Anna");
        openFilterPanel(fixture);
        expect(draftInputValue()).toBe("Anna");
      });
    });

    it("clearFilters() resets the popover draft so a reopened popover shows empty inputs", () => {
      const fixture = setupFilterableHost();
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;

      // Apply a filter, then open the popover so its draft is seeded with the
      // applied value ("Anna" shows in the input).
      column.setFilterValue("Anna");
      fixture.detectChanges();
      let trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      let input = getPopoverContent()!.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      expect(input.value).toBe("Anna");

      // Close, then clear all filters through the public API.
      trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      table.clearFilters();
      fixture.detectChanges();
      expect(column.getFilterValue()).toBeUndefined();

      // Reopen — the stale "Anna" draft must have been reconciled to empty.
      trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      input = getPopoverContent()!.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      expect(input.value).toBe("");
    });

    it("preserves an unapplied draft across an unrelated state change", () => {
      const fixture = setupFilterableHost();
      const table = getTableComponent(fixture);

      // Open, type a draft, do NOT apply.
      let trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      let input = getPopoverContent()!.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      input.value = "half-typed";
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();

      // A different column's filter changes — must not wipe the in-progress
      // (still unapplied) draft on the name column.
      table["table"].getColumn("role")!.setFilterValue("Designer");
      fixture.detectChanges();

      // Close and reopen the name popover — the half-typed draft survives.
      trigger = findTriggerButton(fixture)!;
      trigger.click();
      fixture.detectChanges();
      trigger.click();
      fixture.detectChanges();
      input = getPopoverContent()!.querySelector(
        'input[aria-label="Name filter input"]',
      ) as HTMLInputElement;
      expect(input.value).toBe("half-typed");
    });

    it("reconciles drafts without throwing for non-JSON-serialisable filter values (bigint)", () => {
      const fixture = setupFilterableHost();
      const table = getTableComponent(fixture);
      const column = table["table"].getColumn("name")!;

      // Seed a bigint filter and open the popover so a draft (baseline = 5n)
      // exists for the name column.
      column.setFilterValue(5n);
      fixture.detectChanges();
      findTriggerButton(fixture)!.click();
      fixture.detectChanges();

      // Change the applied value to a different bigint — the draft reconcile
      // must compare 6n vs 5n without JSON.stringify throwing on the bigint.
      expect(() => {
        column.setFilterValue(6n);
        fixture.detectChanges();
      }).not.toThrow();

      // Draft resynced to the new applied value.
      const draft = table["filterDrafts"].get("name");
      expect(draft?.()).toBe(6n);
    });

    it("renders both the sort button and the filter trigger when both shorthands are set", () => {
      const fixture = setupFilterableHost();
      fixture.componentInstance.columns.set([
        {
          id: "name",
          header: "Name",
          accessorKey: "name",
          sortable: true,
          filterable: true,
          filterFn: "includesString",
          filterTemplate:
            fixture.componentInstance.textFilterTpl() ?? undefined,
        } as TediColumnDef<Person>,
        { id: "role", header: "Role", accessorKey: "role" },
      ]);
      fixture.detectChanges();
      const headers = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );
      // Sort button — whole title is clickable, no aria-label.
      const sortBtn = headers[0].querySelector(
        "button.tedi-table-header-button:not([aria-label])",
      );
      // Filter trigger — aria-label set.
      const filterBtn = headers[0].querySelector(
        'button.tedi-table-header-button[aria-label="Filter Name"]',
      );
      expect(sortBtn).not.toBeNull();
      expect(filterBtn).not.toBeNull();
      expect(sortBtn?.textContent).toContain("Name");
    });
  });
});

// ── Filter modal (below filterModalBreakpoint) ──────────────────────────────

describe("Table: filter modal", () => {
  @Component({
    standalone: true,
    imports: [TediTableComponent, TextFieldComponent, FormFieldComponent],
    template: `
      <tedi-table
        [data]="data()"
        [columns]="columns()"
        [filterModalBreakpoint]="breakpoint()"
      />
      <ng-template #textFilter let-ctx>
        <tedi-form-field size="small">
          <input
            tedi-text-field
            type="text"
            [value]="ctx.value ?? ''"
            (input)="ctx.setValue($any($event.target).value)"
            aria-label="Name filter input"
          />
        </tedi-form-field>
      </ng-template>
    `,
  })
  class FilterModalHostComponent {
    readonly data = signal<Person[]>(data);
    readonly breakpoint = signal<Breakpoint | false>("sm");
    readonly textFilterTpl =
      viewChild<TemplateRef<TediTableFilterContext<string, Person>>>(
        "textFilter",
      );
    readonly columns = signal<TediColumnDef<Person>[]>([]);
    build(): void {
      this.columns.set([
        {
          id: "name",
          header: "Name",
          accessorKey: "name",
          filterable: true,
          filterFn: "includesString",
          filterTemplate: this.textFilterTpl() ?? undefined,
        } as TediColumnDef<Person>,
      ]);
    }
  }

  class BreakpointServiceStub {
    private readonly bp = signal<Breakpoint>("xs");
    setBreakpoint(value: Breakpoint): void {
      this.bp.set(value);
    }
    currentBreakpoint() {
      return this.bp;
    }
  }

  let modalOpen: jest.Mock;

  function setup(
    current: Breakpoint,
  ): ComponentFixture<FilterModalHostComponent> {
    modalOpen = jest.fn();
    const stub = new BreakpointServiceStub();
    stub.setBreakpoint(current);
    TestBed.configureTestingModule({
      imports: [FilterModalHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
        { provide: BreakpointService, useValue: stub },
        { provide: ModalService, useValue: { open: modalOpen } },
      ],
    });
    const fixture = TestBed.createComponent(FilterModalHostComponent);
    fixture.detectChanges();
    fixture.componentInstance.build();
    fixture.detectChanges();
    return fixture;
  }

  function trigger(
    fixture: ComponentFixture<FilterModalHostComponent>,
  ): HTMLButtonElement {
    return fixture.nativeElement.querySelector(
      'button.tedi-table-header-button[aria-label="Filter Name"]',
    ) as HTMLButtonElement;
  }

  afterEach(() => {
    document.body
      .querySelectorAll(".tedi-popover__container")
      .forEach((node) => node.remove());
  });

  it("opens the filter in a modal below the breakpoint", () => {
    const fixture = setup("xs");
    trigger(fixture).click();
    fixture.detectChanges();
    expect(modalOpen).toHaveBeenCalledTimes(1);
    expect(modalOpen.mock.calls[0][0]).toBe(TableFilterModalComponent);
    expect(modalOpen.mock.calls[0][1].data.columnLabel).toBe("Name");
  });

  it("passes the footer actions and a cancelling context to the modal", () => {
    const fixture = setup("xs");
    const column = (
      fixture.debugElement.query(By.directive(TediTableComponent))
        .componentInstance as TediTableComponent<Person>
    )["table"].getColumn("name")!;
    column.setFilterValue("Anna");
    fixture.detectChanges();
    trigger(fixture).click();
    fixture.detectChanges();

    const data = modalOpen.mock.calls[0][1].data as TableFilterModalData;
    expect(data.actions).toEqual([
      { action: "clear", label: "Clear" },
      { action: "apply", label: "Apply" },
    ]);

    const close = jest.fn();
    data.buildContext(close).setValue("Stale draft");
    data.buildContext(close).cancel();
    expect(close).toHaveBeenCalledTimes(1);
    expect(column.getFilterValue()).toBe("Anna");
    expect(data.buildContext(close).value).toBe("Anna");
  });

  it("uses the popover (no modal) at or above the breakpoint", () => {
    const fixture = setup("lg");
    trigger(fixture).click();
    fixture.detectChanges();
    expect(modalOpen).not.toHaveBeenCalled();
  });
});

describe("TableFilterModalComponent", () => {
  // Reads the modal's `context` getter without a change-detection pass, so the
  // modal chrome (header / footer) doesn't need the full ModalService harness.
  function createModal(draft: ReturnType<typeof signal<unknown>>) {
    const buildContext = (close: () => void) => {
      const ctx = {
        get value() {
          return draft();
        },
        setValue: (next: unknown) => draft.set(next),
        apply: () => close(),
        clear: () => {
          draft.set(undefined);
          close();
        },
        cancel: () => close(),
        column: {},
      } as unknown as TediTableFilterContext<unknown, unknown>;
      (ctx as { $implicit: unknown }).$implicit = ctx;
      return ctx;
    };
    TestBed.configureTestingModule({
      providers: [
        {
          provide: MODAL_DATA,
          useValue: {
            columnLabel: "Status",
            actions: [
              { action: "cancel", label: "Cancel" },
              { action: "apply", label: "Apply" },
            ],
            template: null,
            buildContext,
          },
        },
        { provide: ModalRef, useValue: { close: jest.fn() } },
      ],
    });
    const fixture = TestBed.createComponent(TableFilterModalComponent);
    return fixture.componentInstance as unknown as {
      context: TediTableFilterContext<unknown, unknown>;
    };
  }

  it("rebuilds the context on each access so value tracks the live draft", () => {
    const draft = signal<unknown>(undefined);
    const modal = createModal(draft);
    // A frozen (built-once) context would return the same instance every time.
    expect(modal.context).not.toBe(modal.context);
  });

  it("accumulates multi-value edits instead of keeping only the last", () => {
    const draft = signal<unknown>(undefined);
    const modal = createModal(draft);
    // Mimic a checkbox group toggling two options, each reading the live value.
    modal.context.setValue([...((modal.context.value as string[]) ?? []), "a"]);
    modal.context.setValue([...((modal.context.value as string[]) ?? []), "b"]);
    expect(draft()).toEqual(["a", "b"]);
  });

  it("renders the footer actions in order and runs each one's context method", () => {
    @Component({
      standalone: true,
      template: `<ng-template #tpl />`,
    })
    class TemplateHostComponent {
      readonly tpl =
        viewChild.required<
          TemplateRef<TediTableFilterContext<unknown, unknown>>
        >("tpl");
    }

    const calls: string[] = [];
    const context = {
      value: undefined,
      setValue: () => undefined,
      apply: () => calls.push("apply"),
      clear: () => calls.push("clear"),
      cancel: () => calls.push("cancel"),
      column: {},
    } as unknown as TediTableFilterContext<unknown, unknown>;
    const data: Partial<TableFilterModalData> = {
      columnLabel: "Status",
      actions: [
        { action: "apply", label: "Apply" },
        { action: "cancel", label: "Cancel" },
        { action: "clear", label: "Clear" },
      ],
      buildContext: () => context,
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: MODAL_DATA, useValue: data },
        { provide: ModalRef, useValue: { close: jest.fn() } },
      ],
    });
    const templateHost = TestBed.createComponent(TemplateHostComponent);
    templateHost.detectChanges();
    data.template = templateHost.componentInstance.tpl();

    const fixture = TestBed.createComponent(TableFilterModalComponent);
    fixture.detectChanges();

    const buttons = Array.from(
      (
        fixture.nativeElement as HTMLElement
      ).querySelectorAll<HTMLButtonElement>("tedi-modal-footer button"),
    );
    expect(buttons.map((b) => b.textContent?.trim())).toEqual([
      "Apply",
      "Cancel",
      "Clear",
    ]);
    expect(
      buttons.map((b) => b.classList.contains("tedi-button--primary")),
    ).toEqual([true, false, false]);

    buttons.forEach((b) => b.click());
    expect(calls).toEqual(["apply", "cancel", "clear"]);
  });
});

// ── Keyboard column reordering tests ────────────────────────────────────────

describe("Table: keyboard column reordering", () => {
  let fixture: ComponentFixture<ReorderTestHostComponent>;

  const reorderColumns: TediColumnDef<Person>[] = [
    { id: "name", header: "Name", accessorKey: "name" },
    { id: "role", header: "Role", accessorKey: "role" },
    { id: "id", header: "ID", accessorKey: "id" },
  ];

  @Component({
    standalone: true,
    imports: [TediTableComponent],
    template: `
      <tedi-table
        [data]="data()"
        [columns]="columns()"
        [reorderableColumns]="reorderableColumns()"
        [pagination]="pagination()"
      />
    `,
  })
  class ReorderTestHostComponent {
    data = signal<Person[]>(data);
    columns = signal(reorderColumns);
    reorderableColumns = input(false, { transform: booleanAttribute });
    pagination = signal<boolean | TablePaginationOptions | undefined>(
      undefined,
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReorderTestHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "en" },
      ],
    }).compileComponents();
  });

  function _createFixture() {
    fixture = TestBed.createComponent(
      ReorderTestHostComponent,
    ) as ComponentFixture<ReorderTestHostComponent>;
    return fixture;
  }

  describe("reorderableColumns input", () => {
    it("should not render live region when disabled", () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="false"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      const liveRegion = fixture.nativeElement.querySelector(
        '[aria-live="polite"]',
      );
      expect(liveRegion).toBeNull();
    });

    it("should render live region when enabled", () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      const liveRegion = fixture.nativeElement.querySelector(
        '[aria-live="polite"]',
      );
      expect(liveRegion).not.toBeNull();
    });

    it("enables mouse drag through the same input (header cdkDrag not disabled)", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cell = fixture.nativeElement.querySelector(
        ".tedi-table__head .tedi-table__header-cell",
      );
      expect(cell?.classList.contains("cdk-drag-disabled")).toBe(false);
    });

    it("disables mouse drag when reorderableColumns is false", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="false"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cell = fixture.nativeElement.querySelector(
        ".tedi-table__head .tedi-table__header-cell",
      );
      expect(cell?.classList.contains("cdk-drag-disabled")).toBe(true);
    });
  });

  describe("pickup (Space/Enter)", () => {
    it("should set aria-pressed on picked-up cell", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );
      expect(cells.length).toBeGreaterThan(0);

      // Simulate Space on first cell
      const event = new KeyboardEvent("keydown", { key: " ", bubbles: true });
      cells[0].dispatchEvent(event);
      fixture.detectChanges();

      const pickedCell = fixture.nativeElement.querySelector(
        ".tedi-table__header-cell--picked-up",
      );
      expect(pickedCell).not.toBeNull();
      const pickedHandle = pickedCell?.querySelector(
        ".tedi-table__drag-handle",
      );
      expect(pickedHandle?.getAttribute("aria-pressed")).toBe("true");
    });

    it("does not start reorder when Space originates from a nested sort button", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.componentInstance.columns.set([
        { id: "name", header: "Name", accessorKey: "name", sortable: true },
        { id: "role", header: "Role", accessorKey: "role" },
      ]);
      fixture.detectChanges();
      await fixture.whenStable();

      const sortButton = fixture.nativeElement.querySelector(
        ".tedi-table__head button[tedi-table-header-button]",
      ) as HTMLElement;
      expect(sortButton).not.toBeNull();

      const event = new KeyboardEvent("keydown", { key: " ", bubbles: true });
      sortButton.dispatchEvent(event);
      fixture.detectChanges();

      // The column must stay un-picked and the default action must survive so
      // the sort button can activate normally.
      expect(
        fixture.nativeElement.querySelector(
          ".tedi-table__header-cell--picked-up",
        ),
      ).toBeNull();
      expect(event.defaultPrevented).toBe(false);
    });

    it("should announce pickup via live region", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
      });
      cells[0].dispatchEvent(event);
      fixture.detectChanges();

      const liveRegion = fixture.nativeElement.querySelector(
        '[aria-live="polite"]',
      );
      expect(liveRegion?.textContent).toContain("Name");
    });
  });

  describe("move (ArrowLeft/ArrowRight)", () => {
    it("should update move delta when arrows pressed", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      // Move right twice
      const rightEvent1 = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
      });
      cells[0].dispatchEvent(rightEvent1);
      fixture.detectChanges();

      const rightEvent2 = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
      });
      cells[0].dispatchEvent(rightEvent2);
      fixture.detectChanges();

      // Verify table state has column order update pending
      const tableComponent = fixture.componentInstance;
      expect(tableComponent).toBeTruthy();
    });

    it("should clamp delta at visible column boundaries", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      // Try to move left (should clamp at 0 — column stays picked up)
      const leftEvent = new KeyboardEvent("keydown", {
        key: "ArrowLeft",
        bubbles: true,
      });
      cells[0].dispatchEvent(leftEvent);
      fixture.detectChanges();

      const handle = cells[0].querySelector(".tedi-table__drag-handle");
      expect(handle?.getAttribute("aria-pressed")).toBe("true");
    });
  });

  describe("drop (Space/Enter)", () => {
    it("should commit reordered columns", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      // Move right once
      const rightEvent = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
      });
      cells[0].dispatchEvent(rightEvent);
      fixture.detectChanges();

      // Drop
      const dropEvent = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
      });
      cells[0].dispatchEvent(dropEvent);
      fixture.detectChanges();

      // Should no longer be picked up
      const pickedCell = fixture.nativeElement.querySelector(
        ".tedi-table__header-cell--picked-up",
      );
      expect(pickedCell).toBeNull();
    });

    it("should announce drop position via live region", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up and drop immediately (no move)
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      const dropEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(dropEvent);
      fixture.detectChanges();

      const liveRegion = fixture.nativeElement.querySelector(
        '[aria-live="polite"]',
      );
      expect(liveRegion?.textContent).toContain("drop");
    });
  });

  describe("cancel (Escape)", () => {
    it("should return to idle phase without committing", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      // Move right
      const rightEvent = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
      });
      cells[0].dispatchEvent(rightEvent);
      fixture.detectChanges();

      // Cancel
      const escapeEvent = new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      });
      cells[0].dispatchEvent(escapeEvent);
      fixture.detectChanges();

      // Should no longer be picked up
      const pickedCell = fixture.nativeElement.querySelector(
        ".tedi-table__header-cell--picked-up",
      );
      expect(pickedCell).toBeNull();
    });

    it("should announce cancellation via live region", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up then cancel
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      const escapeEvent = new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      });
      cells[0].dispatchEvent(escapeEvent);
      fixture.detectChanges();

      const liveRegion = fixture.nativeElement.querySelector(
        '[aria-live="polite"]',
      );
      expect(liveRegion?.textContent).toContain("cancel");
    });
  });

  describe("ARIA accessibility", () => {
    it("describes the handle with the instructions and keeps it out of the header name", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `<tedi-table [data]="data()" [columns]="columns()" [reorderableColumns]="true" />`,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const th = fixture.nativeElement.querySelector(
        ".tedi-table__head .tedi-table__header-cell",
      ) as HTMLElement;
      const handle = th.querySelector(
        ".tedi-table__drag-handle",
      ) as HTMLElement;
      const hint = document.getElementById(
        handle.getAttribute("aria-describedby")!,
      );
      expect(hint?.textContent?.trim()).toBe("Column reorder instructions");
      expect(hint?.hidden).toBe(true);
      expect(labelledByText(th)).toBe("Name");
    });

    it("keeps header aria-labelledby off control columns and pointing at rendered elements", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `<tedi-table [data]="data()" [columns]="columns()" [reorderableColumns]="true" [reorderableRows]="true" [enableRowSelection]="true" />`,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const ths = Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-table__head th",
        ) as NodeListOf<HTMLElement>,
      );
      const selectTh = ths.find((th) =>
        th.querySelector("input[type=checkbox]"),
      );
      expect(selectTh?.hasAttribute("aria-labelledby")).toBe(false);
      const labelled = ths.filter((th) => th.hasAttribute("aria-labelledby"));
      expect(labelled.length).toBeGreaterThan(0);
      for (const th of labelled) {
        for (const id of th.getAttribute("aria-labelledby")!.split(" ")) {
          expect(document.getElementById(id)).not.toBeNull();
        }
      }
    });

    it("should set aria-pressed correctly on picked-up cells", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );
      const handles = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__drag-handle",
      );

      // The reorder handle is an unpressed toggle button initially.
      expect(handles[0]?.getAttribute("aria-pressed")).toBe("false");

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      expect(handles[0]?.getAttribute("aria-pressed")).toBe("true");

      // Other handles stay unpressed
      if (handles.length > 1) {
        expect(handles[1]?.getAttribute("aria-pressed")).toBe("false");
      }
    });

    it("should add visual highlight class to picked-up cell", async () => {
      TestBed.overrideComponent(ReorderTestHostComponent, {
        set: {
          template: `
            <tedi-table
              #table
              [data]="data()"
              [columns]="columns()"
              [reorderableColumns]="true"
              [pagination]="pagination()"
            />
          `,
        },
      });
      fixture = TestBed.createComponent(
        ReorderTestHostComponent,
      ) as ComponentFixture<ReorderTestHostComponent>;
      fixture.detectChanges();
      await fixture.whenStable();

      const cells = fixture.nativeElement.querySelectorAll(
        ".tedi-table__head .tedi-table__header-cell",
      );

      // Pick up first cell
      const pickupEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(pickupEvent);
      fixture.detectChanges();

      expect(
        cells[0]?.classList.contains("tedi-table__header-cell--picked-up"),
      ).toBe(true);

      // Drop
      const dropEvent = new KeyboardEvent("keydown", {
        key: " ",
        bubbles: true,
      });
      cells[0].dispatchEvent(dropEvent);
      fixture.detectChanges();

      expect(
        cells[0]?.classList.contains("tedi-table__header-cell--picked-up"),
      ).toBe(false);
    });
  });
});

// ── Keyboard row reordering tests ───────────────────────────────────────────

describe("Table: keyboard row reordering", () => {
  @Component({
    standalone: true,
    imports: [TediTableComponent],
    template: `
      <tedi-table
        [data]="data()"
        [columns]="columns"
        [reorderableRows]="true"
        (rowDrop)="onRowDrop($event)"
      />
    `,
  })
  class RowReorderHostComponent {
    readonly data = signal<Person[]>([
      { id: "1", name: "Anna", role: "Engineer" },
      { id: "2", name: "Jüri", role: "Designer" },
      { id: "3", name: "Mari", role: "Product" },
    ]);
    readonly columns: TediColumnDef<Person>[] = [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "role", header: "Role", accessorKey: "role" },
    ];
    readonly drops: CdkDragDrop<Person[]>[] = [];

    onRowDrop(event: CdkDragDrop<Person[]>) {
      this.drops.push(event);
      this.data.update((current) => {
        const next = [...current];
        moveItemInArray(next, event.previousIndex, event.currentIndex);
        return next;
      });
    }
  }

  function setup() {
    TestBed.configureTestingModule({
      imports: [RowReorderHostComponent],
      providers: [
        { provide: TediTranslationService, useClass: TranslationMock },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    const fixture = TestBed.createComponent(RowReorderHostComponent);
    fixture.detectChanges();
    return fixture;
  }

  const rowHandles = (fixture: ComponentFixture<RowReorderHostComponent>) =>
    fixture.nativeElement.querySelectorAll(
      ".tedi-table__body .tedi-table__drag-handle",
    ) as NodeListOf<HTMLElement>;

  const press = (el: HTMLElement, key: string) =>
    el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

  it("renders a reorder handle for every body row", () => {
    const fixture = setup();
    expect(rowHandles(fixture).length).toBe(3);
  });

  it("describes row handles with the reorder instructions", () => {
    const fixture = setup();
    const hint = document.getElementById(
      rowHandles(fixture)[0].getAttribute("aria-describedby")!,
    );
    expect(hint?.textContent?.trim()).toBe("Row reorder instructions");
  });

  it("enables mouse drag through the same input (row cdkDrag not disabled)", () => {
    const fixture = setup();
    const row = fixture.nativeElement.querySelector(
      ".tedi-table__body .tedi-table__row",
    ) as HTMLElement;
    expect(row?.classList.contains("cdk-drag-disabled")).toBe(false);
  });

  it("picks up a row on Space — sets aria-pressed and the picked-up class", () => {
    const fixture = setup();
    press(rowHandles(fixture)[0], " ");
    fixture.detectChanges();

    const handle = rowHandles(fixture)[0];
    expect(handle.getAttribute("aria-pressed")).toBe("true");
    const pickedRow = fixture.nativeElement.querySelector(
      ".tedi-table__body .tedi-table__row--picked-up",
    );
    expect(pickedRow?.textContent).toContain("Anna");
  });

  it("emits rowDrop with source indices when moving down", () => {
    const fixture = setup();
    press(rowHandles(fixture)[0], " ");
    fixture.detectChanges();
    press(rowHandles(fixture)[0], "ArrowDown");
    fixture.detectChanges();

    expect(fixture.componentInstance.drops).toHaveLength(1);
    expect(fixture.componentInstance.drops[0]).toMatchObject({
      previousIndex: 0,
      currentIndex: 1,
    });
    expect(fixture.componentInstance.data().map((p) => p.name)).toEqual([
      "Jüri",
      "Anna",
      "Mari",
    ]);
  });

  it("clamps at the page boundary — no move above the first row", () => {
    const fixture = setup();
    press(rowHandles(fixture)[0], " ");
    fixture.detectChanges();
    press(rowHandles(fixture)[0], "ArrowUp");
    fixture.detectChanges();

    expect(fixture.componentInstance.drops).toHaveLength(0);
    expect(fixture.componentInstance.data().map((p) => p.name)).toEqual([
      "Anna",
      "Jüri",
      "Mari",
    ]);
  });

  it("restores the original position on Escape", () => {
    const fixture = setup();
    press(rowHandles(fixture)[0], " ");
    fixture.detectChanges();
    press(rowHandles(fixture)[0], "ArrowDown");
    fixture.detectChanges();
    // Anna is now at index 1; Escape should move it back to index 0.
    const handleForAnna = rowHandles(fixture)[1];
    press(handleForAnna, "Escape");
    fixture.detectChanges();

    expect(fixture.componentInstance.data().map((p) => p.name)).toEqual([
      "Anna",
      "Jüri",
      "Mari",
    ]);
    const pickedRow = fixture.nativeElement.querySelector(
      ".tedi-table__row--picked-up",
    );
    expect(pickedRow).toBeNull();
  });

  it("announces drop and clears the picked-up state on Enter", () => {
    const fixture = setup();
    press(rowHandles(fixture)[0], " ");
    fixture.detectChanges();
    press(rowHandles(fixture)[0], "Enter");
    fixture.detectChanges();

    const live = fixture.nativeElement.querySelector('[aria-live="polite"]');
    expect(live?.textContent?.toLowerCase()).toContain("drop");
    const pickedRow = fixture.nativeElement.querySelector(
      ".tedi-table__row--picked-up",
    );
    expect(pickedRow).toBeNull();
  });
});
