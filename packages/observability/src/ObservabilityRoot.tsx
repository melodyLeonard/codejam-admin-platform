import * as Sentry from '@sentry/react'
import type { ReactNode } from 'react'

type ObservabilityRootProps = {
  readonly children: ReactNode
}

export const ObservabilityRoot = ({ children }: ObservabilityRootProps) => (
  <Sentry.ErrorBoundary fallback={<p role="alert">Something went wrong.</p>}>
    {children}
  </Sentry.ErrorBoundary>
)