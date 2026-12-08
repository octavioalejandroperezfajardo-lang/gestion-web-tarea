import { useState } from 'react'
import { EstudianteDetalle, EstudiantesTable, useEstudiantes } from '@/features/estudiantes'
import { EmptyState } from '@/shared/components/EmptyState'
import { ErrorState } from '@/shared/components/ErrorState'
import { LoadingState } from '@/shared/components/LoadingState'
import { Pagination } from '@/shared/components/Pagination'

const PAGE_SIZE = 10

export function EstudiantesPage() {
    // Estado LOCAL de la interfaz: solo le importa a esta pantalla.
    const [page, setPage] = useState(0)
    const [selectedId, setSelectedId] = useState<number | null>(null)

    // Estado del SERVIDOR: lo administra TanStack Query (caché compartida).
    const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useEstudiantes(page, PAGE_SIZE)

    return (
        <section>
            <header className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Estudiantes</h1>
                    <p className="text-sm text-slate-500">Datos obtenidos de GET /api/v1/estudiantes</p>
                </div>
                {isFetching && !isPending && <span className="text-xs text-slate-400">Actualizando…</span>}
            </header>

            {/* Los cuatro estados de la pantalla: cargando · error · vacío · éxito */}
            {isPending ? (
                <LoadingState />
            ) : isError ? (
                <ErrorState error={error} onRetry={() => refetch()} isRetrying={isFetching} />
            ) : data.items.length === 0 ? (
                <EmptyState />
            ) : (
                <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
                    <div className={`space-y-4 transition-opacity ${isPlaceholderData ? 'opacity-60' : ''}`}>
                        <EstudiantesTable estudiantes={data.items} selectedId={selectedId} onSelect={setSelectedId} />
                        <Pagination
                            page={data.page}
                            totalPages={data.totalPages}
                            totalElements={data.totalElements}
                            onChange={setPage}
                            disabled={isPlaceholderData}
                        />
                    </div>
                    <EstudianteDetalle id={selectedId} onClose={() => setSelectedId(null)} />
                </div>
            )}
        </section>
    )
}
