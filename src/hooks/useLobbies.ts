import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Lobby} from "@/model";
import {
    createLobby,
    readLobby,
    updateCloseMatchmaking,
    updateJoinLobby,
    updateLeaveLobby,
    updateOpenMatchmaking,
    updateStartSession
} from "@/services";

export function useLobbies(lobbyId?: string) {
    const queryClient = useQueryClient()

    const addLobby = useMutation<Lobby, Error, string>({
        mutationFn: (gameId: string) => createLobby(gameId),
        onSuccess: async (_lobby, gameId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', gameId]})
        },
        onError: (error) => console.error(error)
    })

    const getLobby = useQuery<Lobby>({
        enabled: !!lobbyId,
        queryKey: ['lobbies', lobbyId],
        queryFn: () => {
            if (!lobbyId) throw new Error("No lobbyId")
            return readLobby(lobbyId)
        },
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })

    const joinLobby = useMutation<Lobby, Error, string>({
        mutationFn: (lobbyId: string) => updateJoinLobby(lobbyId),
        onSuccess: async (lobbyId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', lobbyId]})
        },
        onError: (error) => console.error(error)
    })

    const leaveLobby = useMutation<Lobby, Error, string>({
        mutationFn: (lobbyId: string) => updateLeaveLobby(lobbyId),
        onSuccess: async (lobbyId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', lobbyId]})
        },
        onError: (error) => console.error(error)
    })

    const startSession = useMutation<Lobby, Error, string>({
        mutationFn: (lobbyId: string) => updateStartSession(lobbyId),
        onSuccess: async (lobbyId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', lobbyId]})
        },
        onError: (error) => console.error(error)
    })

    const openMatchmaking = useMutation<Lobby, Error, string>({
        mutationFn: (lobbyId: string) => updateOpenMatchmaking(lobbyId),
        onSuccess: async (lobbyId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', lobbyId]})
        },
        onError: (error) => console.error(error)
    })

    const closeMatchmaking = useMutation<Lobby, Error, string>({
        mutationFn: (lobbyId: string) => updateCloseMatchmaking(lobbyId),
        onSuccess: async (lobbyId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', lobbyId]})
        },
        onError: (error) => console.error(error)
    })

    return {
        addLobby,
        getLobby,
        joinLobby,
        leaveLobby,
        startSession,
        openMatchmaking,
        closeMatchmaking
    }
}