export type GamePreview = {
    id: string
    imageUrl: string
}

export type ActiveLobbyResponse = {
    id: string
    startedAt: Date
    status: string
    hostUsername: string
    playersInLobby: number
    maxPlayers: number
}