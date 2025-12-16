import axios from "axios";
import type {GameSessionInProgressResponse} from "@/model";

const BASE_URL = '/api/game-sessions'

export async function readGameSessionGameUrl(gameSessionId: string): Promise<GameSessionInProgressResponse> {
    const response = await axios.get(`${BASE_URL}/${gameSessionId}`)
    return response.data
}