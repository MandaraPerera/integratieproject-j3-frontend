import type {Friendship} from "@/model";

export function filterFriends(friends: Friendship[] | undefined, currentUserId: string | undefined, search: string) {
    if (!friends || !currentUserId) return []

    const query = search.trim().toLowerCase()
    if (!query) return friends

    return friends.filter(friend => {
        const other = friend.sender.id === currentUserId ? friend.receiver.username : friend.sender.username
        return other.toLowerCase().includes(query)
    })
}