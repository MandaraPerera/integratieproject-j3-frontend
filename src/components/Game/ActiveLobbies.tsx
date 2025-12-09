import {Box, Text, VStack} from "@chakra-ui/react";
import {Error, Loading} from "@/components/Util";
import {useLobbies} from "@/hooks";

interface ActiveLobbiesProps {
    gameId: string
}

export function ActiveLobbies({gameId}: ActiveLobbiesProps) {
    const {getOpenLobbiesForGame: {data: lobbies, isLoading, isError}} = useLobbies(gameId)

    if (isLoading) return <Loading text="Loading lobbies"/>

    if (isError || !lobbies) return <Error text="Failed to load lobbies"/>

    if (lobbies.length === 0) return (
        <Box>
            <Text>No joinable lobbies</Text>
        </Box>
    )

    return (
        <VStack>
            {lobbies.map(lobby => <Text>{lobby.hostUsername}'s lobby</Text>)}
        </VStack>
    )
}