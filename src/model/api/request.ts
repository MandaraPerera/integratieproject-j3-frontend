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

export type IngestSitemapRequest = {
    sitemapUrl: string
}

export type ChatRequest = {
    question: string
    playerId: string | null
    context: ChatContext
    history: ChatMessage[]
}

export type ChatContext = {
    teamId: string
    gameName: string | null
    pageUrl: string
}

export type ChatMessage = {
    role: "user" | "assistant"
    content: string
}