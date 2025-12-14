import {useLocation} from "react-router-dom";
import {Error} from "@/components/util";

export function GameSession() {
    const {state: gameUrl} = useLocation() as { state: string | null }

    if (!gameUrl) return <Error text="Failed to load game"/>

    return (
        <iframe
            width="100%" height="100%"
            src={gameUrl}
        />
    )
}