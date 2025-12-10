import {Button, Text, VStack} from "@chakra-ui/react";
import {useCallback, useContext, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {toaster} from "@/components/ui";
import {Error, Loading, ProtectedRoute} from "@/components/util";
import {AuthContext} from "@/context";
import {useLobbies} from "@/hooks";


export function Lobby() {
    const navigate = useNavigate()
    const {user} = useContext(AuthContext)
    const {lobbyId} = useParams<{ lobbyId: string }>()

    const {
        getLobby: {data: lobby, isLoading, isError, refetch},
        leaveLobby: {mutate: leaveLobby, isPending: isPendingLeave},
        startSession: {mutate: startSession, isPending: isPendingStartSession},
        openMatchmaking: {mutate: openMatchmaking, isPending: isPendingOpenMM},
        closeMatchmaking: {mutate: closeMatchmaking, isPending: isPendingCloseMM}
    } = useLobbies(lobbyId)

    useEffect(() => {
        if (!lobby) return
        if (!user) return

        if (lobby.status === "SESSION_IN_PROGRESS") {
            const session = lobby.sessions[lobby.sessions.length - 1]
            const gameUrl = `${session.gameUrl}/${user.id}`
            navigate('/game-play', {state: gameUrl})
        }
    }, [lobby, navigate, user]);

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

    const handleToggleMatchmaking = () => {
        if (!lobby) return

        if (lobby.isMatchmakingOpen) {
            closeMatchmaking(lobby.id, {
                onSuccess: () => refetch(),
                onError: () => {
                    toaster.create({
                        type: "error",
                        title: "Failed to open matchmaking"
                    })
                }
            })
        } else {
            openMatchmaking(lobby.id, {
                onSuccess: () => refetch(),
                onError: () => {
                    toaster.create({
                        type: "error",
                        title: "Failed to close matchmaking"
                    })
                }
            })
        }
    }

    if (!lobbyId) return <Error text="Error loading lobby data"/>
    if (!user) return <Error text="Error loading user data"/>

    if (isLoading) return <Loading text="Loading lobby"/>
    if (isError || !lobby) return <Error text="Failed to load lobby"/>

    return (
        <ProtectedRoute allowedIds={lobby.players.map(p => p.playerId)}>
            <VStack>
                <Text>you: {user.username}</Text>
                <Text>Players:</Text>
                {lobby.players.map(p => (
                    <Text key={p.id}>{p.username} - {p.isHost ? "host" : "speler"}</Text>
                ))}
                <Button onClick={handleToggleMatchmaking} loading={isPendingOpenMM || isPendingCloseMM}>
                    {lobby.isMatchmakingOpen ? "Close" : "Open"} Matchmaking
                </Button>
                <Button onClick={handleStartSession} loading={isPendingStartSession}>Start session</Button>
                <Button onClick={handleLeave} loading={isPendingLeave}>Leave</Button>
            </VStack>
        </ProtectedRoute>
    )
}