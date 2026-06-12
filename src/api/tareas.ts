import apiClient from './client'
import type {
  CatalogoSimpleParams,
  PaginatedResponse,
  StoreCatalogoSimple,
  Tarea,
  UpdateCatalogoSimple,
} from '../types/catalogos'

export async function getTareas(params?: CatalogoSimpleParams): Promise<PaginatedResponse<Tarea>> {
  const { data } = await apiClient.get('/tareas', { params })
  return data
}

export async function getTarea(id: number): Promise<Tarea> {
  const { data } = await apiClient.get(`/tareas/${id}`)
  return data.data
}

export async function createTarea(payload: StoreCatalogoSimple): Promise<Tarea> {
  const { data } = await apiClient.post('/tareas', payload)
  return data.data
}

export async function updateTarea(id: number, payload: UpdateCatalogoSimple): Promise<Tarea> {
  const { data } = await apiClient.put(`/tareas/${id}`, payload)
  return data.data
}

export async function deleteTarea(id: number): Promise<void> {
  await apiClient.delete(`/tareas/${id}`)
}
