import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AiModelsPage from './pages/AiModelsPage'
import MethodologyPage from './pages/MethodologyPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import ProfilePage from './pages/ProfilePage'
import EditProfilePage from './pages/EditProfilePage'
import CompleteProfilePage from './pages/CompleteProfilePage'
import CaseDetailsPage from './pages/CaseDetailsPage'
import AllCasesPage from './pages/AllCasesPage'
import VerifyEmailPage from './pages/VerifyEmailPage'
import ActivityLogPage from './pages/ActivityLogPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
// Admin pages
import AdminDashboardPage from './pages/dashboard/AdminDashboardPage'
import AdminReportsPage from './pages/dashboard/AdminReportsPage'
import AdminSettingsPage from './pages/dashboard/AdminSettingsPage'
import AdminUsersPage from './pages/dashboard/AdminUsersPage'
import AdminCasesPage from './pages/dashboard/AdminCasesPage'
// Admin Layout
import AdminLayout from './components/layout/AdminLayout'

function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const element = document.querySelector(location.hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.pathname, location.hash])

  return null
}

function App() {
  return (
    <AuthProvider>
      <ScrollToHash />
      <Routes>
        {/* Public routes without admin layout */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/ai-models" element={<AiModelsPage />} />
        <Route path="/methodology" element={<MethodologyPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/edit-profile" element={<EditProfilePage />} />
        <Route path="/complete-profile" element={<CompleteProfilePage />} />
        <Route path="/case-details/:id" element={<CaseDetailsPage />} />
        <Route path="/all-cases" element={<AllCasesPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/activity-log" element={<ActivityLogPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        
        {/* Admin routes with admin layout */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/cases" element={<AdminCasesPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App