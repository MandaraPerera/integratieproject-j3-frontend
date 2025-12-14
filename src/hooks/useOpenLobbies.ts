import {useQuery} from "@tanstack/react-query";
import {readOpenLobbiesForGame} from "@/services";

export function useOpenLobbies(gameId: string) {
    const getOpenLobbiesForGame = useQuery({
        enabled: !!gameId,
        queryKey: ['lobbies', gameId],
        queryFn: () => readOpenLobbiesForGame(gameId!),
        refetchInterval: 1000 * 5,
        refetchIntervalInBackground: false
    })

    return {
        getOpenLobbiesForGame
    }
}