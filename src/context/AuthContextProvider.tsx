import {type ReactNode, useEffect, useState} from "react";
import Keycloak from "keycloak-js";
import {AuthContext} from "./AuthContext";
import type {User} from "@/model";
import {isExpired} from 'react-jwt'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from "@/services";

interface AuthContextProviderProps {
    children: ReactNode;
}

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

export function AuthContextProvider({children}: AuthContextProviderProps) {
    const [user, setUser] = useState<User | undefined>(undefined)
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        keycloak.init({onLoad: 'check-sso'}).then()
    }, [])

    keycloak.onReady = () => {
        setIsInitialised(true)
    }

    keycloak.onAuthSuccess = () => {
        addAccessTokenToAuthHeader(keycloak.token)
        updateUserFromToken()
    }

    keycloak.onAuthLogout = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onAuthError = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            addAccessTokenToAuthHeader(keycloak.token)
            updateUserFromToken()
        })
    }

    function login() {
        keycloak.login().then()
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

        const name = keycloak.idTokenParsed.given_name
        const realmRoles =
            keycloak.tokenParsed.realm_access?.roles ?? []

        setUser({
            name,
            roles: realmRoles,
        })
    }

    return (
        <AuthContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                user,
                login,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}