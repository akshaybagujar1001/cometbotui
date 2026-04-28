import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { isAuthenticated } from '@/auth'
import { LoginPage } from '@/components/auth/LoginPage'
import { CometDashboard } from '@/components/dashboard/CometDashboard'

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <CometDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
