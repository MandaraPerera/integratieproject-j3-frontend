import {Button, Center, HStack, VStack} from "@chakra-ui/react";
import {useCallback, useContext, useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {LobbyDetails, LobbyPlayers, LobbySessions} from "@/components/lobby";
import {toaster} from "@/components/ui";
import {Error, Loading, ProtectedRoute} from "@/components/util";
import {AuthContext} from "@/context";
import {useLobbies} from "@/hooks";


export function Lobby() {
    const navigate = useNavigate()
    const {user} = useContext(AuthContext)
    const {lobbyId} = useParams<{ lobbyId: string }>()
    const [now, setNow] = useState(() => Date.now())

    const {
        getLobby: {data: lobby, isLoading, isError, refetch},
        leaveLobby: {mutate: leaveLobby, isPending: isPendingLeave},
        startSession: {mutate: startSession, isPending: isPendingStartSession},
    } = useLobbies(lobbyId)

    useEffect(() => {
        if (!lobby || !user) return

        if (lobby.status === "SESSION_IN_PROGRESS") {
            const session = lobby.sessions.at(-1)
            if (session) navigate('/game-session/' + session.id)
        }
    }, [lobby, navigate, user]);


    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);

    const handleLeave = useCallback(() => {
        if (!lobby) return

        leaveLobby(lobby.id, {
            onSuccess: () => {
                navigate('/')
            },
            onError: () => {
                toaster.create({
                    type: "error",
                    title: "Failed to leave lobby"
                })
            }
        })
    }, [leaveLobby, lobby, navigate]);

    const handleStartSession = async () => {
        if (!lobby) return

        startSession(lobby.id, {
            onError: () => {
                toaster.create({
                    type: "error",
                    title: "Failed to start session"
                })
            }
        })
    }

    if (isLoading) return <Loading text="Loading lobby"/>

    if (!lobbyId) return <Error text="Error loading lobby data"/>
    if (!user) return <Error text="Error loading user data"/>

    if (isError || !lobby) return <Error text="Failed to load lobby"/>

    return (
        <ProtectedRoute allowedIds={lobby.players.map(p => p.playerId)}>
            <Center>
                <HStack w="100%" maxW="800px" py={4} align="start">
                    <VStack flex={1}>
                        <LobbyPlayers players={lobby.players} maxPlayers={lobby.game.maxPlayers}/>
                        <LobbySessions sessions={lobby.sessions} now={now}/>
                    </VStack>
                    <VStack flex={1}>
                        <LobbyDetails lobby={lobby} refetch={refetch} now={now}/>
                        <Button onClick={handleStartSession} loading={isPendingStartSession}
                                w="100%" bg="bg.lobbyButton" fontSize="lg" fontWeight="700" py={6} rounded="2xl">
                            START SESSION
                        </Button>
                        <Button onClick={handleLeave} loading={isPendingLeave}
                                w="100%" bg="bg.lobbyButton" fontSize="lg" fontWeight="700" py={6} rounded="2xl">
                            LEAVE
                        </Button>
                    </VStack>
                </HStack>
            </Center>
        </ProtectedRoute>
    )
}