import type {RoleType} from "@/model/enum/role.ts";

export type User = {
    id: string
    name: string
    username: string
    givenName: string
    familyName: string
    email: string
    roles: RoleType[]
}