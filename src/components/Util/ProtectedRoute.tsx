import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import type { ReactNode } from "react";

export function ProtectedRoute({ children }: { children: ReactNode }) {
    const { tokens } = useAuth();

    if (!tokens) return <Navigate to="/login" replace />;

    return children;
}