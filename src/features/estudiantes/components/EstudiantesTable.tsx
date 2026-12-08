import { nombreCompleto, type Estudiante } from '../model/types'

interface EstudiantesTableProps {
    estudiantes: Estudiante[]
    selectedId: number | null
    onSelect: (id: number) => void
}

/** Componente de presentación: solo recibe datos por props y avisa la selección por callback. */
export function EstudiantesTable({ estudiantes, selectedId, onSelect }: EstudiantesTableProps) {
    return (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                        <th className="px-4 py-3 font-medium">Carnet</th>
                        <th className="px-4 py-3 font-medium">Nombre</th>
                        <th className="px-4 py-3 font-medium">Correo</th>
                        <th className="px-4 py-3 font-medium">Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {estudiantes.map((e) => (
                        // key estable: el id que viene del backend, nunca el índice
                        <tr
                            key={e.id}
                            onClick={() => onSelect(e.id)}
                            aria-selected={e.id === selectedId}
                            className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-indigo-50 aria-selected:bg-indigo-50"
                        >
                            <td className="px-4 py-3 text-slate-500">{e.carnet ?? `#${e.id}`}</td>
                            <td className="px-4 py-3 font-medium text-slate-900">{nombreCompleto(e)}</td>
                            <td className="px-4 py-3 text-slate-600">{e.correo ?? '—'}</td>
                            <td className="px-4 py-3">
                                {e.activo === false ? (
                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">Inactivo</span>
                                ) : (
                                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">Activo</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
