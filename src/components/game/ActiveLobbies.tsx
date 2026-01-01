import {VStack} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {LobbyCard, NoLobbiesState} from "@/components/lobby";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {useLobbyMutations, useOpenLobbies} from "@/hooks";

interface ActiveLobbiesProps {
    gameId: string
}

export function ActiveLobbies({gameId}: ActiveLobbiesProps) {
    const navigate = useNavigate()
    const {joinLobby: {mutate: joinLobby, isPending: joinLoading}} = useLobbyMutations()
    const {data: lobbies, isLoading: fetchLoading, isError: fetchError} = useOpenLobbies(gameId)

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

    if (lobbies.length === 0) return <NoLobbiesState/>

    return (
        <VStack w="100%">
            {lobbies.map(lobby => (
                <LobbyCard key={lobby.id} lobby={lobby} handleJoin={handleJoin} loading={joinLoading}/>
            ))}
        </VStack>
    )
}