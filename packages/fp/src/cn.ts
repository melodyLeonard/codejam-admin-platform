export const cn = (...classes: readonly (string | undefined)[]): string =>
  classes.filter((value): value is string => Boolean(value)).join(' ')