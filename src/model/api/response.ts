export type GamePreview = {
    id: string
    imageUrl: string
}

export type ActiveLobbyResponse = {
    id: string
    startedAt: string
    status: string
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