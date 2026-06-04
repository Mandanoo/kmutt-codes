import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../types";

interface ProtectedRouteProps {
  children: ReactNode;
  role?: Role;
}

export default function ProtectedRoute({
  children,
  role,
}: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-xl shadow-md p-10 text-center">
          <h1 className="text-xl font-bold text-gray-800">Access Denied</h1>
          <p className="text-gray-500 mt-2 text-sm">
            This page requires the <span className="font-semibold">{role}</span>{" "}
            role. You are logged in as{" "}
            <span className="font-semibold">{user.role}</span>.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
