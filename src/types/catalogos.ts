export interface Proyecto {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
  created_at: string
  updated_at: string
}

export interface Tema {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
  created_at: string
  updated_at: string
}

export interface Tarea {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
  created_at: string
  updated_at: string
}

export interface Producto {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
  created_at: string
  updated_at: string
}

export interface CatalogoRef {
  id: number
  clave: string
  nombre: string
}

export interface CatalogoCombinacion {
  id: number
  proyecto_id: number
  tema_id: number
  tarea_id: number
  producto_id: number
  activo: boolean
  proyecto: CatalogoRef
  tema: CatalogoRef
  tarea: CatalogoRef
  producto: CatalogoRef
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
  links: {
    next: string | null
    prev: string | null
  }
}

// --- DTOs ---

export interface CatalogoSimpleParams {
  search?: string
  activo?: string
  per_page?: number
  page?: number
}

export interface StoreCatalogoSimple {
  clave: string
  nombre: string
  descripcion?: string | null
  activo?: boolean
}

export interface UpdateCatalogoSimple {
  clave?: string
  nombre?: string
  descripcion?: string | null
  activo?: boolean
}

export interface CombinacionParams {
  activo?: string
  proyecto_id?: number | ''
  tema_id?: number | ''
  tarea_id?: number | ''
  producto_id?: number | ''
  per_page?: number
  page?: number
}

export interface StoreCombinacion {
  proyecto_id: number
  tema_id: number
  tarea_id: number
  producto_id: number
}

export interface UpdateCombinacion {
  activo: boolean
}
