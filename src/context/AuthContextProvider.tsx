import Keycloak, {type KeycloakConfig} from "keycloak-js";
import {type ReactNode, useEffect, useState} from "react";
import {isExpired} from 'react-jwt'
import type {RoleType, User} from "@/model";
import {setAuthToken} from "@/services";
import {AuthContext} from "./AuthContext";

interface AuthContextProviderProps {
    children: ReactNode;
}

const keycloakConfig: KeycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

export function AuthContextProvider({children}: AuthContextProviderProps) {
    const [user, setUser] = useState<User | undefined>(undefined)
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        function updateUserFromToken() {
            if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

            setUser({
                id: keycloak.idTokenParsed.sub ?? "",
                name: keycloak.idTokenParsed.name,
                username: keycloak.idTokenParsed.preferred_username,
                givenName: keycloak.idTokenParsed.given_name,
                familyName: keycloak.idTokenParsed.family_name,
                email: keycloak.idTokenParsed.email,
                roles: keycloak.tokenParsed.realm_access?.roles as RoleType[] ?? []
            })
        }

        keycloak.onReady = () => {
            setIsInitialised(true)
        }

        keycloak.onAuthSuccess = () => {
            setAuthToken(keycloak.token)
            updateUserFromToken()
        }

        keycloak.onAuthLogout = () => {
            setAuthToken(undefined)
            setUser(undefined)
        }

        keycloak.onAuthError = () => {
            setAuthToken(undefined)
            setUser(undefined)
        }

        keycloak.onTokenExpired = () => {
            keycloak.updateToken(-1).then(() => {
                setAuthToken(keycloak.token)
                updateUserFromToken()
            }).catch(() => {
                setAuthToken(undefined)
                setUser(undefined)
            })
        }

        keycloak.init({onLoad: 'check-sso'})
            .then((authenticated) => {
                setIsInitialised(true)
                if (authenticated) {
                    setAuthToken(keycloak.token)
                    updateUserFromToken()
                } else {
                    setAuthToken(undefined)
                    setUser(undefined)
                }
            })
            .catch(() => {
                setAuthToken(undefined)
                setIsInitialised(true)
            })

        return () => {
            keycloak.onReady = undefined
            keycloak.onAuthSuccess = undefined
            keycloak.onAuthLogout = undefined
            keycloak.onAuthError = undefined
            keycloak.onTokenExpired = undefined
        }
    }, []);

    function login() {
        keycloak.login().then()
    }

    function logout() {
        keycloak.logout().then(() => {
            setAuthToken(undefined)
            setUser(undefined)
        })
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function accountManagement() {
        keycloak.accountManagement().then()
    }

    return (
        <AuthContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                user,
                login,
                logout,
                accountManagement
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}