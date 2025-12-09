import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Lobby} from "@/model";
import {createLobby, getAllOpenLobbiesForGame} from "@/services";

export function useLobbies(gameId?: string) {
    const queryClient = useQueryClient()

    const addLobby = useMutation<Lobby, Error, string>({
        mutationFn: (gameId: string) => createLobby(gameId),
        onSuccess: async (gameId) => {
            await queryClient.invalidateQueries({queryKey: ['lobbies']})
            await queryClient.invalidateQueries({queryKey: ['lobbies', gameId]})
        },
        onError: (error) => console.error(error)
    })

    const getOpenLobbiesForGame = useQuery({
        enabled: !!gameId,
        queryKey: ['lobbies', gameId],
        queryFn: () => getAllOpenLobbiesForGame(gameId!),
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })

    return {
        addLobby,
        getOpenLobbiesForGame
    }
}