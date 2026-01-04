import type {ChatRequest, ChatResponse} from "@/model/chat";
import {api} from "@/services";

const BASE_URL = '/chat'

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
    const response = await api.post<ChatResponse>(BASE_URL, request)
    return response.data
}

