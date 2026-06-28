import { CodeJamIcon } from '@codejam/icons'
import styles from './AdminLoginPage.module.css'

type AdminLoginCardProps = {
  readonly onSignIn: () => void
}

export const AdminLoginCard = ({ onSignIn }: AdminLoginCardProps) => (
  <div className={styles.panel}>
    <div className={styles.card}>
      <div className={styles.cardBrand}>
        <span className={styles.cardIcon}>
          <CodeJamIcon name="code" size={18} />
        </span>
        <span className={styles.cardTitle}>CodeJam Admin</span>
      </div>
      <h2 className={styles.signInTitle}>Sign in</h2>
      <p className={styles.signInHint}>Use your CodeJam staff account.</p>
      <button type="button" className={styles.ssoBtn} onClick={onSignIn}>
        Continue with SSO
        <CodeJamIcon name="arrow-right" size={18} />
      </button>
      <p className={styles.secureNote}>
        <CodeJamIcon name="shield-lock" size={13} /> Protected by OAuth
      </p>
    </div>
  </div>
)