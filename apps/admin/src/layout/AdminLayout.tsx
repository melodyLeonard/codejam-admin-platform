import { useMeQuery } from '@codejam/graphql'
import { Outlet } from 'react-router-dom'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopbar } from './AdminTopbar'
import styles from './AdminLayout.module.css'

const resolveInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'AD'

const resolveLogoutUrl = (): string =>
  import.meta.env.VITE_AUTH_LOGOUT_URL ?? 'http://localhost:4000/auth/logout'

export const AdminLayout = () => {
  const meQuery = useMeQuery()
  const me = meQuery.data?.me

  const handleSignOut = () => {
    window.location.assign(resolveLogoutUrl())
  }

  return (
    <div className={styles.shell}>
      <AdminSidebar
        userName={me?.name ?? 'Admin'}
        userInitials={resolveInitials(me?.name ?? 'Admin')}
        roleLabel="Super Admin"
        onSignOut={handleSignOut}
      />
      <div className={styles.main}>
        <AdminTopbar />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}