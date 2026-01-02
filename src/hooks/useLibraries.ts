import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {favouriteKeys, purchaseKeys} from "@/config";
import type {AppError} from "@/model";
import {readIsFavourite, readIsPurchased, updateAddToFavourite, updateRemoveFromFavourite} from "@/services";

export function useFavourite(isInitialised: boolean, gameId?: string) {
    return useQuery<boolean, AppError>({
        queryKey: gameId ? favouriteKeys.detail(gameId) : favouriteKeys.detail(""),
        enabled: !!gameId && isInitialised,
        queryFn: async () => {
            if (!gameId) throw new Error("No gameId");
            return await readIsFavourite(gameId);
        },
    });
}

export function usePurchased(isInitialised: boolean, gameId?: string) {
    return useQuery<boolean, AppError>({
        queryKey: gameId ? purchaseKeys.detail(gameId) : purchaseKeys.detail(""),
        enabled: !!gameId && isInitialised,
        queryFn: async () => {
            if (!gameId) throw new Error("No gameId");
            return await readIsPurchased(gameId);
        },
    });
}

export function useLibraryMutations() {
    const queryClient = useQueryClient();

    const addAsFavourite = useMutation<boolean, AppError, string>({
        mutationFn: (gameId: string) => updateAddToFavourite(gameId),
        onSuccess: async (_response, gameId) => {
            await queryClient.invalidateQueries({queryKey: favouriteKeys.all, exact: true});
            await queryClient.invalidateQueries({queryKey: favouriteKeys.detail(gameId)});
        },
        onError: () => toaster.create({type: "error", title: "Failed to add to favourites"}),
    });

    const removeFromFavourite = useMutation<boolean, AppError, string>({
        mutationFn: (gameId) => updateRemoveFromFavourite(gameId),
        onSuccess: async (_response, gameId) => {
            await queryClient.invalidateQueries({queryKey: favouriteKeys.all, exact: true});
            await queryClient.invalidateQueries({queryKey: favouriteKeys.detail(gameId)});
        },
        onError: () => toaster.create({type: "error", title: "Failed to remove from favourites"}),
    });

    return {
        addAsFavourite,
        removeFromFavourite
    };
}