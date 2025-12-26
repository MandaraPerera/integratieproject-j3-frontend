export type Friendship = {
    id: string
    sender: FriendshipPlayer
    receiver: FriendshipPlayer
    status: string
    invitedAt: string
    connectedAt: string | null
}

export type FriendshipPlayer = {
    id: string
    username: string
}