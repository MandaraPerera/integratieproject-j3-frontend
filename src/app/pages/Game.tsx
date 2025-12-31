import {Box, HStack, VStack} from "@chakra-ui/react";
import {useContext, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {ActiveLobbies, GameDetails} from "@/components/game";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {AuthContext} from "@/context";
import {useGame, useLobbyMutations} from "@/hooks";

export function Game() {
    const navigate = useNavigate()
    const {user, isInitialised, login} = useContext(AuthContext)
    const {gameId} = useParams<{ gameId: string }>()
    const {data: game, isLoading, isError} = useGame(gameId)
    const {addLobby: {mutate: addLobby, isPending}} = useLobbyMutations();

    useEffect(() => {
        if (isInitialised) {
            if (!user) {
                return login()
            }
        }
    }, [isInitialised, login, user]);

    const handleCreateLobby = async () => {
        if (!game) return
        if (!user) return

        addLobby({gameId: game.id}, {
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