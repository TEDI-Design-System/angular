import {
  HostAttributeToken,
  InjectionToken,
  Signal,
  computed,
  inject,
  signal,
} from "@angular/core";

export interface ControlDescribedBy {
  attribute: Signal<string | null>;
  /** Only the ids passed to `set`. */
  ids: Signal<string[]>;
  set(ids: string[]): void;
}

/**
 * Collects a control's `aria-describedby` ids: the ones set on its host
 * element, those passed to `setDescribedBy`, and last the id of the control's
 * own feedback text when `feedbackId` returns one.
 */
export function controlDescribedBy(
  feedbackId?: () => string | null,
): ControlDescribedBy {
  const hostAttribute = inject(new HostAttributeToken("aria-describedby"), {
    optional: true,
  });
  const hostIds = hostAttribute?.split(/\s+/) ?? [];
  const pushed = signal<string[]>([]);

  return {
    attribute: computed(() => {
      const ids = [...hostIds, ...pushed(), feedbackId?.()].filter(Boolean);
      return ids.length ? [...new Set(ids)].join(" ") : null;
    }),
    ids: pushed.asReadonly(),
    set: (ids) => pushed.set(ids),
  };
}

/** A control that accepts ids of elements describing it, such as its error text. */
export interface DescribableControl {
  setDescribedBy(ids: string[]): void;
}

/**
 * Lets a container find the control inside it and link a description to it.
 * Provided by controls that implement `setDescribedBy`.
 */
export const TEDI_DESCRIBABLE_CONTROL = new InjectionToken<DescribableControl>(
  "TEDI_DESCRIBABLE_CONTROL",
);
