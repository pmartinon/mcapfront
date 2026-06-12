import { useState, useCallback } from 'react'
import { useQueryClient, useMutation, useQuery } from '@tanstack/react-query'
import { Button } from '../ui/Button'
import { BadgeActivo } from '../ui/BadgeActivo'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { CatalogoModal } from './CatalogoModal'
import { useToast } from '../../hooks/useToast'
import type { PaginatedResponse, StoreCatalogoSimple, UpdateCatalogoSimple } from '../../types/catalogos'

interface CatalogoItem {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
}

interface CatalogoPageProps<T extends CatalogoItem> {
  titulo: string
  entidadSingular: string
  entidadPlural: string
  queryKey: string
  apiFns: {
    list: (params: object) => Promise<PaginatedResponse<T>>
    create: (data: StoreCatalogoSimple) => Promise<T>
    update: (id: number, data: UpdateCatalogoSimple) => Promise<T>
    remove: (id: number) => Promise<void>
  }
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useState(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  })
  return debounced
}

function SkeletonRow() {
  return (
    <tr>
      <td className="px-4 py-3"><div className="h-4 w-20 rounded bg-gray-200 animate-pulse" /></td>
      <td className="px-4 py-3"><div className="h-4 w-48 rounded bg-gray-200 animate-pulse" /></td>
      <td className="px-4 py-3"><div className="h-5 w-16 rounded-full bg-gray-200 animate-pulse" /></td>
      <td className="px-4 py-3">
        <div className="flex justify-end gap-1">
          <div className="h-7 w-7 rounded bg-gray-200 animate-pulse" />
          <div className="h-7 w-7 rounded bg-gray-200 animate-pulse" />
          <div className="h-7 w-7 rounded bg-gray-200 animate-pulse" />
        </div>
      </td>
    </tr>
  )
}

