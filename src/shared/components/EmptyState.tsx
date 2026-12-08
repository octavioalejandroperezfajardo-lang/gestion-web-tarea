import type { ReactNode } from 'react'

interface EmptyStateProps {
    title?: string
    description?: string
    action?: ReactNode
}

/** Estado 4 · No existen registros (un 200 con [] no es un error) */
export function EmptyState({
    title = 'No existen registros',
    description = 'Cuando se agregue uno, aparecerá aquí.',
    action,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-500">0</span>
            <p className="font-medium text-slate-800">{title}</p>
            <p className="text-sm text-slate-500">{description}</p>
            {action}
        </div>
    )
}
