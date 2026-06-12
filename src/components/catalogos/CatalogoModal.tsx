import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { Textarea } from '../ui/Textarea'
import { ToggleSwitch } from '../ui/ToggleSwitch'
import type { StoreCatalogoSimple, UpdateCatalogoSimple } from '../../types/catalogos'

interface CatalogoItem {
  id: number
  clave: string
  nombre: string
  descripcion: string | null
  activo: boolean
}

interface CatalogoModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: StoreCatalogoSimple | UpdateCatalogoSimple) => Promise<void>
  item?: CatalogoItem | null
  entidadLabel: string
  isPending: boolean
  apiErrors?: Record<string, string[]>
}

const emptyForm = { clave: '', nombre: '', descripcion: '', activo: true }

function getApiError(apiErrors: Record<string, string[]> | undefined, field: string): string | undefined {
  return apiErrors?.[field]?.[0]
}

export function CatalogoModal({
  isOpen,
  onClose,
  onSubmit,
  item,
  entidadLabel,
  isPending,
  apiErrors,
}: CatalogoModalProps) {
  const isEdit = !!item
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      setForm(
        item
          ? { clave: item.clave, nombre: item.nombre, descripcion: item.descripcion ?? '', activo: item.activo }
          : emptyForm
      )
      setErrors({})
    }
  }, [isOpen, item])

  function validate() {
    const e: Record<string, string> = {}
    if (!form.clave.trim()) e.clave = 'La clave es requerida.'
    else if (form.clave.length > 30) e.clave = 'Máximo 30 caracteres.'
    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido.'
    else if (form.nombre.length > 200) e.nombre = 'Máximo 200 caracteres.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit({
      clave: form.clave.trim(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim() || null,
      ...(isEdit ? { activo: form.activo } : {}),
    })
  }

  const claveError = errors.clave ?? getApiError(apiErrors, 'clave')
  const nombreError = errors.nombre ?? getApiError(apiErrors, 'nombre')

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Editar ${entidadLabel}` : `Nuevo ${entidadLabel}`}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" form="catalogo-form" loading={isPending}>
            {isEdit ? 'Guardar cambios' : 'Crear'}
          </Button>
        </>
      }
    >
      <form id="catalogo-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            id="clave"
            label="Clave *"
            value={form.clave}
            onChange={(e) => setForm({ ...form, clave: e.target.value })}
            maxLength={30}
            placeholder="ej. PROY-001"
            error={claveError}
            readOnly={isEdit}
            className={isEdit ? 'bg-gray-50 cursor-not-allowed' : ''}
            autoFocus={!isEdit}
          />
          <p className="text-xs text-gray-400 text-right mt-0.5">{form.clave.length}/30</p>
        </div>

        <div>
          <Input
            id="nombre"
            label="Nombre *"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            maxLength={200}
            placeholder="Nombre descriptivo"
            error={nombreError}
            autoFocus={isEdit}
          />
          <p className="text-xs text-gray-400 text-right mt-0.5">{form.nombre.length}/200</p>
        </div>

        <Textarea
          id="descripcion"
          label="Descripción"
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
          placeholder="Descripción adicional (opcional)..."
          helper="Opcional"
        />

        {isEdit && (
          <div className="flex items-center justify-between pt-1">
            <label className="text-sm font-medium text-gray-700">Estado</label>
            <div className="flex items-center gap-2">
              <ToggleSwitch
                checked={form.activo}
                onChange={(v) => setForm({ ...form, activo: v })}
              />
              <span className="text-sm text-gray-600">{form.activo ? 'Activo' : 'Inactivo'}</span>
            </div>
          </div>
        )}
      </form>
    </Modal>
  )
}
