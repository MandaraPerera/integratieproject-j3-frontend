import {useMutation} from "@tanstack/react-query";
import type {AppError, ChatRequest, ChatResponse} from "@/model";
import {sendChatMessage} from "@/services";
import {chatError} from "@/utils";

export function useChat() {
    return useMutation<ChatResponse, AppError, ChatRequest>({
        mutationFn: (request: ChatRequest) => sendChatMessage(request),
        onError: (err) => chatError(err, "Could not send message")
    })
}