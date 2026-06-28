export type AdminNavKey =
  | 'overview'
  | 'tenants'
  | 'moderation'
  | 'finance'
  | 'disputes'
  | 'users'
  | 'roles'
  | 'audit'
  | 'settings'

type NavItem = {
  readonly key: AdminNavKey
  readonly label: string
  readonly icon: string
  readonly path: string
  readonly badge?: string
}

export const platformNav: readonly NavItem[] = [
  { key: 'overview', label: 'Overview', icon: 'layout-dashboard', path: '/admin' },
  {
    key: 'tenants',
    label: 'Tenants',
    icon: 'building-community',
    path: '/admin/tenants',
  },
  {
    key: 'moderation',
    label: 'Moderation',
    icon: 'flag',
    path: '/admin/moderation',
    badge: '4',
  },
  { key: 'finance', label: 'Finance', icon: 'cash', path: '/admin/finance' },
  {
    key: 'disputes',
    label: 'Disputes',
    icon: 'receipt-refund',
    path: '/admin/disputes',
  },
]

export const accessNav: readonly NavItem[] = [
  { key: 'users', label: 'Users', icon: 'users', path: '/admin/users' },
  {
    key: 'roles',
    label: 'Roles & privileges',
    icon: 'shield-cog',
    path: '/admin/roles',
  },
  { key: 'audit', label: 'Audit log', icon: 'history', path: '/admin/audit' },
  { key: 'settings', label: 'Settings', icon: 'settings', path: '/admin/settings' },
]