import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { ToggleSwitch } from '../ui/ToggleSwitch'
import type { CatalogoCombinacion, UpdateCombinacion } from '../../types/catalogos'

interface CombinacionEditModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: UpdateCombinacion) => Promise<void>
  combinacion: CatalogoCombinacion | null
  isPending: boolean
}

export function CombinacionEditModal({ isOpen, onClose, onSubmit, combinacion, isPending }: CombinacionEditModalProps) {
  const [activo, setActivo] = useState(false)

  useEffect(() => {
    if (isOpen && combinacion) setActivo(combinacion.activo)
  }, [isOpen, combinacion])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit({ activo })
  }

  if (!combinacion) return null

  const campos = [
    { label: 'Proyecto', valor: `${combinacion.proyecto.clave} — ${combinacion.proyecto.nombre}` },
    { label: 'Tema',     valor: `${combinacion.tema.clave} — ${combinacion.tema.nombre}` },
    { label: 'Tarea',    valor: `${combinacion.tarea.clave} — ${combinacion.tarea.nombre}` },
    { label: 'Producto', valor: `${combinacion.producto.clave} — ${combinacion.producto.nombre}` },
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar Combinación"
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" form="combinacion-edit-form" loading={isPending}>
            Guardar cambios
          </Button>
        </>
      }
    >
      <form id="combinacion-edit-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
            Componentes (no editables)
          </p>
          <div className="space-y-2">
            {campos.map(({ label, valor }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-gray-500">{label}</span>
                <span className="font-medium text-gray-900 text-right max-w-[220px] truncate">{valor}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="text-sm font-medium text-gray-700">Estado</label>
          <div className="flex items-center gap-2">
            <ToggleSwitch checked={activo} onChange={setActivo} />
            <span className="text-sm text-gray-600">{activo ? 'Activo' : 'Inactivo'}</span>
          </div>
        </div>
      </form>
    </Modal>
  )
}
