export type GameSession = {
    id: string
    startedAt: Date
    endedAt: Date | null
    players: string[]
}