import type {GameSessionInProgressResponse} from "@/model";
import {api} from "@/services";

const BASE_URL = '/game-sessions'

export async function readGameSessionGameUrl(gameSessionId: string): Promise<GameSessionInProgressResponse> {
    const response = await api.get(`${BASE_URL}/${gameSessionId}`)
    return response.data
}