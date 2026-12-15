import { HostAttributeToken, Signal, computed, inject } from "@angular/core";

export interface GroupName {
  labelledby: Signal<string | null>;
  label: Signal<string | null>;
}

/**
 * Resolves a group's `aria-labelledby` and `aria-label`: its own visible label
 * first, then the `ariaLabelledby` / `ariaLabel` inputs, then the attributes
 * written on the host element, which the host bindings would otherwise remove.
 */
export function groupName(source: {
  label: () => string | undefined;
  labelId: string;
  ariaLabelledby: () => string | undefined;
  ariaLabel: () => string | undefined;
  /** Returns true when an enclosing group names it instead. */
  unnamed?: () => boolean;
}): GroupName {
  const hostLabelledby = inject(new HostAttributeToken("aria-labelledby"), {
    optional: true,
  });
  const hostLabel = inject(new HostAttributeToken("aria-label"), {
    optional: true,
  });

  const labelledby = computed(() => {
    if (source.unnamed?.()) return null;
    if (source.label()) return source.labelId;
    return source.ariaLabelledby() ?? hostLabelledby ?? null;
  });

  return {
    labelledby,
    label: computed(() =>
      source.unnamed?.() || labelledby()
        ? null
        : (source.ariaLabel() ?? hostLabel ?? null),
    ),
  };
}
