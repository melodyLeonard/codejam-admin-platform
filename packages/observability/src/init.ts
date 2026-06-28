import * as Sentry from '@sentry/react'

export type WebAppName = 'shell' | 'studio' | 'admin'

export type InitObservabilityOptions = {
  readonly app: WebAppName
}

const readEnv = (key: string): string | undefined => {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

export const initObservability = ({ app }: InitObservabilityOptions): void => {
  const dsn = readEnv('VITE_SENTRY_DSN')
  if (!dsn) {
    return
  }

  Sentry.init({
    dsn,
    environment:
      readEnv('VITE_SENTRY_ENVIRONMENT') ??
      import.meta.env.MODE ??
      'development',
    release: readEnv('VITE_SENTRY_RELEASE'),
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: Number(readEnv('VITE_SENTRY_TRACES_SAMPLE_RATE') ?? '0.05'),
    beforeSend(event) {
      const status = event.contexts?.response?.status_code
      if (status === 401 || status === 403 || status === 404) {
        return null
      }
      return event
    },
  })

  Sentry.setTag('app', app)
  Sentry.setTag('service', `web-${app}`)
}

export const isObservabilityEnabled = (): boolean => Sentry.isEnabled()