interface LoadingStateProps {
    message?: string
}

/** Estado 1 · Cargando información */
export function LoadingState({ message = 'Cargando información…' }: LoadingStateProps) {
    return (
        <div role="status" aria-live="polite" className="flex flex-col items-center gap-3 py-12 text-slate-500">
            <span className="size-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
            <p className="text-sm">{message}</p>
        </div>
    )
}
