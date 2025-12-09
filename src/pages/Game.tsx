import {Button, HStack, VStack} from "@chakra-ui/react";
import {useLocation, useNavigate} from "react-router-dom";
import {ActiveLobbies, GameDetails} from "@/components/Game";
import {toaster} from "@/components/ui";
import {Error} from "@/components/Util";
import {useLobbies} from "@/hooks";
import type {Game} from "@/model";

export function Game() {
    const navigate = useNavigate()
    const {state: game} = useLocation() as { state: Game | null }
    const {addLobby} = useLobbies();

    const handleCreateLobby = async () => {
        if (!game) return

        addLobby.mutate(game.id, {
            onSuccess: (lobby) => {
                navigate('/lobby', {state: lobby})
            },
            onError: () => {
                toaster.create({
                    type: "error",
                    title: "Failed to create a lobby"
                })
            }
        })
    }

    if (!game) return <Error text="Error loading game data"/>

    return (
        <HStack w="100%" justify="center" gap={8}>
            <VStack justify="start" h="100%">
                <ActiveLobbies gameId={game.id}/>
                <Button size="xl" onClick={handleCreateLobby} loading={addLobby.isPending}>Create lobby</Button>
            </VStack>
            <GameDetails game={game}/>
        </HStack>
    )
}