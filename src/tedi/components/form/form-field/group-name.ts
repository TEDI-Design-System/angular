import { computed } from "@angular/core";
import { hostAttribute } from "./host-attribute";

/**
 * Names a group through `aria-labelledby` and `aria-label` on its host: its
 * own visible label first, then the `ariaLabelledby` / `ariaLabel` inputs.
 * Without either, the attributes the consumer writes or binds on the host stay.
 */
export function bindGroupName(source: {
  label: () => string | undefined;
  labelId: string;
  ariaLabelledby: () => string | undefined;
  ariaLabel: () => string | undefined;
  /** Returns true when an enclosing group names it instead. */
  unnamed?: () => boolean;
}): void {
  const labelledby = computed(() => {
    if (source.unnamed?.()) return null;
    if (source.label()) return source.labelId;
    return source.ariaLabelledby() ?? null;
  });

  hostAttribute("aria-labelledby", labelledby);
  hostAttribute("aria-label", () =>
    source.unnamed?.() || labelledby() ? null : (source.ariaLabel() ?? null),
  );
}
