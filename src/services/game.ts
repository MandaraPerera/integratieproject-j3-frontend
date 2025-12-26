import type {Game, GamePreviewResponse} from "@/model";
import {api} from "@/services";

const BASE_URL = '/games'

export async function readGame(id: string): Promise<Game> {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
}

export async function readGames(): Promise<GamePreviewResponse[]> {
    const response = await api.get(`${BASE_URL}/active`)
    return response.data
}