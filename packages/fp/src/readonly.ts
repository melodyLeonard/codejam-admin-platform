export type ReadonlyRecord<K extends string, V> = Readonly<Record<K, V>>

export const freezeObject = <T extends object>(value: T): Readonly<T> =>
  Object.freeze(value)

export const mapReadonly =
  <T, U>(items: readonly T[], mapper: (item: T, index: number) => U): readonly U[] =>
    items.map(mapper)