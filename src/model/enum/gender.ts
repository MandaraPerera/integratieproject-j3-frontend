export const Gender = {
    MALE: 'MALE',
    FEMALE: 'FEMALE'
} as const

export type GenderType = typeof Gender[keyof typeof Gender]

export const GENDER_OPTIONS: ReadonlyArray<{ label: string, value: GenderType }> =
    (Object.values(Gender) as GenderType[]).map(value => ({
        label: value.charAt(0) + value.slice(1).toLowerCase(),
        value
    }))