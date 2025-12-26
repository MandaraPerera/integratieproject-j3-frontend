import {Avatar, Button, Dialog, HStack, IconButton, Portal, Spacer, Text} from "@chakra-ui/react";
import {useState} from "react";
import {TbX} from "react-icons/tb";
import type {Friendship} from "@/model";

interface FriendCardProps {
    friendship: Friendship
    currentUserId: string
    removeFriendPending: boolean
    removeFriend: (friendshipId: string, friendUsername: string) => void
}

export function FriendCard({friendship, currentUserId, removeFriendPending, removeFriend}: FriendCardProps) {
    const [open, setOpen] = useState<boolean>(false)

    const friend = friendship.sender.id === currentUserId ? friendship.receiver : friendship.sender;

    return (
        <>
            <HStack bg="bg.friendCard" w="100%" gap={4} p={2} rounded="lg">
                <Avatar.Root variant="solid" colorPalette="purple">
                    <Avatar.Fallback name={friend.username}/>
                </Avatar.Root>
                <Text fontWeight="600" fontSize="lg">{friend.username}</Text>
                <Spacer/>
                <IconButton variant="outline" rounded="full" colorPalette="purple" onClick={() => setOpen(true)}>
                    <TbX/>
                </IconButton>
            </HStack>
            <Dialog.Root lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
                <Portal>
                    <Dialog.Backdrop/>
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Remove {friend.username} as a friend?</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button variant="outline">Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button colorPalette="red" loading={removeFriendPending}
                                        onClick={() => removeFriend(friendship.id, friend.username)}>
                                    Confirm
                                </Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </>
    )
}