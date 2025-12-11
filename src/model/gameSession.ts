export type GameSession = {
    id: string
    startedAt: Date
    endedAt: Date | null
    gameUrl: string
    winner: string | null
    players: string[]
}