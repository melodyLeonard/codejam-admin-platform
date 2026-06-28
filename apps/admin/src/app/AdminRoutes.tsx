import { Navigate, Route, Routes } from 'react-router-dom'
import { FinancePage } from '../features/finance/FinancePage'
import { OverviewPage } from '../features/overview/OverviewPage'
import { AdminSectionPage } from '../features/shared/AdminSectionPage'
import { AdminGuard } from '../features/shared/AdminGuard'
import { AdminLayout } from '../layout/AdminLayout'

export const AdminRoutes = () => (
  <AdminGuard>
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<OverviewPage />} />
        <Route path="/admin/finance" element={<FinancePage />} />
        <Route
          path="/admin/tenants"
          element={<AdminSectionPage section="tenants" />}
        />
        <Route
          path="/admin/moderation"
          element={<AdminSectionPage section="moderation" />}
        />
        <Route
          path="/admin/disputes"
          element={<AdminSectionPage section="disputes" />}
        />
        <Route path="/admin/users" element={<AdminSectionPage section="users" />} />
        <Route path="/admin/roles" element={<AdminSectionPage section="roles" />} />
        <Route path="/admin/audit" element={<AdminSectionPage section="audit" />} />
        <Route
          path="/admin/settings"
          element={<AdminSectionPage section="settings" />}
        />
      </Route>
    </Routes>
  </AdminGuard>
)