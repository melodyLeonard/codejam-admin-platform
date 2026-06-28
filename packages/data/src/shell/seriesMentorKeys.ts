export const seriesMentorKey = (courseId: string): string | undefined =>
  (
    {
      js: 'tunde',
      react: 'tunde',
      py: 'ada',
      ui: 'bisi',
      flutter: 'emeka',
      node: 'adaeze',
    } as const satisfies Record<string, string>
  )[courseId]