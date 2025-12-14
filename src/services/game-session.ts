import axios from "axios";
import type {GameSessionUrlResponse} from "@/model";

const BASE_URL = '/api/game-sessions'

export async function readGameSessionGameUrl(gameSessionId: string): Promise<GameSessionUrlResponse> {
    const response = await axios.get(`${BASE_URL}/${gameSessionId}`)
    return response.data
}