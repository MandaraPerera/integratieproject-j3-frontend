import {AspectRatio, Heading, VStack} from "@chakra-ui/react";
import {useContext, useEffect, useRef} from "react";
import {AuthContext} from "@/context";

const gameUrl = import.meta.env.TICTACTOE_URL ?? "http://localhost:8082"

export function Game() {
    const {user, login} = useContext(AuthContext)
    const iframeRef = useRef<HTMLIFrameElement | null>(null)

    useEffect(() => {
        const iframe = iframeRef.current
        if (!iframe || !user) return

        const sendUsername = () => {
            iframe.contentWindow?.postMessage({
                type: "INIT_USER",
                username: user.username,
            }, gameUrl)
        }

        iframe.addEventListener("load", sendUsername)

        return () => iframe.removeEventListener("load", sendUsername)
    }, [user]);

    if (!user) {
        login()
    }

    return (
        <VStack w="100%" p={8} gap={8}>
            <Heading fontSize="4xl">GAME</Heading>
            <AspectRatio ratio={1} w="900px">
                <iframe ref={iframeRef} src={gameUrl} width="100%" height="100%"/>
            </AspectRatio>
        </VStack>
    )
}