export const formatCents = (amountCents: number): string =>
  `₦${(amountCents / 100).toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`