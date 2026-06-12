import { useState, useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/ui/Button'
import { BadgeActivo } from '../../components/ui/BadgeActivo'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { CombinacionModal } from '../../components/catalogos/CombinacionModal'
import { CombinacionEditModal } from '../../components/catalogos/CombinacionEditModal'
import { useToast } from '../../hooks/useToast'
import {
  useCombinaciones,
  useCreateCombinacion,
  useUpdateCombinacion,
  useDeleteCombinacion,
} from '../../hooks/useCatalogo'
import { useProyectos, useTemas, useTareas, useProductos } from '../../hooks/useCatalogo'
import type { CatalogoCombinacion, CombinacionParams } from '../../types/catalogos'

function SkeletonRow() {
  return (
    <tr>
      {Array.from({ length: 6 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 rounded bg-gray-200 animate-pulse" style={{ width: i === 5 ? '3rem' : '100%' }} />
        </td>
      ))}
    </tr>
  )
}

export function CatalogosCombinacionesPage() {
  const toast = useToast()
  const qc = useQueryClient()

  const [filtros, setFiltros] = useState<CombinacionParams>({ per_page: 15, page: 1 })
  const [createOpen, setCreateOpen]     = useState(false)
  const [editItem, setEditItem]         = useState<CatalogoCombinacion | null>(null)
  const [confirmItem, setConfirmItem]   = useState<CatalogoCombinacion | null>(null)
  const [createApiError, setCreateApiError] = useState<string | null>(null)
  const [deleteError, setDeleteError]   = useState<string | null>(null)

  const { data, isLoading, isFetching, isError, refetch } = useCombinaciones(filtros)

  const { data: proyectosData } = useProyectos({ activo: '1', per_page: 200 })
  const { data: temasData }     = useTemas({ activo: '1', per_page: 200 })
  const { data: tareasData }    = useTareas({ activo: '1', per_page: 200 })
  const { data: productosData } = useProductos({ activo: '1', per_page: 200 })

  const createMut = useCreateCombinacion()
  const updateMut = useUpdateCombinacion()
  const deleteMut = useDeleteCombinacion()

  const setFiltro = (key: keyof CombinacionParams, value: string) =>
    setFiltros((f) => ({ ...f, [key]: value || undefined, page: 1 }))

  const limpiarFiltros = () => setFiltros({ per_page: 15, page: 1 })

  const hayFiltros = !!(filtros.proyecto_id || filtros.tema_id || filtros.tarea_id || filtros.producto_id || filtros.activo)

  const makeOptions = (items?: { id: number; clave: string; nombre: string }[]) =>
    items?.map((i) => ({ value: i.id, label: `${i.clave} — ${i.nombre}` })) ?? []

  const openCreate = useCallback(() => {
    setCreateApiError(null)
    setCreateOpen(true)
  }, [])

  async function handleCreate(data: { proyecto_id: number; tema_id: number; tarea_id: number; producto_id: number }) {
    try {
      await createMut.mutateAsync(data)
      setCreateOpen(false)
      toast.success('Combinación creada correctamente.')
    } catch (err: any) {
      if (err.response?.status === 422) setCreateApiError(err.response.data.message ?? 'Combinación duplicada.')
      else toast.error('Error inesperado. Intenta de nuevo.')
    }
  }

  async function handleUpdate(combinacionData: { activo: boolean }) {
    if (!editItem) return
    try {
      await updateMut.mutateAsync({ id: editItem.id, data: combinacionData })
      setEditItem(null)
      toast.success('Combinación actualizada correctamente.')
    } catch {
      toast.error('Error inesperado. Intenta de nuevo.')
    }
  }

  function handleDelete() {
    if (!confirmItem) return
    deleteMut.mutate(confirmItem.id, {
      onSuccess: () => {
        setConfirmItem(null)
        setDeleteError(null)
        toast.success('Combinación eliminada correctamente.')
      },
      onError: (err: any) => {
        if (err.response?.status === 422) setDeleteError(err.response.data.message)
        else toast.error('Error inesperado.')
      },
    })
  }

  const items = data?.data ?? []
  const meta  = data?.meta
  const totalPaginas = meta?.last_page ?? 1
  const page = filtros.page ?? 1

  const selectClasses = 'rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">
          Combinaciones de Catálogo
          {isFetching && !isLoading && (
            <svg className="inline ml-2 h-4 w-4 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
        </h1>
        <Button variant="primary" onClick={openCreate}>+ Nueva</Button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <select className={selectClasses} value={filtros.proyecto_id ?? ''} onChange={(e) => setFiltro('proyecto_id', e.target.value)}>
          <option value="">Todos los Proyectos</option>
          {makeOptions(proyectosData?.data).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select className={selectClasses} value={filtros.tema_id ?? ''} onChange={(e) => setFiltro('tema_id', e.target.value)}>
          <option value="">Todos los Temas</option>
          {makeOptions(temasData?.data).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select className={selectClasses} value={filtros.tarea_id ?? ''} onChange={(e) => setFiltro('tarea_id', e.target.value)}>
          <option value="">Todas las Tareas</option>
          {makeOptions(tareasData?.data).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select className={selectClasses} value={filtros.producto_id ?? ''} onChange={(e) => setFiltro('producto_id', e.target.value)}>
          <option value="">Todos los Productos</option>
          {makeOptions(productosData?.data).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select className={selectClasses} value={filtros.activo ?? ''} onChange={(e) => setFiltro('activo', e.target.value)}>
          <option value="">Todos</option>
          <option value="1">Activos</option>
          <option value="0">Inactivos</option>
        </select>
        {hayFiltros && (
          <button onClick={limpiarFiltros} className="text-xs text-gray-500 hover:text-gray-700 underline">
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Tabla */}
      {isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="text-sm font-medium text-red-700 mb-2">No se pudo cargar la información</p>
          <Button variant="secondary" onClick={() => refetch()}>Reintentar</Button>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Proyecto', 'Tema', 'Tarea', 'Producto', 'Estado', 'Acciones'].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide ${i === 5 ? 'text-right' : 'text-left'}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                : items.length === 0
                ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center">
                      <p className="text-sm text-gray-500">
                        {hayFiltros
                          ? 'No se encontraron resultados con los filtros aplicados'
                          : 'No hay combinaciones registradas aún'}
                      </p>
                      {hayFiltros
                        ? <button onClick={limpiarFiltros} className="text-sm text-blue-600 hover:text-blue-700 underline mt-2 block mx-auto">Limpiar filtros</button>
                        : <Button variant="primary" onClick={openCreate} className="mt-3">+ Crear la primera</Button>
                      }
                    </td>
                  </tr>
                )
                : items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    {(['proyecto', 'tema', 'tarea', 'producto'] as const).map((campo) => (
                      <td key={campo} className="px-4 py-3">
                        <span className="block text-xs font-mono text-gray-500">{item[campo].clave}</span>
                        <span className="block text-sm text-gray-900 truncate max-w-[140px]">{item[campo].nombre}</span>
                      </td>
                    ))}
                    <td className="px-4 py-3"><BadgeActivo activo={item.activo} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditItem(item)}
                          title="Editar"
                          className="rounded p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                          </svg>
                        </button>
                        <button
                          onClick={() => { setConfirmItem(item); setDeleteError(null) }}
                          title="Eliminar"
                          className="rounded p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>

          {meta && meta.total > 0 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Mostrando {(page - 1) * (meta.per_page) + 1}–{Math.min(page * meta.per_page, meta.total)} de {meta.total}
              </p>
              <div className="flex items-center gap-1">
                <button
                  disabled={page === 1}
                  onClick={() => setFiltros((f) => ({ ...f, page: (f.page ?? 1) - 1 }))}
                  className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <span className="px-2 text-sm text-gray-600">{page} / {totalPaginas}</span>
                <button
                  disabled={page === totalPaginas}
                  onClick={() => setFiltros((f) => ({ ...f, page: (f.page ?? 1) + 1 }))}
                  className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <CombinacionModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreate}
        isPending={createMut.isPending}
        apiError={createApiError}
      />

      <CombinacionEditModal
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        onSubmit={handleUpdate}
        combinacion={editItem}
        isPending={updateMut.isPending}
      />

      <ConfirmDialog
        isOpen={!!confirmItem}
        onClose={() => { setConfirmItem(null); setDeleteError(null) }}
        onConfirm={handleDelete}
        title="Eliminar Combinación"
        message="¿Eliminar esta combinación? Esta acción no se puede deshacer."
        isPending={deleteMut.isPending}
        errorMessage={deleteError}
      />
    </div>
  )
}
