import axios from "axios";
import type {Game, GamePreview} from "@/model";

export async function readGame(id: string): Promise<Game> {
    const response = await axios.get(`/api/games/${id}`)
    return response.data
}

export async function readGames(): Promise<GamePreview[]> {
    const response = await axios.get('/api/games/active')
    return response.data
}