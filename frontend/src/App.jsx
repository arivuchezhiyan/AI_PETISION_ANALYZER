import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CitizenDashboard from './pages/CitizenDashboard'
import MyPetitions from './pages/MyPetitions'
import SubmitPetition from './pages/SubmitPetition'
import TrackPetition from './pages/TrackPetition'
import AdminDashboard from './pages/AdminDashboard'
import DepartmentView from './pages/DepartmentView'

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Citizen routes */}
          <Route
            path="/citizen/dashboard"
            element={
              <ProtectedRoute requiredRole="citizen">
                <CitizenDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/petitions"
            element={
              <ProtectedRoute requiredRole="citizen">
                <MyPetitions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/submit"
            element={
              <ProtectedRoute requiredRole="citizen">
                <SubmitPetition />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/track"
            element={
              <ProtectedRoute requiredRole="citizen">
                <TrackPetition />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/track/:id"
            element={
              <ProtectedRoute requiredRole="citizen">
                <TrackPetition />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Officer routes */}
          <Route
            path="/officer/dashboard"
            element={
              <ProtectedRoute requiredRole="officer">
                <DepartmentView />
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
