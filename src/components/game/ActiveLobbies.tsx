import {Box, Button, HStack, Text, VStack} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {useLobbies, useOpenLobbies} from "@/hooks";

interface ActiveLobbiesProps {
    gameId: string
}

export function ActiveLobbies({gameId}: ActiveLobbiesProps) {
    const navigate = useNavigate()
    const {joinLobby: {mutate: joinLobby, isPending: joinLoading}} = useLobbies()
    const {
        getOpenLobbiesForGame: {data: lobbies, isLoading: fetchLoading, isError: fetchError}
    } = useOpenLobbies(gameId)

    const handleJoin = (lobbyId: string) => {
        joinLobby(lobbyId, {
            onSuccess: () => {
                navigate('/lobby/' + lobbyId)
            },
            onError: () => {
                toaster.create({
                    type: "error",
                    title: "Failed to join lobby"
                })
            }
        })
    }

    if (fetchLoading) return <Loading text="Loading lobbies"/>

    if (fetchError || !lobbies) return <Error text="Failed to load lobbies"/>

    if (lobbies.length === 0) return (
        <Box>
            <Text>No joinable lobbies</Text>
        </Box>
    )

    return (
        <VStack>
            {lobbies.map(lobby => (
                <HStack key={lobby.id}>
                    <Text>{lobby.hostUsername}'s lobby</Text>
                    <Button onClick={() => handleJoin(lobby.id)} loading={joinLoading}>Join</Button>
                </HStack>
            ))}
        </VStack>
    )
}