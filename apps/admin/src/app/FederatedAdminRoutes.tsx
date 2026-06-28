import { Route, Routes } from 'react-router-dom'
import { FinancePage } from '../features/finance/FinancePage'
import { OverviewPage } from '../features/overview/OverviewPage'
import { AdminSectionPage } from '../features/shared/AdminSectionPage'
import { AdminGuard } from '../features/shared/AdminGuard'
import { AdminLayout } from '../layout/AdminLayout'

export const FederatedAdminRoutes = () => (
  <AdminGuard>
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="tenants" element={<AdminSectionPage section="tenants" />} />
        <Route
          path="moderation"
          element={<AdminSectionPage section="moderation" />}
        />
        <Route path="disputes" element={<AdminSectionPage section="disputes" />} />
        <Route path="users" element={<AdminSectionPage section="users" />} />
        <Route path="roles" element={<AdminSectionPage section="roles" />} />
        <Route path="audit" element={<AdminSectionPage section="audit" />} />
        <Route path="settings" element={<AdminSectionPage section="settings" />} />
      </Route>
    </Routes>
  </AdminGuard>
)