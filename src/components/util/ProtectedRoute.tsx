import {type ReactNode, useContext} from "react";
import {Error} from "@/components/util";
import {AuthContext} from "@/context";
import {type RoleType} from "@/model";

interface ProtectedRouteProps {
    allowedRoles?: RoleType[]
    allowedIds?: string[]
    children: ReactNode
}

export function ProtectedRoute({allowedRoles, allowedIds, children}: ProtectedRouteProps) {
    const {user} = useContext(AuthContext)

    if (!user) return <Error text="You are not logged in"/>

    if (allowedRoles?.length && !allowedRoles.some(role => user.roles.includes(role)))
        return <Error text="You are not authorized to view this page"/>

    if (allowedIds?.length && !allowedIds.includes(user.id))
        return <Error text="You are not authorized to view this page"/>

    return children;
}