import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { SelectField } from '../ui/SelectField'
import { useProyectos, useTemas, useTareas, useProductos } from '../../hooks/useCatalogo'
import type { StoreCombinacion } from '../../types/catalogos'

interface CombinacionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: StoreCombinacion) => Promise<void>
  isPending: boolean
  apiError?: string | null
}

const emptyForm = { proyecto_id: '', tema_id: '', tarea_id: '', producto_id: '' }

export function CombinacionModal({ isOpen, onClose, onSubmit, isPending, apiError }: CombinacionModalProps) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { data: proyectosData } = useProyectos({ activo: '1', per_page: 200 })
  const { data: temasData }     = useTemas({ activo: '1', per_page: 200 })
  const { data: tareasData }    = useTareas({ activo: '1', per_page: 200 })
  const { data: productosData } = useProductos({ activo: '1', per_page: 200 })

  const proyectos = proyectosData?.data.map((p) => ({ value: p.id, label: `${p.clave} — ${p.nombre}` })) ?? []
  const temas     = temasData?.data.map((t) => ({ value: t.id, label: `${t.clave} — ${t.nombre}` })) ?? []
  const tareas    = tareasData?.data.map((t) => ({ value: t.id, label: `${t.clave} — ${t.nombre}` })) ?? []
  const productos = productosData?.data.map((p) => ({ value: p.id, label: `${p.clave} — ${p.nombre}` })) ?? []

  useEffect(() => {
    if (isOpen) {
      setForm(emptyForm)
      setErrors({})
    }
  }, [isOpen])

  const allFilled = form.proyecto_id && form.tema_id && form.tarea_id && form.producto_id

  function validate() {
    const e: Record<string, string> = {}
    if (!form.proyecto_id) e.proyecto_id = 'Requerido'
    if (!form.tema_id)     e.tema_id     = 'Requerido'
    if (!form.tarea_id)    e.tarea_id    = 'Requerido'
    if (!form.producto_id) e.producto_id = 'Requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit({
      proyecto_id: Number(form.proyecto_id),
      tema_id:     Number(form.tema_id),
      tarea_id:    Number(form.tarea_id),
      producto_id: Number(form.producto_id),
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nueva Combinación"
      size="lg"
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            type="submit"
            form="combinacion-form"
            loading={isPending}
            disabled={!allFilled}
          >
            Crear
          </Button>
        </>
      }
    >
      <form id="combinacion-form" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-500">
          Define una combinación válida que los usuarios podrán seleccionar al registrar sus actividades.
        </p>

        {apiError && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3" role="alert">
            <p className="text-sm font-medium text-red-800">Combinación ya existe</p>
            <p className="text-sm text-red-700 mt-0.5">
              Esta combinación ya está registrada. Puedes activarla si está inactiva.
            </p>
          </div>
        )}

        <SelectField
          id="proyecto_id"
          label="Proyecto"
          options={proyectos}
          value={form.proyecto_id}
          onChange={(v) => setForm({ ...form, proyecto_id: v })}
          error={errors.proyecto_id}
          required
        />
        <SelectField
          id="tema_id"
          label="Tema"
          options={temas}
          value={form.tema_id}
          onChange={(v) => setForm({ ...form, tema_id: v })}
          error={errors.tema_id}
          required
        />
        <SelectField
          id="tarea_id"
          label="Tarea"
          options={tareas}
          value={form.tarea_id}
          onChange={(v) => setForm({ ...form, tarea_id: v })}
          error={errors.tarea_id}
          required
        />
        <SelectField
          id="producto_id"
          label="Producto"
          options={productos}
          value={form.producto_id}
          onChange={(v) => setForm({ ...form, producto_id: v })}
          error={errors.producto_id}
          required
        />
      </form>
    </Modal>
  )
}
