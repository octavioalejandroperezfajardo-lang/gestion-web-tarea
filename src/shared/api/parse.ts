import { z } from 'zod'
import { ResponseFormatError } from './httpClient'

/**
 * TypeScript solo comprueba tipos al compilar; Zod valida en tiempo de ejecución
 * que el JSON recibido de Spring Boot cumple el contrato.
 */
export function parseResponse<S extends z.ZodType>(schema: S, data: unknown): z.output<S> {
  const result = schema.safeParse(data)
  if (!result.success) {
    if (import.meta.env.DEV) {
      console.error('[API] Respuesta con formato inesperado', result.error.issues, data)
    }
    throw new ResponseFormatError()
  }
  return result.data
}

/** Página normalizada que usa la interfaz, sin importar cómo la serialice el backend. */
export interface Paginated<T> {
  items: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

/**
 * Acepta las tres formas habituales de una lista en Spring Boot:
 *  1. Page<T> clásico:   { content, number, size, totalElements, totalPages, ... }
 *  2. PagedModel (3.3+): { content, page: { number, size, totalElements, totalPages } }
 *  3. List<T>:           [ ... ]  (sin paginación)
 * Un 204 sin cuerpo (undefined) se trata como lista vacía.
 */
export function parsePaginated<S extends z.ZodType>(
  itemSchema: S,
  data: unknown,
  requestedSize: number,
): Paginated<z.output<S>> {
  if (data === undefined || data === null) {
    return { items: [], page: 0, size: requestedSize, totalElements: 0, totalPages: 0 }
  }

  const list = z.array(itemSchema)

  const asArray = list.safeParse(data)
  if (asArray.success) {
    return {
      items: asArray.data,
      page: 0,
      size: asArray.data.length,
      totalElements: asArray.data.length,
      totalPages: asArray.data.length > 0 ? 1 : 0,
    }
  }

  const pageMeta = z.object({
    number: z.number(),
    size: z.number(),
    totalElements: z.number(),
    totalPages: z.number(),
  })

  const pagedModel = z.object({ content: list, page: pageMeta }).safeParse(data)
  if (pagedModel.success) {
    const { content, page } = pagedModel.data
    return { items: content, page: page.number, size: page.size, totalElements: page.totalElements, totalPages: page.totalPages }
  }

  const classic = parseResponse(pageMeta.extend({ content: list }), data)
  return {
    items: classic.content,
    page: classic.number,
    size: classic.size,
    totalElements: classic.totalElements,
    totalPages: classic.totalPages,
  }
}
