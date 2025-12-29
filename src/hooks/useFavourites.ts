import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {favouriteKeys} from "@/config";
import type {AppError} from "@/model";
import {readFavourite, updateToggleFavourite} from "@/services";

export function useFavourite(isInitialised: boolean, gameId?: string) {
    return useQuery<boolean>({
        enabled: !!gameId && isInitialised,
        queryKey: gameId ? favouriteKeys.detail(gameId) : favouriteKeys.detail(""),
        queryFn: () => {
            if (!gameId) throw new Error("No gameId")
            return readFavourite(gameId)
        }
    })
}

export function useFavouriteMutations() {
    const queryClient = useQueryClient()

    const toggleFavourite = useMutation<boolean, AppError, string>({
        mutationFn: (gameId: string) => updateToggleFavourite(gameId),
        onSuccess: async (_response, gameId) => {
            await queryClient.invalidateQueries({queryKey: favouriteKeys.all})
            await queryClient.invalidateQueries({queryKey: favouriteKeys.detail(gameId)})
        },
        onError: () => toaster.create({type: "error", title: "Request failed"})
    })

    return {
        toggleFavourite
    }
}