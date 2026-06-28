import { CodeJamIcon } from '@codejam/icons'
import styles from './AdminLayout.module.css'

export const AdminTopbar = () => (
  <header className={styles.topbar}>
    <button type="button" className={styles.tenantBtn}>
      <CodeJamIcon name="building-community" size={17} />
      All tenants
      <CodeJamIcon name="chevron-down" size={14} />
    </button>
    <div className={styles.searchBox}>
      <CodeJamIcon name="search" size={16} />
      <span>Search tenants, users, courses…</span>
      <span className={styles.searchHint}>⌘K</span>
    </div>
    <div className={styles.topbarActions}>
      <span className={styles.statusPill}>
        <span className={styles.statusDot} />
        All systems operational
      </span>
      <button type="button" className={styles.signOutBtn} aria-label="Notifications">
        <CodeJamIcon name="bell" size={18} />
      </button>
    </div>
  </header>
)