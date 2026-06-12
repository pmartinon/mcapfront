interface BadgeActivoProps {
  activo: boolean
}

export function BadgeActivo({ activo }: BadgeActivoProps) {
  return activo ? (
    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
      Activo
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/20">
      Inactivo
    </span>
  )
}
