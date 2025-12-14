import {Button, Heading, Text, VStack} from "@chakra-ui/react";
import {toaster} from "@/components/ui";
import {useLobbies} from "@/hooks";
import type {Lobby} from "@/model";
import {formatDate} from "@/util";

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
        <VStack bg="bg.lobbyCardOuter" p={2} rounded="2xl" w="100%">
            <Heading color="text.lobbyCard">DETAILS</Heading>
            <VStack bg="bg.lobbyCardInner" w="100%" rounded="xl" p={2}>
                <Text>{lobby.game.name}</Text>
                <Text>{lobby.game.description}</Text>
                <Text>{formatDate(lobby.startedAt)}</Text>
                <Button onClick={handleToggleMatchmaking} loading={isPendingOpenMM || isPendingCloseMM}
                        w="100%" bg="bg.lobbyDetailsButton" color="revert"
                >
                    {lobby.isMatchmakingOpen ? "Close" : "Open"} Matchmaking
                </Button>
            </VStack>
        </VStack>
    )
}