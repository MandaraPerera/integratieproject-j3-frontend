import {Button, Center, Dialog, Portal} from "@chakra-ui/react";
import {useQueryClient} from "@tanstack/react-query";
import {useContext} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {Error, Loading, ProtectedRoute} from "@/components/util";
import {lobbyKeys} from "@/config";
import {AuthContext} from "@/context";
import {useGameSession} from "@/hooks";

export function GameSession() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const {sessionId} = useParams<{ sessionId: string }>()
    const {data: gameSession, isLoading, isError} = useGameSession(sessionId)
    const {user} = useContext(AuthContext)
    const open = !!gameSession?.ended

    const navigateLobby = () => {
        if (!gameSession) return
        queryClient.removeQueries({queryKey: lobbyKeys.detail(gameSession.lobbyId)})
        navigate(`/lobby/${gameSession.lobbyId}`, {replace: true})
    }

    if (isLoading) return <Loading text="Loading game session"/>

    if (!sessionId) return <Error text="Failed to load game session"/>
    if (!user) return <Error text="Failed to load user data"/>

    if (isError || !gameSession) return <Error text="Failed to load game session"/>

    return (
        <ProtectedRoute allowedIds={gameSession.players}>
            <iframe
                width="100%" height="100%"
                src={gameSession.gameUrl}
            />
            <Dialog.Root open={open} closeOnInteractOutside={false} closeOnEscape={false}>
                <Portal>
                    <Dialog.Backdrop/>
                    <Dialog.Positioner>
                        <Dialog.Content w="420px" maxW="90%">
                            <Dialog.Header>
                                <Dialog.Title w="100%" textAlign="center">Game Ended</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body textAlign="center">
                                {gameSession.winner === user.id ? "Congratulations! You won!" : "Better luck next time!"}
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Center w="100%">
                                    <Button onClick={navigateLobby}>
                                        Back to lobby
                                    </Button>
                                </Center>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </ProtectedRoute>
    )
}