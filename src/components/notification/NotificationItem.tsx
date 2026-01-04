import {Button, HStack, Text, VStack, Box} from "@chakra-ui/react"
import type {Notification} from "@/model/notification.ts"

interface NotificationItemProps {
    notification: Notification
    onRead: () => void
    onDelete: () => void
    isUpdating?: boolean
}

export function NotificationItem({
                                     notification,
                                     onRead,
                                     onDelete,
                                     isUpdating = false
                                 }: NotificationItemProps) {

    return (
        <HStack
            w="100%"
            align="start"
            justify="space-between"
            p={4}
            rounded="md"
            border="1px solid"
            borderColor="border.profileCard"
            bg={notification.read ? "transparent" : "bg.profileCard"}
        >
            <VStack align="start" gap={1} flex={1}>
                <HStack>
                    <Text fontWeight="semibold">
                        {getNotificationTitle(notification.type)}
                    </Text>

                    {!notification.read && (
                        <Box w="8px" h="8px" bg="purple.400" rounded="full"/>
                    )}
                </HStack>

                <Text fontSize="sm" color="fg.muted">
                    {notification.message}
                </Text>

                <Text fontSize="xs" color="fg.muted">
                    {new Date(notification.createdAt).toLocaleString()}
                </Text>
            </VStack>

            <VStack>
                {!notification.read && (
                    <Button
                        size="sm"
                        rounded="full"
                        variant="surface"
                        colorPalette="purple"
                        onClick={onRead}
                        disabled={isUpdating}
                    >
                        Mark as read
                    </Button>
                )}

                <Button
                    size="sm"
                    rounded="full"
                    colorPalette="red"
                    variant="surface"
                    onClick={onDelete}
                    disabled={isUpdating}
                >
                    Delete
                </Button>
            </VStack>
        </HStack>
    )
}

function getNotificationTitle(type: string): string {
    switch (type) {
        case "FRIEND_REQUEST_IN_GAME":
            return "Friend request"
        case "TURN_IN_GAME":
            return "Your turn"
        case "FRIEND_REQUEST_EMAIL":
            return "Friend request (email)"
        default:
            return "Notification"
    }
}
