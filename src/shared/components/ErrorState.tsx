import { ApiError, ResponseFormatError } from '@/shared/api/httpClient'

interface ErrorStateProps {
    error: Error
    onRetry?: () => void
    isRetrying?: boolean
}

/** Traduce el error técnico a un mensaje comprensible para el usuario. */
function describe(error: Error): { title: string; detail: string } {
    if (error instanceof ApiError) {
        if (error.status === 0) {
            return {
                title: 'No se pudo conectar con el servidor',
                detail: 'Verifica que la API de Spring Boot esté en ejecución e inténtalo de nuevo.',
            }
        }
        if (error.status === 404) {
            return { title: 'Recurso no encontrado', detail: error.message }
        }
        return { title: 'El servidor respondió con un error', detail: error.message }
    }
    if (error instanceof ResponseFormatError) {
        return { title: 'Datos con formato inesperado', detail: error.message }
    }
    return { title: 'Ocurrió un error inesperado', detail: error.message }
}

/** Estado 3 · Error (con opción de reintentar) */
export function ErrorState({ error, onRetry, isRetrying = false }: ErrorStateProps) {
    const { title, detail } = describe(error)

    return (
        <div role="alert" className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-red-100 text-lg font-bold text-red-600">!</span>
            <p className="font-medium text-red-800">{title}</p>
            <p className="max-w-md text-sm text-red-700">{detail}</p>
            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    disabled={isRetrying}
                    className="mt-2 rounded-md bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
                >
                    {isRetrying ? 'Reintentando…' : 'Reintentar'}
                </button>
            )}
        </div>
    )
}
