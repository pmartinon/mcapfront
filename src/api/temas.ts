import apiClient from './client'
import type {
  CatalogoSimpleParams,
  PaginatedResponse,
  StoreCatalogoSimple,
  Tema,
  UpdateCatalogoSimple,
} from '../types/catalogos'

export async function getTemas(params?: CatalogoSimpleParams): Promise<PaginatedResponse<Tema>> {
  const { data } = await apiClient.get('/temas', { params })
  return data
}

export async function getTema(id: number): Promise<Tema> {
  const { data } = await apiClient.get(`/temas/${id}`)
  return data.data
}

export async function createTema(payload: StoreCatalogoSimple): Promise<Tema> {
  const { data } = await apiClient.post('/temas', payload)
  return data.data
}

export async function updateTema(id: number, payload: UpdateCatalogoSimple): Promise<Tema> {
  const { data } = await apiClient.put(`/temas/${id}`, payload)
  return data.data
}

export async function deleteTema(id: number): Promise<void> {
  await apiClient.delete(`/temas/${id}`)
}
