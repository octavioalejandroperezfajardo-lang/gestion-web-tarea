import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { estudiantesApi } from '../api/estudiantesApi'

/** Claves de caché del módulo: permiten invalidar todas las listas a la vez tras crear/editar. */
export const estudiantesKeys = {
    all: ['estudiantes'] as const,
    list: (page: number, size: number) => [...estudiantesKeys.all, 'list', { page, size }] as const,
}

/**
 * Lista paginada de estudiantes (estado del servidor compartido vía TanStack Query).
 * - La caché se comparte: cualquier componente que use la misma clave reutiliza los datos
 *   sin hacer otra solicitud.
 * - TanStack Query entrega un AbortSignal: si la página cambia, la solicitud obsoleta se cancela.
 * - keepPreviousData: al cambiar de página se mantiene la tabla anterior mientras llega la nueva.
 */
export function useEstudiantes(page: number, size = 10) {
    return useQuery({
        queryKey: estudiantesKeys.list(page, size),
        queryFn: ({ signal }) => estudiantesApi.list({ page, size }, signal),
        placeholderData: keepPreviousData,
    })
}
