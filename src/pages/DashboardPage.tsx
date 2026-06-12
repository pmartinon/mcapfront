import { useAuthStore } from '../stores/authStore'

export function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  const displayName = user
    ? `${user.nombre} ${user.apellido_paterno}`
    : 'Usuario'

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Bienvenido, <span className="font-semibold">{displayName}</span>
      </p>

      {user && (
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
          <h2 className="text-base font-semibold text-gray-700">
            Información de sesión
          </h2>
          <dl className="mt-3 space-y-2 text-sm text-gray-600">
            <div className="flex gap-2">
              <dt className="font-medium text-gray-700">Rol:</dt>
              <dd>{user.rol.display_name}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-700">Email:</dt>
              <dd>{user.email}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  )
}
