import {Button, Heading, Text, VStack} from "@chakra-ui/react";
import {useLobbyMutations} from "@/hooks";
import type {Lobby} from "@/model";
import {formatTime} from "@/utils";

interface LobbyDetailsProps {
    lobby: Lobby
    refetch: () => void
    now: number
    isHost?: boolean
}

export function LobbyDetails({lobby, refetch, now, isHost}: LobbyDetailsProps) {
    const {
        openMatchmaking: {mutate: openMatchmaking, isPending: isPendingOpenMM},
        closeMatchmaking: {mutate: closeMatchmaking, isPending: isPendingCloseMM}
    } = useLobbyMutations()

    const handleToggleMatchmaking = () => {
        if (!lobby) return

        if (lobby.isMatchmakingOpen) {
            closeMatchmaking(lobby.id, {
                onSuccess: () => refetch()
            })
        } else {
            openMatchmaking(lobby.id, {
                onSuccess: () => refetch()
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
                        display={isHost ? "inline-flex" : "none"} w="100%"
                        bg="bg.lobbyDetailsButton" color="revert" rounded="lg"
                >
                    {lobby.isMatchmakingOpen ? "Close" : "Open"} Matchmaking
                </Button>
            </VStack>
        </VStack>
    )
}