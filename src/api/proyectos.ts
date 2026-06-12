import apiClient from './client'
import type {
  CatalogoSimpleParams,
  PaginatedResponse,
  Proyecto,
  StoreCatalogoSimple,
  UpdateCatalogoSimple,
} from '../types/catalogos'

export async function getProyectos(params?: CatalogoSimpleParams): Promise<PaginatedResponse<Proyecto>> {
  const { data } = await apiClient.get('/proyectos', { params })
  return data
}

export async function getProyecto(id: number): Promise<Proyecto> {
  const { data } = await apiClient.get(`/proyectos/${id}`)
  return data.data
}

export async function createProyecto(payload: StoreCatalogoSimple): Promise<Proyecto> {
  const { data } = await apiClient.post('/proyectos', payload)
  return data.data
}

export async function updateProyecto(id: number, payload: UpdateCatalogoSimple): Promise<Proyecto> {
  const { data } = await apiClient.put(`/proyectos/${id}`, payload)
  return data.data
}

export async function deleteProyecto(id: number): Promise<void> {
  await apiClient.delete(`/proyectos/${id}`)
}
