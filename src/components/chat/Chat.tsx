import {Box, IconButton, Portal} from "@chakra-ui/react";
import {useState} from "react";
import {MdChat} from "react-icons/md";
import {useLocation, useParams} from "react-router-dom";
import {ChatBox} from "@/components/chat";
import {config} from "@/config";
import {useGame} from "@/hooks";

export function Chat() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const {gameId} = useParams<{ gameId?: string }>();
    const {data: game} = useGame(gameId);

    const baseUrl = config.baseUrl ?? "http://localhost:5173"
    const pageUrl = new URL(location.pathname + location.search, baseUrl.replace(/\/+$/, "")).toString()
    const gameName = game?.name || null

    return (
        <>
            {!isOpen && (
                <Box position="fixed" zIndex={1000}
                     bottom={{base: "24px", md: "32px"}} right={{base: "24px", md: "32px"}}>
                    <IconButton
                        aria-label="Open chat"
                        onClick={() => setIsOpen(true)}
                        size="2xl"
                        borderRadius="full"
                        colorPalette="blue"
                        boxShadow="xl"
                        w={{base: "64px", md: "72px"}}
                        h={{base: "64px", md: "72px"}}
                    >
                        <MdChat size={36}/>
                    </IconButton>
                </Box>
            )}
            {isOpen && (
                <Portal>
                    <ChatBox
                        isOpen={isOpen}
                        onClose={() => setIsOpen(false)}
                        gameName={gameName}
                        pageUrl={pageUrl}
                    />
                </Portal>
            )}
        </>
    );
}

