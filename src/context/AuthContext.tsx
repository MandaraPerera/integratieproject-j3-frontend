import { createContext, useContext, useState, type ReactNode } from "react";
import type { AuthTokens } from "@/services/authService";

interface AuthContextType {
    tokens: AuthTokens | null;
    setTokens: (t: AuthTokens | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [tokens, setTokens] = useState<AuthTokens | null>(null);

    return (
        <AuthContext.Provider value={{ tokens, setTokens }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
