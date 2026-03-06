import { Navigate, Outlet } from "react-router-dom";
import { ErrorMessage } from "./ui/ErrorMessage";

interface ProtectedRouteProps {
    allowedRoles: string[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
    const currentRole = localStorage.getItem("x-role") || "mitglied";

    if (!allowedRoles.includes(currentRole)) {
        return (
            <div className="flex h-full items-center justify-center p-8">
                <ErrorMessage
                    title="Zugriff verweigert"
                    message="Du hast nicht die erforderlichen Berechtigungen, um diese Seite aufzurufen."
                />
            </div>
        );
    }

    return <Outlet />;
}

