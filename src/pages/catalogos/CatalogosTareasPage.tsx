import { CatalogoPage } from '../../components/catalogos/CatalogoPage'
import { getTareas, createTarea, updateTarea, deleteTarea } from '../../api/tareas'

export function CatalogosTareasPage() {
  return (
    <CatalogoPage
      titulo="Tareas"
      entidadSingular="Tarea"
      entidadPlural="tareas"
      queryKey="tareas"
      apiFns={{
        list:   getTareas,
        create: createTarea,
        update: updateTarea,
        remove: deleteTarea,
      }}
    />
  )
}