export function CatalogoPage<T extends CatalogoItem>({
  titulo,
  entidadSingular,
  entidadPlural,
  queryKey,
  apiFns,
}: CatalogoPageProps<T>) {
  const toast = useToast()
  const qc = useQueryClient()

  const [search, setSearch] = useState('')
  const [filtroActivo, setFiltroActivo] = useState('')
  const [page, setPage] = useState(1)
  const PER_PAGE = 15

  const debouncedSearch = useDebounce(search, 400)

  const params = { search: debouncedSearch || undefined, activo: filtroActivo || undefined, per_page: PER_PAGE, page }

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: [queryKey, params],
    queryFn: () => apiFns.list(params),
    retry: 2,
  })

  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState<T | null>(null)
  const [confirmItem, setConfirmItem] = useState<T | null>(null)
  const [apiErrors, setApiErrors] = useState<Record<string, string[]> | undefined>()
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const createMut = useMutation({
    mutationFn: (d: StoreCatalogoSimple) => apiFns.create(d),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] })
      setModalOpen(false)
      toast.success(`${entidadSingular} creado correctamente.`)
    },
    onError: (err: any) => {
      if (err.response?.status === 422) setApiErrors(err.response.data.errors)
      else toast.error('Error inesperado. Intenta de nuevo.')
    },
  })

  const updateMut = useMutation({
    mutationFn: ({ id, d }: { id: number; d: UpdateCatalogoSimple }) => apiFns.update(id, d),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] })
      setModalOpen(false)
      setEditItem(null)
      toast.success(`${entidadSingular} actualizado correctamente.`)
    },
    onError: (err: any) => {
      if (err.response?.status === 422) setApiErrors(err.response.data.errors)
      else toast.error('Error inesperado. Intenta de nuevo.')
    },
  })

  const deleteMut = useMutation({
    mutationFn: (id: number) => apiFns.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] })
      setConfirmItem(null)
      setDeleteError(null)
      toast.success(`${entidadSingular} eliminado correctamente.`)
    },
    onError: (err: any) => {
      if (err.response?.status === 422) setDeleteError(err.response.data.message)
      else toast.error('Error inesperado. Intenta de nuevo.')
    },
  })

  const toggleMut = useMutation({
    mutationFn: ({ id, activo }: { id: number; activo: boolean }) => apiFns.update(id, { activo }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [queryKey] }),
    onError: () => toast.error('No se pudo cambiar el estado.'),
  })

  const openCreate = useCallback(() => {
    setEditItem(null)
    setApiErrors(undefined)
    setModalOpen(true)
  }, [])

  const openEdit = useCallback((item: T) => {
    setEditItem(item)
    setApiErrors(undefined)
    setModalOpen(true)
  }, [])

  const openConfirm = useCallback((item: T) => {
    setConfirmItem(item)
    setDeleteError(null)
  }, [])

  async function handleSubmit(d: StoreCatalogoSimple | UpdateCatalogoSimple) {
    if (editItem) await updateMut.mutateAsync({ id: editItem.id, d })
    else await createMut.mutateAsync(d as StoreCatalogoSimple)
  }

  const items = data?.data ?? []
  const meta  = data?.meta
  const totalPaginas = meta?.last_page ?? 1

  function limpiarFiltros() {
    setSearch('')
    setFiltroActivo('')
    setPage(1)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">
          {titulo}
          {isFetching && !isLoading && (
            <svg className="inline ml-2 h-4 w-4 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
        </h1>
        <Button variant="primary" onClick={openCreate}>+ Nuevo</Button>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            placeholder="Buscar por clave o nombre..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 pl-9 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select
          value={filtroActivo}
          onChange={(e) => { setFiltroActivo(e.target.value); setPage(1) }}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos</option>
          <option value="1">Activos</option>
          <option value="0">Inactivos</option>
        </select>
      </div>

      {/* Tabla */}
      {isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="text-sm font-medium text-red-700 mb-2">No se pudo cargar la información</p>
          <Button variant="secondary" onClick={() => refetch()}>Reintentar</Button>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide w-36">Clave</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Nombre</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide w-24">Estado</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wide w-32">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                : items.length === 0
                ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <svg className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z" />
                        </svg>
                        <p className="text-sm text-gray-500">
                          {search || filtroActivo
                            ? 'No se encontraron resultados con los filtros aplicados'
                            : `No hay ${entidadPlural} registrados aún`}
                        </p>
                        {(search || filtroActivo) ? (
                          <button onClick={limpiarFiltros} className="text-sm text-blue-600 hover:text-blue-700 underline">
                            Limpiar filtros
                          </button>
                        ) : (
                          <Button variant="primary" onClick={openCreate}>+ Crear el primero</Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
                : items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{item.clave}</td>
                    <td className="px-4 py-3 text-gray-900 max-w-xs truncate">{item.nombre}</td>
                    <td className="px-4 py-3"><BadgeActivo activo={item.activo} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {/* Editar */}
                        <button
                          onClick={() => openEdit(item)}
                          title="Editar"
                          aria-label={`Editar ${item.nombre}`}
                          className="rounded p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                          </svg>
                        </button>
                        {/* Toggle activo */}
                        <button
                          onClick={() => toggleMut.mutate({ id: item.id, activo: !item.activo })}
                          title={item.activo ? 'Desactivar' : 'Activar'}
                          aria-label={item.activo ? `Desactivar ${item.nombre}` : `Activar ${item.nombre}`}
                          className={`rounded p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1
                            ${item.activo
                              ? 'text-gray-400 hover:text-amber-600 hover:bg-amber-50 focus-visible:ring-amber-500'
                              : 'text-gray-400 hover:text-green-600 hover:bg-green-50 focus-visible:ring-green-500'
                            }`}
                        >
                          {item.activo ? (
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                          ) : (
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                          )}
                        </button>
                        {/* Eliminar */}
                        <button
                          onClick={() => openConfirm(item)}
                          title="Eliminar"
                          aria-label={`Eliminar ${item.nombre}`}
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

          {/* Paginación */}
          {meta && meta.total > 0 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Mostrando {(meta.current_page - 1) * meta.per_page + 1}–{Math.min(meta.current_page * meta.per_page, meta.total)} de {meta.total}
              </p>
              <div className="flex items-center gap-1">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <span className="px-2 text-sm text-gray-600">{page} / {totalPaginas}</span>
                <button
                  disabled={page === totalPaginas}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal crear/editar */}
      <CatalogoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        item={editItem}
        entidadLabel={entidadSingular}
        isPending={createMut.isPending || updateMut.isPending}
        apiErrors={apiErrors}
      />

      {/* Confirm eliminar */}
      <ConfirmDialog
        isOpen={!!confirmItem}
        onClose={() => { setConfirmItem(null); setDeleteError(null) }}
        onConfirm={() => confirmItem && deleteMut.mutate(confirmItem.id)}
        title={`Eliminar ${entidadSingular}`}
        message={`¿Eliminar "${confirmItem?.nombre}"? Esta acción no se puede deshacer.`}
        isPending={deleteMut.isPending}
        errorMessage={deleteError}
      />
    </div>
  )
}
