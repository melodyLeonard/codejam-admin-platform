import { CodeJamIcon } from '@codejam/icons'
import styles from './AdminLayout.module.css'

type AdminProfileRowProps = {
  readonly userName: string
  readonly userInitials: string
  readonly roleLabel: string
  readonly onSignOut: () => void
}

export const AdminProfileRow = ({
  userName,
  userInitials,
  roleLabel,
  onSignOut,
}: AdminProfileRowProps) => (
  <div className={styles.profileRow}>
    <span className={styles.profileAvatar}>{userInitials}</span>
    <div className={styles.profileMeta}>
      <div className={styles.profileName}>{userName}</div>
      <div className={styles.profileRole}>{roleLabel}</div>
    </div>
    <button
      type="button"
      className={styles.signOutBtn}
      aria-label="Sign out"
      onClick={onSignOut}
    >
      <CodeJamIcon name="logout" size={17} />
    </button>
  </div>
)