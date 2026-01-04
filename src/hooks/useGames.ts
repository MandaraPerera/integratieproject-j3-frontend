import {useQuery} from "@tanstack/react-query";
import {favouriteKeys, gameKeys, purchaseKeys} from "@/config";
import type {AppError, Game, GamePreviewResponse} from "@/model";
import {readFavouriteGames, readGame, readGames, readPurchasedGames} from "@/services";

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

export function useFavouriteGames(loggedIn: boolean) {
    return useQuery<string[], AppError>({
        enabled: loggedIn,
        queryKey: favouriteKeys.all,
        queryFn: readFavouriteGames,
        staleTime: 1000 * 60 * 5,
    });
}

export function usePurchasedGames(loggedIn: boolean) {
    return useQuery<string[], AppError>({
        enabled: loggedIn,
        queryKey: purchaseKeys.all,
        queryFn: readPurchasedGames,
        staleTime: 1000 * 60 * 5,
    });
}