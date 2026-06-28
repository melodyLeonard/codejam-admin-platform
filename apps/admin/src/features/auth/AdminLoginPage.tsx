import { AdminLoginCard } from './AdminLoginCard'
import { AdminLoginHero } from './AdminLoginHero'
import styles from './AdminLoginPage.module.css'

const resolveLoginUrl = (): string =>
  import.meta.env.VITE_AUTH_LOGIN_URL ?? 'http://localhost:4000/auth/login'

export const AdminLoginPage = () => {
  const handleSignIn = () => {
    window.location.assign(resolveLoginUrl())
  }

  return (
    <div className={styles.shell}>
      <AdminLoginHero />
      <AdminLoginCard onSignIn={handleSignIn} />
    </div>
  )
}