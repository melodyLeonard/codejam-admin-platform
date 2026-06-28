import { useApolloClient } from '@apollo/client/react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { GraphqlProvider } from './GraphqlProvider'

const ClientProbe = () => {
  const client = useApolloClient()
  return <span data-testid="has-client">{client ? 'yes' : 'no'}</span>
}

describe('GraphqlProvider', () => {
  it('provides an Apollo client to children', () => {
    render(
      <GraphqlProvider>
        <ClientProbe />
      </GraphqlProvider>,
    )

    expect(screen.getByTestId('has-client')).toHaveTextContent('yes')
  })

  it('renders children', () => {
    render(
      <GraphqlProvider>
        <p>child content</p>
      </GraphqlProvider>,
    )

    expect(screen.getByText('child content')).toBeInTheDocument()
  })
})