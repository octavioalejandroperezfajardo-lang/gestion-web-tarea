interface PaginationProps {
    /** Página actual, base 0 (como Spring Data). */
    page: number
    totalPages: number
    totalElements: number
    onChange: (page: number) => void
    disabled?: boolean
}

export function Pagination({ page, totalPages, totalElements, onChange, disabled = false }: PaginationProps) {
    if (totalPages <= 1) {
        return <p className="text-sm text-slate-500">{totalElements} registro(s)</p>
    }

    const buttonClass =
        'rounded-md border border-slate-300 px-3 py-1 text-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50'

    return (
        <nav aria-label="Paginación" className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
                {totalElements} registro(s) · página {page + 1} de {totalPages}
            </p>
            <div className="flex gap-2">
                <button type="button" className={buttonClass} disabled={disabled || page === 0} onClick={() => onChange(page - 1)}>
                    Anterior
                </button>
                <button
                    type="button"
                    className={buttonClass}
                    disabled={disabled || page >= totalPages - 1}
                    onClick={() => onChange(page + 1)}
                >
                    Siguiente
                </button>
            </div>
        </nav>
    )
}
