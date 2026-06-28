import { useMeQuery } from '@codejam/graphql'
import { useTranslation } from '@codejam/i18n'
import { I18nKeys } from '@codejam/i18n/keys'
import type { ReactNode } from 'react'
import { AdminLoginPage } from '../auth/AdminLoginPage'
import styles from './AdminShared.module.css'

type AdminGuardProps = {
  readonly children: ReactNode
}

export const AdminGuard = ({ children }: AdminGuardProps) => {
  const { t } = useTranslation()
  const meQuery = useMeQuery()

  if (meQuery.loading) {
    return <p className={styles.loading}>{t('admin.guard.loading')}</p>
  }

  if (!meQuery.data?.me) {
    return <AdminLoginPage />
  }

  if (meQuery.data.me.role !== 'superadmin') {
    return (
      <div className={styles.denied}>
        <h1>{t('admin.guard.deniedTitle')}</h1>
        <p>{t(I18nKeys.errors.auth.superadminRequired)}</p>
      </div>
    )
  }

  return children
}