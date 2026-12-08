import { NavLink, Outlet } from 'react-router'
import { useAuth } from '@/features/auth'

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1.5 text-sm ${isActive ? 'bg-indigo-50 font-medium text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`

/** Estructura común de las pantallas autenticadas. */
export function AppLayout() {
    const { session, logout } = useAuth()

    return (
        <div className="min-h-dvh bg-slate-100">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
                    <div className="flex items-center gap-6">
                        <span className="font-semibold text-slate-900">Gestión Académica</span>
                        <nav className="flex gap-1">
                            <NavLink to="/" end className={linkClass}>
                                Inicio
                            </NavLink>
                            <NavLink to="/estudiantes" className={linkClass}>
                                Estudiantes
                            </NavLink>
                        </nav>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden text-sm text-slate-500 sm:inline">{session?.username}</span>
                        <button
                            type="button"
                            onClick={logout}
                            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
                        >
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-8">
                <Outlet />
            </main>
        </div>
    )
}
