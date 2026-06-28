import { GraphqlProvider } from '@codejam/graphql'
import { I18nProvider } from '@codejam/i18n'
import { AdminRoutes } from './AdminRoutes'
import { FederatedAdminRoutes } from './FederatedAdminRoutes'

type AdminAppProps = {
  readonly federated?: boolean
}

export const AdminApp = ({ federated = false }: AdminAppProps) => (
  <I18nProvider>
    <GraphqlProvider>
      {federated ? <FederatedAdminRoutes /> : <AdminRoutes />}
    </GraphqlProvider>
  </I18nProvider>
)