import type { ButtonVariant } from "../../buttons/button/button.component";

export type PaginationBackground = "white" | "transparent";

/**
 * Horizontal alignment of the results / pager / page-size slots.
 * - `'between'` (default) — spread across the full width
 * - `'left'` — grouped at the start
 * - `'right'` — grouped at the end
 */
export type PaginationAlign = "between" | "left" | "right";

/**
 * Visibility toggle for the results / page-size / pager / arrow slots.
 * - `true` — always hidden
 * - `false` (default) — always visible
 * - `'sm'` / `'md'` / `'lg'` / `'xl'` / `'xxl'` — hidden below that breakpoint
 *
 * Mirrors the `boolean | breakpoint` pattern used by `tedi-modal`'s
 * `fullscreen` input.
 */
export type PaginationVisibility = boolean | "sm" | "md" | "lg" | "xl" | "xxl";

/**
 * Where the divider sits relative to the pagination row.
 * - `'top'` (default) — border on top, matches single-row layouts under content
 * - `'bottom'` — border on bottom, for above-content placements
 * - `'none'` — no divider, useful when the surrounding container already has one
 */
export type PaginationDividerPosition = "top" | "bottom" | "none";

/**
 * Layout inputs that can be overridden per breakpoint via the `xs`–`xxl`
 * inputs. Applied mobile-first: an override set on `md` takes effect at `md`
 * and every larger breakpoint, on top of the base inputs.
 */
export interface PaginationBreakpointInputs {
  align?: PaginationAlign;
  showArrowLabels?: boolean;
  arrowVariant?: ButtonVariant;
  dividerPosition?: PaginationDividerPosition;
  backgroundColor?: PaginationBackground;
  /** @deprecated Use `backgroundColor` instead. */
  background?: PaginationBackground;
}

export type PaginationItemType = "page" | "previous" | "next" | "ellipsis";

/**
 * A labelled page-size option. Use it alongside plain numbers in
 * `pageSizeOptions` when the visible text should differ from the value —
 * most commonly a "Show all" entry: `{ value: totalItems, label: 'Show all' }`.
 * The label is rendered as-is, so supply it already translated.
 */
export interface PaginationPageSizeOption {
  value: number;
  label: string;
}

export interface PaginationItem {
  type: PaginationItemType;
  page: number | null;
  selected: boolean;
  disabled: boolean;
}

export interface PaginationLabels {
  /** Accessible label for the nav wrapper. @default 'Pages' */
  ariaLabel: string;
  /** Previous button label (icon-only, used as aria-label). @default 'Previous page' */
  previous: string;
  /** Next button label (icon-only, used as aria-label). @default 'Next page' */
  next: string;
  /** aria-label for a numeric page button. The current page also gets `aria-current="page"`. @default (page) => 'Page {page}' */
  pageAriaLabel: (page: number) => string;
  /**
   * aria-label for the current page.
   * @default pageAriaLabel
   * @deprecated The current page is conveyed by `aria-current="page"`; a different label makes screen readers announce it twice. Use `pageAriaLabel`.
   */
  currentPageAriaLabel: (page: number) => string;
  /** Rendered to the left of the nav when `totalItems` is set. @default (count) => '{count} results' */
  results: (count: number) => string;
  /** Prefix label for the page-size select. @default 'Show per page' */
  pageSize: string;
  /** Announcement for the aria-live region when the page changes. @default (page, total) => 'Page {page} of {total}' */
  pageStatus: (page: number, pageCount: number) => string;
  /** Title shown above the page-jump modal on mobile when `showModalTitle` is true. @default 'Select page' */
  pageTitle: string;
  /** Title shown above the page-size modal on mobile when `showModalTitle` is true. @default 'Show per page' */
  pageSizeTitle: string;
}
