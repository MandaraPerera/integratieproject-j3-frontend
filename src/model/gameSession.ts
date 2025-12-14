export type GameSession = {
    id: string
    startedAt: string
    endedAt: string | null
    gameUrl: string
    winner: string | null
    players: string[]
}