import { Link } from "react-router";
import { useCurrentUser } from "@/features/auth";
import { ErrorState } from "@/shared/components/ErrorState";
import { LoadingState } from "@/shared/components/LoadingState";

export function DashboardPage() {
    const { data: usuario, isPending, error, refetch, isFetching } = useCurrentUser()

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-semibold text-slate-900">Inicio</h1>

            {isPending && <LoadingState />}
            {error && <ErrorState error={error} onRetry={() => refetch()} isRetrying={isFetching} />}
            {usuario && (
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <p className="text-lg">
                        Bienvenido, <strong>{usuario.nombre}</strong>
                    </p>
                    <p className="text-sm text-slate-500">
                        {usuario.username} · {usuario.rol}
                    </p>
                </div>
            )}

            <Link
                to="/estudiantes"
                className="block rounded-xl bg-white p-6 shadow-sm transition hover:ring-2 hover:ring-indigo-200"
            >
                <p className="font-medium text-slate-900">Estudiantes →</p>
                <p className="text-sm text-slate-500">Consulta el listado obtenido desde la API Spring Boot.</p>
            </Link>
        </section>
    )
}
