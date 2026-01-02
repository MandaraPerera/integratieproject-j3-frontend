// platform player
import type {CountryType} from "@/model/enum/country.ts";
import type {GenderType} from "@/model/enum/gender.ts";

export type Player = {
    id: string
    username: string
    email: string
    firstName: string
    lastName: string
    birthDate: string
    country: CountryType
    gender: GenderType
    libraryId: string
}