import Keycloak from "keycloak-js";
import {type ReactNode, useEffect, useState} from "react";
import {isExpired} from 'react-jwt'
import {toaster} from "@/components/ui";
import type {RoleType, User} from "@/model";
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from "@/services";
import {AuthContext} from "./AuthContext";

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
        function updateUserFromToken() {
            if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

            console.log(keycloak)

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
            addAccessTokenToAuthHeader(keycloak.token)
            updateUserFromToken()
        }

        keycloak.onAuthLogout = () => {
            removeAccessTokenFromAuthHeader()
            setUser(undefined)
        }

        keycloak.onAuthError = () => {
            removeAccessTokenFromAuthHeader()
            setUser(undefined)
        }

        keycloak.onTokenExpired = () => {
            keycloak.updateToken(-1).then(() => {
                addAccessTokenToAuthHeader(keycloak.token)
                updateUserFromToken()
            }).catch(() => {
                removeAccessTokenFromAuthHeader()
                setUser(undefined)
            })
        }

        keycloak.init({
            onLoad: 'check-sso'
        }).catch(() => {
            removeAccessTokenFromAuthHeader()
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
        keycloak.login().then(() => {
            toaster.create({
                title: "Logged in successfully!"
            })
        })
    }

    function logout() {
        keycloak.logout().then(() => {
            removeAccessTokenFromAuthHeader()
            setUser(undefined)
        })
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    return (
        <AuthContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}