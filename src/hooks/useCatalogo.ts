import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getProyectos, createProyecto, updateProyecto, deleteProyecto } from '../api/proyectos'
import { getTemas, createTema, updateTema, deleteTema } from '../api/temas'
import { getTareas, createTarea, updateTarea, deleteTarea } from '../api/tareas'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../api/productos'
import { getCombinaciones, createCombinacion, updateCombinacion, deleteCombinacion } from '../api/catalogoCombinaciones'
import type {
  CatalogoSimpleParams,
  CombinacionParams,
  StoreCatalogoSimple,
  UpdateCatalogoSimple,
  StoreCombinacion,
  UpdateCombinacion,
} from '../types/catalogos'

// ── Proyectos ──────────────────────────────────────────────────────────────

export function useProyectos(params?: CatalogoSimpleParams) {
  return useQuery({
    queryKey: ['proyectos', params],
    queryFn: () => getProyectos(params),
    retry: 2,
  })
}

export function useCreateProyecto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: StoreCatalogoSimple) => createProyecto(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['proyectos'] }),
  })
}

export function useUpdateProyecto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCatalogoSimple }) => updateProyecto(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['proyectos'] }),
  })
}

export function useDeleteProyecto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteProyecto(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['proyectos'] }),
  })
}

// ── Temas ──────────────────────────────────────────────────────────────────

export function useTemas(params?: CatalogoSimpleParams) {
  return useQuery({
    queryKey: ['temas', params],
    queryFn: () => getTemas(params),
    retry: 2,
  })
}

export function useCreateTema() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: StoreCatalogoSimple) => createTema(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['temas'] }),
  })
}

export function useUpdateTema() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCatalogoSimple }) => updateTema(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['temas'] }),
  })
}

export function useDeleteTema() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteTema(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['temas'] }),
  })
}

// ── Tareas ─────────────────────────────────────────────────────────────────

export function useTareas(params?: CatalogoSimpleParams) {
  return useQuery({
    queryKey: ['tareas', params],
    queryFn: () => getTareas(params),
    retry: 2,
  })
}

export function useCreateTarea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: StoreCatalogoSimple) => createTarea(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tareas'] }),
  })
}

export function useUpdateTarea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCatalogoSimple }) => updateTarea(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tareas'] }),
  })
}

export function useDeleteTarea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteTarea(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tareas'] }),
  })
}

// ── Productos ──────────────────────────────────────────────────────────────

export function useProductos(params?: CatalogoSimpleParams) {
  return useQuery({
    queryKey: ['productos', params],
    queryFn: () => getProductos(params),
    retry: 2,
  })
}

export function useCreateProducto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: StoreCatalogoSimple) => createProducto(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['productos'] }),
  })
}

export function useUpdateProducto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCatalogoSimple }) => updateProducto(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['productos'] }),
  })
}

export function useDeleteProducto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteProducto(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['productos'] }),
  })
}

// ── Combinaciones ──────────────────────────────────────────────────────────

export function useCombinaciones(params?: CombinacionParams) {
  return useQuery({
    queryKey: ['combinaciones', params],
    queryFn: () => getCombinaciones(params),
    retry: 2,
  })
}

export function useCreateCombinacion() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: StoreCombinacion) => createCombinacion(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['combinaciones'] }),
  })
}

export function useUpdateCombinacion() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCombinacion }) => updateCombinacion(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['combinaciones'] }),
  })
}

export function useDeleteCombinacion() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteCombinacion(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['combinaciones'] }),
  })
}
