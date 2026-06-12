import { useUiStore } from '../../stores/uiStore'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/Button'

export function Header() {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const { user, logout } = useAuth()

  const displayName = user
    ? `${user.nombre} ${user.apellido_paterno}`
    : ''

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm">
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label="Alternar menú lateral"
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">{displayName}</span>
        <Button variant="secondary" onClick={logout}>
          Cerrar sesión
        </Button>
      </div>
    </header>
  )
}
