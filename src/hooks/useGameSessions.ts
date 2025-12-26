import {useQuery} from "@tanstack/react-query";
import {gameSessionKeys} from "@/config";
import type {GameSessionInProgressResponse} from "@/model";
import {readGameSessionGameUrl} from "@/services";

export function useGameSession(gameSessionId?: string) {
    return useQuery<GameSessionInProgressResponse>({
        enabled: !!gameSessionId,
        queryKey: gameSessionId ? gameSessionKeys.detail(gameSessionId) : gameSessionKeys.detail(""),
        queryFn: () => {
            if (!gameSessionId) throw new Error("No gameSessionId")
            return readGameSessionGameUrl(gameSessionId)
        },
        refetchInterval: 1000,
        refetchIntervalInBackground: false
    })
}