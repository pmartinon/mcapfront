import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { logoutApi } from '../api/auth'

export function useAuth() {
  const navigate = useNavigate()
  const { user, token, isAuthenticated, setAuth, logout } = useAuthStore()

  const handleLogout = async () => {
    try {
      await logoutApi()
    } catch {
      // Proceed with local logout even if API call fails
    } finally {
      logout()
      navigate('/login', { replace: true })
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    setAuth,
    logout: handleLogout,
  }
}
