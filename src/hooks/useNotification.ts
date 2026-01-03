// hooks/useNotifications.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toaster } from "@/components/ui"
import { notificationKeys } from "@/config"
import type { AppError } from "@/model"
import type { Notification } from "@/model/notification.ts"
import {
    readMyNotifications,
    markNotificationAsRead,
    deleteNotification
} from "../services/notification.ts"

export function useNotifications() {
    return useQuery<Notification[]>({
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

    return {
        markAsRead,
        removeNotification
    }
}
