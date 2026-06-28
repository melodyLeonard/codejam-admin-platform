import type { AdminNavKey } from '../../navigation/adminNav'
import { accessNav, platformNav } from '../../navigation/adminNav'
import shared from './AdminShared.module.css'

const allNav = [...platformNav, ...accessNav]

const sectionCopy: Partial<
  Record<AdminNavKey, { readonly title: string; readonly body: string }>
> = {
  tenants: {
    title: 'Tenants',
    body: 'Each academy runs in its own isolated workspace — data, billing and members never cross.',
  },
  moderation: {
    title: 'Moderation',
    body: 'Review flagged content and learner reports across all tenants.',
  },
  disputes: {
    title: 'Disputes & support',
    body: 'Refund requests and escalations from learners and mentors.',
  },
  users: {
    title: 'Users',
    body: 'Search and manage staff, mentors and learners platform-wide.',
  },
  roles: {
    title: 'Roles & privileges',
    body: 'Define what each role can see and do in the admin console.',
  },
  audit: {
    title: 'Audit log',
    body: 'Immutable record of privileged actions across the platform.',
  },
  settings: {
    title: 'Settings',
    body: 'Platform-wide configuration, integrations and feature flags.',
  },
}

type AdminSectionPageProps = {
  readonly section: AdminNavKey
}

export const AdminSectionPage = ({ section }: AdminSectionPageProps) => {
  const navItem = allNav.find((item) => item.key === section)
  const copy = sectionCopy[section]

  return (
    <div className={shared.page}>
      <h1 className={shared.title}>{copy?.title ?? navItem?.label ?? 'Admin'}</h1>
      <p className={shared.subtitle}>
        {copy?.body ?? 'This section is wired to platform APIs in a later release.'}
      </p>
      <div className={shared.comingSoon}>
        <p>Connected APIs for {navItem?.label ?? section} are not exposed yet.</p>
        <p>Use Finance for live ledger and Paystack reconciliation data.</p>
      </div>
    </div>
  )
}