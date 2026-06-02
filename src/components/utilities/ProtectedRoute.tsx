import { Navigate, Outlet } from 'react-router-dom'
import { useCurrentUser } from '../../hooks/useCurrentUser'

export function ProtectedRoute() {
  const { data, loading } = useCurrentUser()

  if (loading) return <p>Loading...</p>
  if (!data?.meta?.user) return <Navigate to="/login" replace />

  return <Outlet />
}
