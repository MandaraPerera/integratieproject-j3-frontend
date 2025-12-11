import {Box, Heading, HStack, VStack} from "@chakra-ui/react";
import {useNavigate, useParams} from "react-router-dom";
import {ActiveLobbies, GameDetails} from "@/components/game";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {useGames, useLobbies} from "@/hooks";

export function GameInfo() {
    const navigate = useNavigate()
    const {gameId} = useParams<{ gameId: string }>()
    const {getGame: {data: game, isLoading, isError}} = useGames(gameId)
    const {addLobby: {mutate: addLobby, isPending}} = useLobbies();

    const handleCreateLobby = async () => {
        if (!game) return
        addLobby(game.id, {
            onSuccess: (lobby) => {
                navigate('/lobby/' + lobby.id)
            },
            onError: () => {
                toaster.create({
                    type: "error",
                    title: "Failed to create a lobby"
                })
            }
        })
    }

    if (isLoading) return <Loading text="Loading game"/>
    if (isError || !game) return <Error text="Failed to load game"/>

    return (
        <VStack p={6} gap={4}>
            <Heading fontSize="4xl" fontWeight="800" color="pageTitle">{game.name}</Heading>
            <HStack w="100%" maxW="800px" gap={8} align="start" p={4}>
                <VStack justify="start" h="100%" flex={1}>
                    <ActiveLobbies gameId={game.id}/>
                </VStack>
                <Box flex={1}>
                    <GameDetails game={game} createLobby={handleCreateLobby} isPending={isPending}/>
                </Box>
            </HStack>
        </VStack>
    )
}