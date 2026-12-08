import { z } from 'zod'

/**
 * Contrato del EstudianteResponseDTO de Spring Boot.
 * ⚠️ Ajusta los nombres de los campos para que coincidan EXACTAMENTE con el JSON
 * que devuelve tu endpoint (compruébalo antes en Postman).
 *
 * - nullish(): el campo puede llegar como null o no venir (undefined).
 */
export const estudianteSchema = z.object({
    id: z.number(),
    carnet: z.string().nullish(),
    nombre: z.string(),
    apellido: z.string().nullish(),
    correo: z.string().nullish(),
    telefono: z.string().nullish(),
    carrera: z.string().nullish(),
    activo: z.boolean().nullish(),
})

export type Estudiante = z.infer<typeof estudianteSchema>

export interface EstudiantesQuery {
    page: number
    size: number
}

export function nombreCompleto(e: Estudiante): string {
    return [e.nombre, e.apellido].filter(Boolean).join(' ')
}
