import {Spinner, Text, VStack} from "@chakra-ui/react"
import {useNotifications, useNotificationMutations} from "@/hooks/useNotification.ts"
import {NotificationItem} from "../notification/NotificationItem.tsx"

export function NotificationList() {
    const {data: notifications, isLoading, isError} = useNotifications()
    const {markAsRead, removeNotification} = useNotificationMutations()

    if (isLoading) {
        return (
            <VStack py={10}>
                <Spinner/>
            </VStack>
        )
    }

    if (isError) {
        return (
            <Text textAlign="center" color="red.500">
                Failed to load notifications
            </Text>
        )
    }

    if (!notifications || notifications.length === 0) {
        return (
            <Text textAlign="center" color="fg.muted">
                You have no notifications
            </Text>
        )
    }

    return (
        <VStack gap={4} align="stretch">
            {notifications.map(notification => (
                <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onRead={() => markAsRead.mutate(notification.id)}
                    onDelete={() => removeNotification.mutate(notification.id)}
                    isUpdating={
                        markAsRead.isPending || removeNotification.isPending
                    }
                />
            ))}
        </VStack>
    )
}
