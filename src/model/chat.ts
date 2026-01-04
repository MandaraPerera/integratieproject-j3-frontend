export type ChatMessage = {
    role: "user" | "assistant"
    content: string
}

export type ChatContext = {
    teamId: string
    gameName: string | null
    pageUrl: string
}

export type ChatRequest = {
    question: string
    context: ChatContext
    history: ChatMessage[]
}

export type ChatResponse = {
    answer: string
}

