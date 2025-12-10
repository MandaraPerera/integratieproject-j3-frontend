import {Button, HStack, VStack} from "@chakra-ui/react";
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
        <HStack w="100%" justify="center" gap={8}>
            <VStack justify="start" h="100%">
                <ActiveLobbies gameId={game.id}/>
                <Button size="xl" onClick={handleCreateLobby} loading={isPending}>Create lobby</Button>
            </VStack>
            <GameDetails game={game}/>
        </HStack>
    )
}