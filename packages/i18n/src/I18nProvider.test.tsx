import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { I18nProvider } from './I18nProvider'
import { useTranslation } from './useTranslation'

const Probe = () => {
  const { locale, setLocale, t } = useTranslation()
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="label">{t('shell.nav.explore')}</span>
      <button type="button" onClick={() => setLocale('ig')}>
        Switch
      </button>
    </div>
  )
}

describe('I18nProvider', () => {
  it('provides translations and updates locale', async () => {
    const user = userEvent.setup()
    render(
      <I18nProvider initialLocale="en">
        <Probe />
      </I18nProvider>,
    )

    expect(screen.getByTestId('label')).toHaveTextContent('Explore')
    await user.click(screen.getByRole('button', { name: 'Switch' }))
    expect(screen.getByTestId('locale')).toHaveTextContent('ig')
    expect(screen.getByTestId('label')).toHaveTextContent('Nyochaa')
    expect(localStorage.getItem('codejam-locale')).toBe('ig')
  })
})