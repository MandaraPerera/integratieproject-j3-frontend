import type {RoleType} from "@/model";

// keycloak user
export type User = {
    id: string
    name: string
    username: string
    givenName: string
    familyName: string
    email: string
    roles: RoleType[]
}