import {Box, IconButton, Portal} from "@chakra-ui/react";
import {useState} from "react";
import {MdChat} from "react-icons/md";
import {useLocation, useParams} from "react-router-dom";
import {useGame} from "@/hooks";
import {ChatBox} from "./ChatBox";

export function Chat() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const {gameId} = useParams<{ gameId?: string }>();
    const {data: game} = useGame(gameId);

    const gameName = game?.name || null;
    const pageUrl = location.pathname;

    return (
        <>
            {!isOpen && (
                <Box
                    position="fixed"
                    bottom={{base: "24px", md: "32px"}}
                    right={{base: "24px", md: "32px"}}
                    zIndex={1000}
                >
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

