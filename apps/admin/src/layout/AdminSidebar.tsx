import { CodeJamIcon } from '@codejam/icons'
import { cn } from '@codejam/fp'
import { NavLink } from 'react-router-dom'
import { accessNav, platformNav } from '../navigation/adminNav'
import { AdminProfileRow } from './AdminProfileRow'
import styles from './AdminLayout.module.css'

type AdminSidebarProps = {
  readonly userName: string
  readonly userInitials: string
  readonly roleLabel: string
  readonly onSignOut: () => void
}

const NavSection = ({
  label,
  items,
}: {
  readonly label: string
  readonly items: typeof platformNav
}) => (
  <>
    <div className={styles.sectionLabel}>{label}</div>
    <nav className={styles.navList}>
      {items.map((item) => (
        <NavLink
          key={item.key}
          to={item.path}
          end={item.path === '/admin'}
          className={({ isActive }) =>
            cn(styles.navItem, isActive ? styles.navActive : undefined)
          }
        >
          <CodeJamIcon name={item.icon} size={18} />
          {item.label}
          {item.badge ? (
            <span className={styles.navBadge}>{item.badge}</span>
          ) : null}
        </NavLink>
      ))}
    </nav>
  </>
)

export const AdminSidebar = ({
  userName,
  userInitials,
  roleLabel,
  onSignOut,
}: AdminSidebarProps) => (
  <aside className={styles.sidebar}>
    <div className={styles.brandRow}>
      <span className={styles.brandIcon}>
        <CodeJamIcon name="code" size={18} />
      </span>
      <span className={styles.brandName}>CodeJam</span>
      <span className={styles.brandBadge}>ADMIN</span>
    </div>
    <NavSection label="PLATFORM" items={platformNav} />
    <NavSection label="ACCESS CONTROL" items={accessNav} />
    <AdminProfileRow
      userName={userName}
      userInitials={userInitials}
      roleLabel={roleLabel}
      onSignOut={onSignOut}
    />
  </aside>
)