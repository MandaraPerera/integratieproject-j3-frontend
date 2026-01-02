export const Role = {
    PLAYER: 'PLAYER',
    MODERATOR: 'MODERATOR'
} as const

export type RoleType = typeof Role[keyof typeof Role]