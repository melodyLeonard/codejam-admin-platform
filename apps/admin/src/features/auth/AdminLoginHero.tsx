import { CodeJamIcon } from '@codejam/icons'
import styles from './AdminLoginPage.module.css'

export const AdminLoginHero = () => (
  <div className={styles.hero}>
    <div className={styles.heroOrbA} />
    <div className={styles.heroOrbB} />
    <div className={styles.heroBrand}>
      <span className={styles.heroIcon}>
        <CodeJamIcon name="code" size={20} />
      </span>
      <span className={styles.heroTitle}>CodeJam</span>
      <span className={styles.heroBadge}>ADMIN</span>
    </div>
    <div>
      <h1 className={styles.heroHeadline}>
        The control room for the whole platform
      </h1>
      <p className={styles.heroCopy}>
        Manage every academy, user, role and naira moving through CodeJam —
        from one multitenant console.
      </p>
    </div>
    <div className={styles.heroFoot}>
      Restricted access · all activity is audit-logged
    </div>
  </div>
)