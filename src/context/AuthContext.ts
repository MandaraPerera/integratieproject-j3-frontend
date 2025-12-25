import {createContext} from "react";
import type {User} from "@/model";

export interface IAuthContext {
    isInitialised: boolean
    isAuthenticated: () => boolean
    user: User | undefined
    login: () => void
    logout: () => void
    accountManagement: () => void
}

export const AuthContext = createContext<IAuthContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    user: undefined,
    login: () => {
    },
    logout: () => {
    },
    accountManagement: () => {
    },
});