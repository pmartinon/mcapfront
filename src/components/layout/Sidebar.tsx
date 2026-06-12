import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'

interface NavItem {
  label: string
  to: string
}

const roleMenus: Record<string, NavItem[]> = {
  sysadminact: [
    { label: 'Usuarios', to: '/usuarios' },
    { label: 'Roles', to: '/roles' },
    { label: 'Catálogos', to: '/catalogos' },
    { label: 'Configuración', to: '/configuracion' },
  ],
  director: [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Jerarquía', to: '/jerarquia' },
    { label: 'Reportes', to: '/reportes' },
  ],
  coordinador: [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Jerarquía', to: '/jerarquia' },
    { label: 'Reportes', to: '/reportes' },
  ],
  subdirector: [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Jerarquía', to: '/jerarquia' },
    { label: 'Reportes', to: '/reportes' },
  ],
  jefe: [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Jerarquía', to: '/jerarquia' },
    { label: 'Reportes', to: '/reportes' },
  ],
  operativo: [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Mis Actividades', to: '/mis-actividades' },
  ],
}

export function Sidebar() {
  const user = useAuthStore((s) => s.user)
  const sidebarOpen = useUiStore((s) => s.sidebarOpen)

  const rolNombre = user?.rol?.nombre ?? ''
  const menuItems = roleMenus[rolNombre] ?? roleMenus['operativo']

  return (
    <aside
      className={`flex flex-col bg-gray-900 text-gray-100 transition-all duration-300 ${
        sidebarOpen ? 'w-60' : 'w-0 overflow-hidden'
      }`}
      aria-label="Navegación principal"
    >
      {/* Brand */}
      <div className="flex h-16 items-center px-6 border-b border-gray-700">
        <span className="text-lg font-semibold tracking-wide text-white">
          SisActivitis
        </span>
      </div>

      {/* Role badge */}
      {user && (
        <div className="px-6 py-3 border-b border-gray-700">
          <span className="text-xs text-gray-400">
            {user.rol.display_name}
          </span>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul role="list" className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
