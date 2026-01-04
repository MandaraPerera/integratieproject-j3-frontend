// hooks/useNotifications.ts
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import {toaster} from "@/components/ui"
import {notificationKeys} from "@/config"
import type {AppError} from "@/model"
import type {Notification} from "@/model/notification.ts"
import {deleteNotification, markNotificationAsRead, readMyNotifications, sendPlatformNotification} from "@/services"

export function useNotifications(enabled: boolean) {
    return useQuery<Notification[]>({
        enabled: enabled,
        queryKey: notificationKeys.detail(),
        queryFn: readMyNotifications,
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useNotificationMutations() {
    const queryClient = useQueryClient()

    const markAsRead = useMutation<void, AppError, string>({
        mutationFn: (notificationId: string) =>
            markNotificationAsRead(notificationId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: notificationKeys.detail()
            })
        },
        onError: () =>
            toaster.create({
                type: "error",
                title: "Failed to mark notification as read"
            })
    })

    const removeNotification = useMutation<void, AppError, string>({
        mutationFn: (notificationId: string) =>
            deleteNotification(notificationId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: notificationKeys.detail()
            })
        },
        onError: () =>
            toaster.create({
                type: "error",
                title: "Failed to delete notification"
            })
    })

    const sendPlatform = useMutation<void, AppError, string>({
        mutationFn: sendPlatformNotification,
        onSuccess: () => {
            toaster.create({
                type: "success",
                title: "Platform notification sent"
            })
        },
        onError: () => {
            toaster.create({
                type: "error",
                title: "Failed to send platform notification"
            })
        }
    })

    return {
        markAsRead,
        removeNotification,
        sendPlatform
    }
}
