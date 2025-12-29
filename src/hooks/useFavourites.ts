import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {favouriteKeys} from "@/config";
import type {AppError} from "@/model";
import {readFavourite, addFavourite, removeFavourite} from "@/services";

export function useFavourite(isInitialised: boolean, gameId?: string) {
    const key = favouriteKeys.detail(gameId ?? "__no_game__");

    return useQuery<boolean, AppError>({
        queryKey: key,
        enabled: !!gameId && isInitialised,
        queryFn: async () => {
            if (!gameId) throw new Error("No gameId");
            return await readFavourite(gameId);
        },
    });
}

export function useFavouriteMutations() {
    const queryClient = useQueryClient();

    const invalidate = async (id?: string) => {
        await queryClient.invalidateQueries({ queryKey: favouriteKeys.all });
        if (id) {
            await queryClient.invalidateQueries({ queryKey: favouriteKeys.detail(id) });
        }
    };

    const addAsFavourite = useMutation<boolean, AppError, string>({
        mutationFn: (gameId) => addFavourite(gameId),
        onError: () => toaster.create({ type: "error", title: "Request failed" }),
        onSettled: (_data, _err, gameId) => {
            void invalidate(gameId);
        },
    });

    const removeFromFavourite = useMutation<boolean, AppError, string>({
        mutationFn: (gameId) => removeFavourite(gameId),
        onError: () => toaster.create({ type: "error", title: "Request failed" }),
        onSettled: (_data, _err, gameId) => {
            void invalidate(gameId);
        },
    });

    return {
        addAsFavourite,
        removeFromFavourite,
        addAsFavouriteAsync: (id: string) => addAsFavourite.mutateAsync(id),
        removeFromFavouriteAsync: (id: string) => removeFromFavourite.mutateAsync(id),
    };
}