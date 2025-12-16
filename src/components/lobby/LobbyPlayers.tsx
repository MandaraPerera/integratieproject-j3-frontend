import {Heading, HStack, Icon, Text, VStack} from "@chakra-ui/react";
import {TbCrown, TbUser} from "react-icons/tb";
import type {LobbyPlayer} from "@/model";

interface LobbyPlayersProps {
    players: LobbyPlayer[]
    maxPlayers: number
}

export function LobbyPlayers({players, maxPlayers}: LobbyPlayersProps) {
    return (
        <VStack bg="bg.lobbyCardOuter" p={2} rounded="2xl" w="100%">
            <Heading color="text.lobbyCard">PLAYERS ({players.length}/{maxPlayers})</Heading>
            <VStack bg="bg.lobbyCardInner" w="100%" rounded="xl" py={2}>
                {players.map(player => (
                    <HStack key={player.id}>
                        <Icon bg="bg.lobbyPlayerType" color="icon.lobbyPlayer" rounded="full" boxSize="24px" p={1}>
                            {player.isHost ? <TbCrown/> : <TbUser/>}
                        </Icon>
                        <Text>{player.username}</Text>
                    </HStack>
                ))}
            </VStack>
        </VStack>
    )
}