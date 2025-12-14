import {useParams} from "react-router-dom";
import {Error, Loading} from "@/components/util";
import {useGameSessions} from "@/hooks";

export function GameSession() {
    const {sessionId} = useParams<{ sessionId: string }>()
    const {getGameSessionGameUrl: {data, isLoading, isError}} = useGameSessions(sessionId)

    if (isLoading) return <Loading text="Loading game session"/>
    if (!sessionId) return <Error text="Failed to load game session"/>
    if (isError || !data) return <Error text="Failed to load game session"/>

    return (
        <iframe
            width="100%" height="100%"
            src={data.gameUrl}
        />
    )
}