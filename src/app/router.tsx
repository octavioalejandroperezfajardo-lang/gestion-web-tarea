import { createBrowserRouter, Navigate } from "react-router";
import { ProtectedRoute, PublicOnlyRoute } from "@/features/auth";
import { DashboardPage } from "@/pages/DashboardPage";
import { EstudiantesPage } from "@/pages/EstudiantesPage";
import { AppLayout } from "./AppLayout";
import { ForbiddenPage } from "@/pages/ForbiddenPage";
import { LoginPage } from "@/pages/LoginPage";

export const router = createBrowserRouter([
    {
        Component: PublicOnlyRoute,
        children: [{ path: '/login', Component: LoginPage }],
    },
    {
        Component: ProtectedRoute,
        children: [
            {
                Component: AppLayout,
                children: [
                    { path: '/', Component: DashboardPage },
                    { path: '/estudiantes', Component: EstudiantesPage },
                ],
            },
        ],
    },
    // Ejemplo de ruta restringida por rol:
    // { element: <ProtectedRoute allowedRoles={['ADMIN']} />, children: [{ path: '/usuarios', Component: UsuariosPage }] },
    { path: '/forbidden', Component: ForbiddenPage },
    { path: '*', element: <Navigate to="/" replace /> },
])
