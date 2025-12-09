import {Button, Text, VStack} from "@chakra-ui/react";
import {useContext, useEffect, useState} from "react";
import {useLocation} from "react-router-dom";
import {toaster} from "@/components/ui";
import {Error} from "@/components/Util";
import {AuthContext} from "@/context";
import type {Lobby} from "@/model";
import {startSession} from "@/services";

export function Lobby() {
    const {user} = useContext(AuthContext)
    const {state: lobby} = useLocation() as { state: Lobby | null }
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        console.log(lobby)
    }, [lobby]);

    const handleStartSession = async () => {
        if (!lobby) return
        setLoading(true)
        try {
            const session = await startSession(lobby.id)
            console.log(session)
        } catch (e) {
            toaster.create({
                type: "error",
                title: "Failed to start a session"
            })
            console.error((e as Error).message)
        } finally {
            setLoading(false)
        }
    }

    if (!lobby) return <Error text="Error loading lobby data"/>
    if (!user) return <Error text="Error loading user data"/>

    return (
        <VStack>
            <Text>you: {user.username}</Text>
            <Text>Players:</Text>
            {lobby.players.map(p => (
                <Text key={p.id}>{p.id} - {p.isHost ? "host" : "speler"}</Text>
            ))}
            <Button onClick={handleStartSession} loading={loading}>Start session</Button>
        </VStack>
    )
}