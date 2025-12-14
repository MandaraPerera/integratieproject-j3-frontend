import {Button} from "@chakra-ui/react";
import {toaster} from "@/components/ui";
import {useLobbies} from "@/hooks";
import type {Lobby} from "@/model";

interface LobbyDetailsProps {
    lobby: Lobby
    refetch: () => void
}

export function LobbyDetails({lobby, refetch}: LobbyDetailsProps) {
    const {
        openMatchmaking: {mutate: openMatchmaking, isPending: isPendingOpenMM},
        closeMatchmaking: {mutate: closeMatchmaking, isPending: isPendingCloseMM}
    } = useLobbies(lobby.id)

    const handleToggleMatchmaking = () => {
        if (!lobby) return

        if (lobby.isMatchmakingOpen) {
            closeMatchmaking(lobby.id, {
                onSuccess: () => refetch(),
                onError: () => {
                    toaster.create({
                        type: "error",
                        title: "Failed to open matchmaking"
                    })
                }
            })
        } else {
            openMatchmaking(lobby.id, {
                onSuccess: () => refetch(),
                onError: () => {
                    toaster.create({
                        type: "error",
                        title: "Failed to close matchmaking"
                    })
                }
            })
        }
    }

    return (
        <Button onClick={handleToggleMatchmaking} loading={isPendingOpenMM || isPendingCloseMM}>
            {lobby.isMatchmakingOpen ? "Close" : "Open"} Matchmaking
        </Button>
    )
}