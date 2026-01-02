import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {lobbyKeys} from "@/config";
import type {ActiveLobbyResponse, AppError, CreateLobbyRequest, Lobby} from "@/model";
import {
    createLobby,
    readActiveLobby,
    readLobby,
    readOpenLobbiesForGame,
    updateCloseMatchmaking,
    updateJoinLobby,
    updateLeaveLobby,
    updateOpenMatchmaking,
    updateStartSession
} from "@/services";

export function useLobby(lobbyId?: string, pollingEnabled = true) {
    return useQuery<Lobby>({
        enabled: !!lobbyId,
        queryKey: lobbyId ? lobbyKeys.detail(lobbyId) : lobbyKeys.detail(""),
        queryFn: () => {
            if (!lobbyId) throw new Error("No lobbyId")
            return readLobby(lobbyId)
        },
        refetchInterval: pollingEnabled ? 1000 * 5 : false,
        refetchIntervalInBackground: false
    })
}

export function useOpenLobbies(gameId?: string) {
    return useQuery<ActiveLobbyResponse[]>({
        enabled: !!gameId,
        queryKey: gameId ? lobbyKeys.game(gameId) : lobbyKeys.game(""),
        queryFn: () => {
            if (!gameId) throw new Error("No gameId")
            return readOpenLobbiesForGame(gameId)
        },
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useActiveLobby(enabled: boolean) {
    return useQuery<string>({
        enabled: enabled,
        queryKey: lobbyKeys.active,
        queryFn: readActiveLobby,
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })
}

export function useLobbyMutations() {
    const queryClient = useQueryClient()

    const addLobby = useMutation<Lobby, AppError, CreateLobbyRequest>({
        mutationFn: (request: CreateLobbyRequest) => createLobby(request),
        onSuccess: async (_response, request) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.game(request.gameId)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to create lobby"})

    })

    const joinLobby = useMutation<Lobby, AppError, string>({
        mutationFn: (lobbyId: string) => updateJoinLobby(lobbyId),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.detail(response.id)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to join lobby"})

    })

    const leaveLobby = useMutation<Lobby, AppError, string>({
        mutationFn: (lobbyId: string) => updateLeaveLobby(lobbyId),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.detail(response.id)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to leave lobby"})

    })

    const startSession = useMutation<Lobby, AppError, string>({
        mutationFn: (lobbyId: string) => updateStartSession(lobbyId),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.detail(response.id)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to start session"})
    })

    const openMatchmaking = useMutation<Lobby, AppError, string>({
        mutationFn: (lobbyId: string) => updateOpenMatchmaking(lobbyId),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.detail(response.id)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to open matchmaking"})
    })

    const closeMatchmaking = useMutation<Lobby, AppError, string>({
        mutationFn: (lobbyId: string) => updateCloseMatchmaking(lobbyId),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: lobbyKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: lobbyKeys.detail(response.id)})
        },
        onError: () => toaster.create({type: "error", title: "Failed to close matchmaking"})
    })

    return {
        addLobby,
        joinLobby,
        leaveLobby,
        startSession,
        openMatchmaking,
        closeMatchmaking
    }
}