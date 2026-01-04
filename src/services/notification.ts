// services/notifications.ts
import { api } from "@/services"
import type { Notification } from "../model/notification.ts"

const BASE_URL = "/notifications"

export async function readMyNotifications(): Promise<Notification[]> {
    const response = await api.get(`${BASE_URL}/me`)
    return response.data
}

export async function markNotificationAsRead(notificationId: string): Promise<void> {
    await api.patch(`${BASE_URL}/${notificationId}/read`)
}

export async function deleteNotification(notificationId: string): Promise<void> {
    await api.delete(`${BASE_URL}/${notificationId}`)
}

export async function sendPlatformNotification(message: string): Promise<void> {
    await api.post(`${BASE_URL}/platform`, { message })
}