import {useQuery} from "@tanstack/react-query";
import {gameKeys} from "@/config";
import type {Game, GamePreviewResponse} from "@/model";
import {readGame, readGames} from "@/services";

export function useGame(gameId?: string) {
    return useQuery<Game>({
        enabled: !!gameId,
        queryKey: gameId ? gameKeys.detail(gameId) : gameKeys.detail(""),
        queryFn: () => {
            if (!gameId) throw new Error("No gameId")
            return readGame(gameId)
        },
        staleTime: 1000 * 60 * 5
    })
}

export function useGames() {
    return useQuery<GamePreviewResponse[]>({
        queryKey: gameKeys.all,
        queryFn: readGames,
        staleTime: 1000 * 60 * 5
    })
}