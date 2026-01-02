export type CreateLobbyRequest = {
    gameId: string
}

export type SendFriendRequestRequest = {
    username: string
}

export type PlacePurchaseRequest = {
    gameId: string
}

export type UpdatePlayerProfileRequest = Partial<{
    birthDate: string
    country: string
    gender: string
}>