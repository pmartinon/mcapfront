import { Outlet } from 'react-router-dom'
import { CatalogosSubNav } from './CatalogosSubNav'

export function CatalogosLayout() {
  return (
    <div>
      <CatalogosSubNav />
      <Outlet />
    </div>
  )
}
