import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { loginApi } from '../api/auth'
import { useAuthStore } from '../stores/authStore'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

interface FormState {
  email: string
  password: string
}

interface FieldErrors {
  email?: string
  password?: string
}

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  const [form, setForm] = useState<FormState>({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [globalError, setGlobalError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      setAuth(data.data, data.token)
      navigate('/dashboard', { replace: true })
    },
    onError: (error) => {
      setFieldErrors({})
      setGlobalError(null)

      if (isAxiosError(error)) {
        const status = error.response?.status
        if (status === 422) {
          const errors = error.response?.data?.errors as Record<string, string[]>
          if (errors) {
            setFieldErrors({
              email: errors.email?.[0],
              password: errors.password?.[0],
            })
          }
        } else if (status === 401) {
          setGlobalError('Credenciales incorrectas. Verifica tu email y contraseña.')
        } else {
          setGlobalError('Ocurrió un error inesperado. Intenta de nuevo.')
        }
      }
    },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors({})
    setGlobalError(null)
    mutation.mutate(form)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        {/* Logo / Brand */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">SisActivitis</h1>
          <p className="mt-1 text-sm text-gray-500">
            Sistema de Registro de Actividades Laborales
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-900/5">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Iniciar sesión
          </h2>

          {globalError && (
            <div
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200"
            >
              {globalError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              id="email"
              name="email"
              type="email"
              label="Correo electrónico"
              autoComplete="email"
              placeholder="correo@ejemplo.com"
              value={form.email}
              onChange={handleChange}
              error={fieldErrors.email}
              required
            />
            <Input
              id="password"
              name="password"
              type="password"
              label="Contraseña"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              error={fieldErrors.password}
              required
            />

            <Button
              type="submit"
              variant="primary"
              loading={mutation.isPending}
              className="mt-2 w-full"
            >
              Ingresar
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
