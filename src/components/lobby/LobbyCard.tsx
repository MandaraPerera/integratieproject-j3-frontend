import {Button, HStack, Text, VStack} from "@chakra-ui/react";
import type {ActiveLobbyResponse} from "@/model";

interface LobbyCardProps {
    lobby: ActiveLobbyResponse
    handleJoin: (lobbyId: string) => void
    loading: boolean
}

export function LobbyCard({lobby, handleJoin, loading}: LobbyCardProps) {
    return (
        <HStack bg="bg.lobbyCard" py={2} px={4} w="100%" rounded="xl" borderBottomWidth="3px"
                borderColor="border.lobbyCard">
            <VStack w="100%" align="start">
                <Text fontSize="lg" fontWeight="700">{lobby.hostUsername}'s lobby</Text>
                <Text fontSize="lg" fontWeight="700" color="text.lobbyCardPlayers">
                    {lobby.playersInLobby}/{lobby.maxPlayers} Players
                </Text>
            </VStack>
            <Button onClick={() => handleJoin(lobby.id)} loading={loading}
                    rounded="full" px={6} bg="bg.lobbyButton" fontSize="lg" fontWeight="600">
                JOIN
            </Button>
        </HStack>
    )
}