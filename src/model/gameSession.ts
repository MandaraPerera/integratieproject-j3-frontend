export type GameSession = {
    id: string
    startedAt: string
    endedAt: string | null
    gameUrl: string
    winner: string | null
    players: GameSessionPlayer[]
}

export type GameSessionPlayer = {
    playerId: string
    username: string
}