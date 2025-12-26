import {Avatar, HStack, IconButton, Spacer, Text} from "@chakra-ui/react";
import {TbX} from "react-icons/tb";
import type {Friendship} from "@/model";

interface SentRequestCardProps {
    request: Friendship
    isPending: boolean
    removeRequest: (friendshipId: string, username: string) => void
}

export function SentRequestCard({request, isPending, removeRequest}: SentRequestCardProps) {
    return (
        <HStack bg="bg.friendCard" w="100%" gap={4} p={2} rounded="lg">
            <Avatar.Root variant="solid" colorPalette="purple">
                <Avatar.Fallback name={request.receiver.username}/>
            </Avatar.Root>
            <Text fontWeight="600" fontSize="lg">{request.receiver.username}</Text>
            <Spacer/>
            <IconButton variant="outline" rounded="full" colorPalette="purple" loading={isPending}
                        onClick={() => removeRequest(request.id, request.receiver.username)}>
                <TbX/>
            </IconButton>
        </HStack>
    )
}