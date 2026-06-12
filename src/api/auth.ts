import apiClient from './client'
import type { AuthResponse, LoginCredentials, User } from '../types/auth'

export const loginApi = (credentials: LoginCredentials): Promise<AuthResponse> =>
  apiClient.post<AuthResponse>('/api/auth/login', credentials).then((r) => r.data)

export const logoutApi = (): Promise<void> =>
  apiClient.delete('/api/auth/logout').then(() => undefined)

export const meApi = (): Promise<User> =>
  apiClient.get<User>('/api/auth/me').then((r) => r.data)
