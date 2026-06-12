import { CatalogoPage } from '../../components/catalogos/CatalogoPage'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../../api/productos'

export function CatalogosProductosPage() {
  return (
    <CatalogoPage
      titulo="Productos"
      entidadSingular="Producto"
      entidadPlural="productos"
      queryKey="productos"
      apiFns={{
        list:   getProductos,
        create: createProducto,
        update: updateProducto,
        remove: deleteProducto,
      }}
    />
  )
}
