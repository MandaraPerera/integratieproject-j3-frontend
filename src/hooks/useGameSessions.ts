import {useQuery} from "@tanstack/react-query";
import {readGameSessionGameUrl} from "@/services/game-session.ts";

export function useGameSessions(gameSessionId?: string) {
    const getGameSessionGameUrl = useQuery({
        enabled: !!gameSessionId,
        queryKey: ['game-session', gameSessionId],
        queryFn: () => readGameSessionGameUrl(gameSessionId!)
    })

    return {
        getGameSessionGameUrl
    }
}