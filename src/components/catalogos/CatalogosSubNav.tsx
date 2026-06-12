import { NavLink } from 'react-router-dom'

const tabs = [
  { label: 'Proyectos',     to: '/catalogos/proyectos' },
  { label: 'Temas',         to: '/catalogos/temas' },
  { label: 'Tareas',        to: '/catalogos/tareas' },
  { label: 'Productos',     to: '/catalogos/productos' },
  { label: 'Combinaciones', to: '/catalogos/combinaciones' },
]

export function CatalogosSubNav() {
  return (
    <nav className="flex border-b border-gray-200 mb-6" aria-label="Secciones de catálogos">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              isActive
                ? 'text-blue-600 border-blue-600'
                : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  )
}
