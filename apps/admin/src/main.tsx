import '@codejam/tokens'
import { initObservability, ObservabilityRoot } from '@codejam/observability'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AdminApp } from './app/AdminApp'

initObservability({ app: 'admin' })

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Admin root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <ObservabilityRoot>
      <BrowserRouter>
        <AdminApp />
      </BrowserRouter>
    </ObservabilityRoot>
  </StrictMode>,
)