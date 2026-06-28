export const compose2 =
  <A, B, C>(fn2: (input: B) => C, fn1: (input: A) => B) =>
  (value: A): C =>
    fn2(fn1(value))

export const compose3 =
  <A, B, C, D>(fn3: (input: C) => D, fn2: (input: B) => C, fn1: (input: A) => B) =>
  (value: A): D =>
    fn3(fn2(fn1(value)))