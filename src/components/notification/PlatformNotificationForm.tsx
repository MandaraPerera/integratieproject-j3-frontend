import { Button, Textarea, VStack, Text } from "@chakra-ui/react"
import { useState } from "react"
import { useNotificationMutations } from "@/hooks/useNotification.ts"

export function PlatformNotificationForm() {
    const [message, setMessage] = useState("")
    const { sendPlatform } = useNotificationMutations()

    const onSubmit = () => {
        if (!message.trim()) return
        sendPlatform.mutate(message)
        setMessage("")
    }

    return (
        <VStack
            w="100%"
            p={4}
            bg="bg.profileCard"
            border="1px solid"
            borderColor="border.profileCard"
            rounded="md"
            align="stretch"
            gap={3}
        >
            <Text fontWeight="semibold">Platform announcement</Text>

            <Textarea
                placeholder="Type a platform-wide notification…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                resize="none"
            />

            <Button
                colorPalette="purple"
                rounded="full"
                onClick={onSubmit}
                loading={sendPlatform.isPending}
            >
                Send notification
            </Button>
        </VStack>
    )
}
