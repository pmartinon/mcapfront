import apiClient from './client'
import type {
  CatalogoSimpleParams,
  PaginatedResponse,
  Producto,
  StoreCatalogoSimple,
  UpdateCatalogoSimple,
} from '../types/catalogos'

export async function getProductos(params?: CatalogoSimpleParams): Promise<PaginatedResponse<Producto>> {
  const { data } = await apiClient.get('/productos', { params })
  return data
}

export async function getProducto(id: number): Promise<Producto> {
  const { data } = await apiClient.get(`/productos/${id}`)
  return data.data
}

export async function createProducto(payload: StoreCatalogoSimple): Promise<Producto> {
  const { data } = await apiClient.post('/productos', payload)
  return data.data
}

export async function updateProducto(id: number, payload: UpdateCatalogoSimple): Promise<Producto> {
  const { data } = await apiClient.put(`/productos/${id}`, payload)
  return data.data
}

export async function deleteProducto(id: number): Promise<void> {
  await apiClient.delete(`/productos/${id}`)
}
