import {useQuery} from "@tanstack/react-query";
import type {Game} from "@/model";
import {readGame, readGames} from "@/services";

export function useGames(gameId?: string) {
    const getGame = useQuery<Game>({
        enabled: !!gameId,
        queryKey: ['games', gameId],
        queryFn: () => {
            if (!gameId) throw new Error("No gameId")
            return readGame(gameId)
        },
        staleTime: 1000 * 60 * 5
    })

    const getGames = useQuery({
        queryKey: ['games'],
        queryFn: readGames,
        staleTime: 1000 * 60 * 5
    })

    return {
        getGame,
        getGames
    }
}