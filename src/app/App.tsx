import { ErrorBoundary } from '../components/utilities/ErrorBoundary'
import { AppRoutes } from './router'

export function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
    </ErrorBoundary>
  )
}
