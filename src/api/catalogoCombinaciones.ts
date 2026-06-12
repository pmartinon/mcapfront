import apiClient from './client'
import type {
  CatalogoCombinacion,
  CombinacionParams,
  PaginatedResponse,
  StoreCombinacion,
  UpdateCombinacion,
} from '../types/catalogos'

export async function getCombinaciones(params?: CombinacionParams): Promise<PaginatedResponse<CatalogoCombinacion>> {
  const { data } = await apiClient.get('/catalogo-combinaciones', { params })
  return data
}

export async function getCombinacion(id: number): Promise<CatalogoCombinacion> {
  const { data } = await apiClient.get(`/catalogo-combinaciones/${id}`)
  return data.data
}

export async function createCombinacion(payload: StoreCombinacion): Promise<CatalogoCombinacion> {
  const { data } = await apiClient.post('/catalogo-combinaciones', payload)
  return data.data
}

export async function updateCombinacion(id: number, payload: UpdateCombinacion): Promise<CatalogoCombinacion> {
  const { data } = await apiClient.put(`/catalogo-combinaciones/${id}`, payload)
  return data.data
}

export async function deleteCombinacion(id: number): Promise<void> {
  await apiClient.delete(`/catalogo-combinaciones/${id}`)
}
