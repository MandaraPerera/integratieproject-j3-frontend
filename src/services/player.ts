import type {NotificationSettings} from "@/hooks/useNotificationSettings.ts";
import type {Player, PlayerStatsResponse, UpdatePlayerProfileRequest} from "@/model";
import {api} from "@/services/axios.ts";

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

export async function readNotificationSettings(): Promise<NotificationSettings> {
    const response = await api.get(`${BASE_URL}/me/notifications`)
    return response.data
}

export async function updateNotificationSettings(settings: Partial<NotificationSettings>): Promise<NotificationSettings> {
    const response = await api.patch(`${BASE_URL}/me/notificationsUpdate`, settings)
    return response.data
}