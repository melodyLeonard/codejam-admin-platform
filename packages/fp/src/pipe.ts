export const pipe =
  <T>(value: T) =>
  <R1>(fn1: (input: T) => R1): R1 =>
    fn1(value)

export const pipe2 =
  <T>(value: T) =>
  <R1, R2>(fn1: (input: T) => R1, fn2: (input: R1) => R2): R2 =>
    fn2(fn1(value))

export const pipe3 =
  <T>(value: T) =>
  <R1, R2, R3>(
    fn1: (input: T) => R1,
    fn2: (input: R1) => R2,
    fn3: (input: R2) => R3,
  ): R3 =>
    fn3(fn2(fn1(value)))