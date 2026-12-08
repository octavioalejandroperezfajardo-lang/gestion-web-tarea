import { ErrorState } from '@/shared/components/ErrorState'
import { LoadingState } from '@/shared/components/LoadingState'
import { useEstudiante } from '../hooks/useEstudiante'
import { nombreCompleto } from '../model/types'

interface EstudianteDetalleProps {
    id: number | null
    onClose: () => void
}

export function EstudianteDetalle({ id, onClose }: EstudianteDetalleProps) {
    const { data, isLoading, error, retry } = useEstudiante(id)

    if (id === null) {
        return (
            <aside className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                Selecciona un estudiante para ver su detalle.
            </aside>
        )
    }

    return (
        <aside className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Detalle</h2>
                <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800">
                    Cerrar
                </button>
            </div>

            {isLoading && <LoadingState message="Cargando detalle…" />}
            {error && <ErrorState error={error} onRetry={retry} />}
            {data && (
                <dl className="space-y-3 text-sm">
                    <Field label="Nombre" value={nombreCompleto(data)} />
                    <Field label="Carnet" value={data.carnet} />
                    <Field label="Correo" value={data.correo} />
                    <Field label="Teléfono" value={data.telefono} />
                    <Field label="Carrera" value={data.carrera} />
                </dl>
            )}
        </aside>
    )
}

function Field({ label, value }: { label: string; value?: string | null }) {
    return (
        <div>
            <dt className="text-slate-500">{label}</dt>
            <dd className="font-medium text-slate-900">{value || '—'}</dd>
        </div>
    )
}
