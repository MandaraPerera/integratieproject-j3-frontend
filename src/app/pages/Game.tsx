import {Box, Center, HStack, IconButton, VStack} from "@chakra-ui/react";
import {useContext, useEffect} from "react";
import {TbArrowLeft} from "react-icons/tb";
import {useNavigate, useParams} from "react-router-dom";
import {ActiveLobbies, GameDetails} from "@/components/game";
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
        if (isInitialised && !user) {
            return login()
        }
    }, [isInitialised, login, user]);

    const handleCreateLobby = async () => {
        if (!game) return
        if (!user) return

        addLobby({gameId: game.id}, {
            onSuccess: (lobby) => {
                navigate('/lobby/' + lobby.id)
            }
        })
    }

    if (isLoading) return <Loading text="Loading game"/>
    if (isError || !game) return <Error text="Failed to load game"/>

    return (
        <Center p={6}>
            <HStack w="100%" maxW="840px" gap={8} align="start" p={6} position="relative">
                <IconButton variant="ghost" alignSelf="start" colorPalette="purple" rounded="full"
                            onClick={() => navigate('/')}
                            position="absolute" left="-25px">
                    <TbArrowLeft style={{width: "25px", height: "auto"}}/>
                </IconButton>
                <VStack justify="start" h="100%" flex={1}>
                    <ActiveLobbies gameId={game.id}/>
                </VStack>
                <Box flex={1}>
                    <GameDetails game={game} createLobby={handleCreateLobby} isPending={isPending}/>
                </Box>
            </HStack>
        </Center>
    )
}