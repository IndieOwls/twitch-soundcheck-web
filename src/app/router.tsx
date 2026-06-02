import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

// ── Lazy-loaded route components ──────────────────────────────────
const HomeScreen = lazy(() =>
  import('../pages/HomeScreen').then((m) => ({ default: m.HomeScreen })),
)
const AboutScreen = lazy(() =>
  import('../pages/AboutScreen').then((m) => ({ default: m.AboutScreen })),
)
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function Loader() {
  return <p style={{ padding: '2rem', color: '#666' }}>Loading...</p>
}

export function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/about" element={<AboutScreen />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
