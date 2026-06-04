import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { getCurrentUser } from "../lib/api";
import type { AuthUser } from "../lib/api";

type ProtectedRouteProps = {
    children: ReactNode
    onAuthenticated: (user: AuthUser) => void
}

function ProtectedRoute({ children, onAuthenticated }: ProtectedRouteProps) {
    const [status, setStatus] = useState<"loading" | "authenticated" |
        "unauthenticated">("loading");
    const location = useLocation();

    useEffect(() => {
        let cancelled = false;

        getCurrentUser()
            .then(({ user }) => {
                if (!cancelled) {
                    onAuthenticated(user);
                    setStatus("authenticated");
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setStatus("unauthenticated");
                }
            });

        return () => {
            cancelled = true;
        };
    }, [onAuthenticated]);

    if (status === "loading") {
        return <div className="p-6 text-white">Checking session...</div>;
    }

    if (status === "unauthenticated") {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute
