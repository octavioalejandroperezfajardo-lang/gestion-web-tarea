import { QueryClient } from "@tanstack/react-query";
import { ApiError, ResponseFormatError } from "@/shared/api/httpClient";

const NO_RETRY_STATUSES = [400, 401, 403, 404, 409]

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            // No se reintenta lo que no va a cambiar: errores 4xx ni datos con formato inválido.
            retry: (failureCount, error) =>
                !(error instanceof ApiError && NO_RETRY_STATUSES.includes(error.status)) &&
                !(error instanceof ResponseFormatError) &&
                failureCount < 2,
        },
        mutations: {
            retry: false,
        },
    },
})
