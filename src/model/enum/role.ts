export const Role = {
    PLAYER: "player",
    MODERATOR: "moderator"
} as const;

export type RoleType = typeof Role[keyof typeof Role];