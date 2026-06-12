export interface Role {
  id: number
  nombre: string
  display_name: string
}

export interface User {
  id: number
  nombre: string
  apellido_paterno: string
  email: string
  activo: boolean
  rol: Role
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  data: User
}
