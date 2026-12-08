import { useCallback, useEffect, useState } from 'react'
import { estudiantesApi } from '../api/estudiantesApi'
import type { Estudiante } from '../model/types'

type Result =
    | { key: string; status: 'success'; data: Estudiante }
    | { key: string; status: 'error'; error: Error }

/**
 * Detalle de un estudiante usando SOLO useState + useEffect (sin TanStack Query),
 * para practicar el ciclo de vida de un componente funcional:
 *
 * - Montaje: el efecto se ejecuta después del primer render y lanza la solicitud.
 * - Actualización: dependencias [id, attempt] → se vuelve a solicitar SOLO si cambia
 *   el estudiante seleccionado o el usuario pulsa "Reintentar". Sin el arreglo de
 *   dependencias, se haría una solicitud en cada render.
 * - Limpieza: al cambiar de id o desmontar, AbortController cancela la solicitud
 *   anterior. Así una respuesta lenta no "pisa" a una más reciente (condición de carrera)
 *   y StrictMode (que duplica el efecto en desarrollo) no deja solicitudes colgando.
 *
 * El estado "cargando" no se guarda: se DERIVA comparando la clave de la última
 * respuesta con la clave actual. Así no hace falta llamar setState dentro del efecto.
 */
export function useEstudiante(id: number | null) {
    const [attempt, setAttempt] = useState(0)
    const [result, setResult] = useState<Result | null>(null)

    const key = `${id}-${attempt}`

    useEffect(() => {
        if (id === null) return

        const controller = new AbortController()

        estudiantesApi
            .getById(id, controller.signal)
            .then((data) => setResult({ key, status: 'success', data }))
            .catch((error: unknown) => {
                if (error instanceof DOMException && error.name === 'AbortError') return
                setResult({ key, status: 'error', error: error instanceof Error ? error : new Error(String(error)) })
            })

        return () => controller.abort()
    }, [id, key])

    const retry = useCallback(() => setAttempt((n) => n + 1), [])

    const current = result?.key === key ? result : null

    return {
        isLoading: id !== null && current === null,
        data: current?.status === 'success' ? current.data : undefined,
        error: current?.status === 'error' ? current.error : null,
        retry,
    }
}
