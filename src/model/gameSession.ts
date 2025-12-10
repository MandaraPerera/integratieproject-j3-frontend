export type GameSession = {
    id: string
    startedAt: Date
    endedAt: Date | null
    gameUrl: string
    players: string[]
}