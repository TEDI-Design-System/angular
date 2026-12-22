export const isStrictlyBetween = (key: number, a: number, b: number): boolean =>
  key > Math.min(a, b) && key < Math.max(a, b);
