import '@codejam/tokens'
import { StrictMode } from 'react'
import { AdminApp } from './app/AdminApp'

const AdminRemote = () => (
  <StrictMode>
    <AdminApp federated />
  </StrictMode>
)

export default AdminRemote