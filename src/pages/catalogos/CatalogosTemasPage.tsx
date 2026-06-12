import { CatalogoPage } from '../../components/catalogos/CatalogoPage'
import { getTemas, createTema, updateTema, deleteTema } from '../../api/temas'

export function CatalogosTemasPage() {
  return (
    <CatalogoPage
      titulo="Temas"
      entidadSingular="Tema"
      entidadPlural="temas"
      queryKey="temas"
      apiFns={{
        list:   getTemas,
        create: createTema,
        update: updateTema,
        remove: deleteTema,
      }}
    />
  )
}
