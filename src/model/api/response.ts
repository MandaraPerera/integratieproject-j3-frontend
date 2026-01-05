export type GamePreviewResponse = {
    id: string
    imageUrl: string
}

export type ActiveLobbyResponse = {
    id: string
    hostUsername: string
    playersInLobby: number
    maxPlayers: number
}

export type GameSessionInProgressResponse = {
    gameUrl: string
    lobbyId: string
    ended: boolean
    winner: string | null,
    players: string[]
}

export type PlayerStatsResponse = {
    gamesPlayed: number
    gamesWon: number
    gamesDrawn: number
}

export type ChatResponse = {
    answer: string
    error: string
}