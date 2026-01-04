import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {playerKeys} from "@/config";
import type {AppError, Player, PlayerStatsResponse, UpdatePlayerProfileRequest} from "@/model";
import {readOtherPlayer, readPlayer, readPlayerStats, updatePlayer} from "@/services";

export function usePlayer(enabled: boolean) {
    return useQuery<Player>({
        enabled: enabled,
        queryKey: playerKeys.detail("me"),
        queryFn: readPlayer
    })
}

export function useOtherPlayer(playerId: string) {
    return useQuery<Player>({
        enabled: !!playerId,
        queryKey: playerId ? playerKeys.detail(playerId) : playerKeys.detail(""),
        queryFn: () => {
            if (!playerId) throw new Error("No playerId")
            return readOtherPlayer(playerId)
        }
    })
}

export function usePlayerStats(enabled: boolean) {
    return useQuery<PlayerStatsResponse>({
        enabled: enabled,
        queryKey: playerKeys.stats,
        queryFn: readPlayerStats
    })
}

export function usePlayerMutations() {
    const queryClient = useQueryClient()

    const updateProfile = useMutation<Player, AppError, UpdatePlayerProfileRequest>({
        mutationFn: (request: UpdatePlayerProfileRequest) => updatePlayer(request),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: playerKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: playerKeys.detail("me")})
        },
        onError: () => toaster.create({type: "error", title: "Failed to update profile"})
    })

    return {
        updateProfile
    }
}