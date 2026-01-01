import {Button, Heading, Text, VStack} from "@chakra-ui/react";
import {toaster} from "@/components/ui";
import {useLobbyMutations} from "@/hooks";
import type {Lobby} from "@/model";
import {formatTime} from "@/utils";

interface LobbyDetailsProps {
    lobby: Lobby
    refetch: () => void
    now: number
}

export function LobbyDetails({lobby, refetch, now}: LobbyDetailsProps) {
    const {
        openMatchmaking: {mutate: openMatchmaking, isPending: isPendingOpenMM},
        closeMatchmaking: {mutate: closeMatchmaking, isPending: isPendingCloseMM}
    } = useLobbyMutations()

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
                <Heading>{lobby.game.name}</Heading>
                <Text px={2}>{lobby.game.description}</Text>
                <Text mt={8}>Lobby started at {formatTime(lobby.startedAt, now)}</Text>
                <Button onClick={handleToggleMatchmaking} loading={isPendingOpenMM || isPendingCloseMM}
                        w="100%" bg="bg.lobbyDetailsButton" color="revert" rounded="lg"
                >
                    {lobby.isMatchmakingOpen ? "Close" : "Open"} Matchmaking
                </Button>
            </VStack>
        </VStack>
    )
}