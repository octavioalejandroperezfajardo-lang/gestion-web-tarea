import { http } from '@/shared/api/httpClient'
import { parsePaginated, parseResponse } from '@/shared/api/parse'
import { estudianteSchema, type EstudiantesQuery } from '../model/types'

/** Ruta del recurso en Spring Boot (se concatena a VITE_API_BASE_URL = /api/v1). */
const RESOURCE = '/estudiantes'

/**
 * Servicio del módulo: los componentes nunca llaman a fetch directamente.
 * Todas las solicitudes pasan por el cliente HTTP compartido (token, errores, 204).
 */
export const estudiantesApi = {
    /** GET /api/v1/estudiantes?page=0&size=10 */
    list: async ({ page, size }: EstudiantesQuery, signal?: AbortSignal) => {
        const params = new URLSearchParams({ page: String(page), size: String(size) })
        const data = await http<unknown>(`${RESOURCE}?${params}`, { signal })
        return parsePaginated(estudianteSchema, data, size)
    },

    /** GET /api/v1/estudiantes/{id} */
    getById: async (id: number, signal?: AbortSignal) => {
        const data = await http<unknown>(`${RESOURCE}/${id}`, { signal })
        return parseResponse(estudianteSchema, data)
    },
}
