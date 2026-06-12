import { CatalogoPage } from '../../components/catalogos/CatalogoPage'
import { getProyectos, createProyecto, updateProyecto, deleteProyecto } from '../../api/proyectos'

export function CatalogosProyectosPage() {
  return (
    <CatalogoPage
      titulo="Proyectos"
      entidadSingular="Proyecto"
      entidadPlural="proyectos"
      queryKey="proyectos"
      apiFns={{
        list:   getProyectos,
        create: createProyecto,
        update: updateProyecto,
        remove: deleteProyecto,
      }}
    />
  )
}
