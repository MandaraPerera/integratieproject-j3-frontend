import type {Player, PlayerStatsResponse, UpdatePlayerProfileRequest} from "@/model";
import {api} from "@/services";

const BASE_URL = '/players'

export async function readPlayer(): Promise<Player> {
    const response = await api.get(`${BASE_URL}`)
    return response.data
}

export async function readOtherPlayer(id: string): Promise<Player> {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
}

export async function readPlayerStats(): Promise<PlayerStatsResponse> {
    const response = await api.get(`${BASE_URL}/stats`)
    return response.data
}

export async function updatePlayer(request: UpdatePlayerProfileRequest): Promise<Player> {
    const response = await api.patch(`${BASE_URL}`, request)
    return response.data
}