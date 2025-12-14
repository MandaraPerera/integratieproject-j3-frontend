import {Heading, HStack, Icon, Text, VStack} from "@chakra-ui/react";
import {TbCrown} from "react-icons/tb";
import type {LobbyPlayer} from "@/model";

interface LobbyPlayersProps {
    players: LobbyPlayer[]
}

export function LobbyPlayers({players}: LobbyPlayersProps) {
    return (
        <VStack bg="bg.lobbyPlayersOuter" p={2} rounded="xl" w="100%">
            <Heading color="text.lobbyPlayerCard">Players</Heading>
            <VStack bg="bg.lobbyPlayersInner" w="100%" rounded="xl" py={2}>
                {players.map(player => (
                    <HStack>
                        <Icon bg="bg.lobbyPlayerType" color="icon.lobbyPlayer" rounded="full" boxSize="24px" p={1}>
                            <TbCrown/>
                        </Icon>
                        <Text>{player.username}</Text>
                    </HStack>
                ))}
            </VStack>
        </VStack>
    )
}