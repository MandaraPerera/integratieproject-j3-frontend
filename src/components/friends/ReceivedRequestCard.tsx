import {Avatar, HStack, IconButton, Spacer, Text} from "@chakra-ui/react";
import {TbCheck, TbX} from "react-icons/tb";
import type {Friendship} from "@/model";

interface ReceivedRequestCardProps {
    request: Friendship
    isPendingAccept: boolean
    isPendingDelete: boolean
    acceptRequest: (friendshipId: string, username: string) => void
    removeRequest: (friendshipId: string, username: string) => void
}

export function ReceivedRequestCard(
    {request, isPendingAccept, isPendingDelete, acceptRequest, removeRequest}: ReceivedRequestCardProps) {

    return (
        <HStack bg="bg.friendCard" w="100%" gap={4} p={2} rounded="lg">
            <Avatar.Root variant="solid" colorPalette="purple">
                <Avatar.Fallback name={request.sender.username}/>
            </Avatar.Root>
            <Text fontWeight="600" fontSize="lg">{request.sender.username}</Text>
            <Spacer/>
            <IconButton variant="outline" rounded="full" colorPalette="purple" loading={isPendingAccept}
                        onClick={() => acceptRequest(request.id, request.sender.username)}>
                <TbCheck/>
            </IconButton>
            <IconButton variant="outline" rounded="full" colorPalette="purple" loading={isPendingDelete}
                        onClick={() => removeRequest(request.id, request.sender.username)}>
                <TbX/>
            </IconButton>
        </HStack>
    )
}