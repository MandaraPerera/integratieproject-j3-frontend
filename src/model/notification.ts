export type Notification = {
    id: string
    playerId: string
    type: string
    message: string
    read: boolean
    createdAt: string
}

export type NotificationSettings = {
    turnNotificationInGame: boolean
    friendRequestNotificationInGame: boolean
    friendRequestNotificationEmail: boolean
}