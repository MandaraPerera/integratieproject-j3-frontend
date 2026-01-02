import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {friendshipKeys} from "@/config";
import type {AppError, Friendship, SendFriendRequestRequest} from "@/model";
import {
    createFriendship,
    deleteFriendship,
    readAcceptedFriendships,
    readFriendship,
    readReceivedFriendships,
    readSentFriendships,
    updateAcceptFriendship
} from "@/services";

export function useFriendship(friendshipId?: string) {
    return useQuery<Friendship>({
        enabled: !!friendshipId,
        queryKey: friendshipId ? friendshipKeys.detail(friendshipId) : friendshipKeys.detail(""),
        queryFn: () => {
            if (!friendshipId) throw new Error("No friendshipId")
            return readFriendship(friendshipId)
        }
    })
}

export function useReceivedFriendships() {
    return useQuery<Friendship[]>({
        queryKey: friendshipKeys.received,
        queryFn: readReceivedFriendships,
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useSentFriendships() {
    return useQuery<Friendship[]>({
        queryKey: friendshipKeys.sent,
        queryFn: readSentFriendships,
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useAcceptedFriendships() {
    return useQuery<Friendship[]>({
        queryKey: friendshipKeys.accepted,
        queryFn: readAcceptedFriendships,
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useFriendshipMutations() {
    const queryClient = useQueryClient()

    const addFriendship = useMutation<Friendship, AppError, SendFriendRequestRequest>({
        mutationFn: (request: SendFriendRequestRequest) => createFriendship(request),
        onSuccess: async (_response, request) => {
            await queryClient.invalidateQueries({queryKey: friendshipKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: friendshipKeys.detail(request.username)})
        },
        onError: (err) => {
            if (err.kind === "api" && err.status === 409 && err.code === "PLAYER_USERNAME_NOT_FOUND") {
                toaster.create({type: "error", title: "Player not found"})
                return
            }

            if (err.kind === "api" && err.status === 409 && err.code === "FRIENDSHIP_EXISTS") {
                toaster.create({type: "error", title: "Player already added"})
                return
            }

            toaster.create({type: "error", title: "Failed to send friend request"})
        }
    })

    const acceptFriendRequest = useMutation<Friendship, AppError, string>({
        mutationFn: (friendshipId: string) => updateAcceptFriendship(friendshipId),
        onSuccess: async (_response, friendshipId) => {
            await queryClient.invalidateQueries({queryKey: friendshipKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: friendshipKeys.detail(friendshipId)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to accept friend request"})
    })

    const removeFriendship = useMutation<void, AppError, string>({
        mutationFn: (friendshipId: string) => deleteFriendship(friendshipId),
        onSuccess: async (_response, friendshipId) => {
            await queryClient.invalidateQueries({queryKey: friendshipKeys.all, exact: true})
            queryClient.removeQueries({queryKey: friendshipKeys.detail(friendshipId)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to remove friendship"})
    })

    return {
        addFriendship,
        acceptFriendRequest,
        removeFriendship,
    }
}