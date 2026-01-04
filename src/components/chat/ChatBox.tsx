import {
    Box,
    Heading,
    IconButton,
    Input,
    Text,
    VStack,
} from "@chakra-ui/react";
import {useState, useRef, useEffect} from "react";
import {MdClose, MdSend} from "react-icons/md";
import {toaster} from "@/components/ui";
import type {AppError} from "@/model";
import type {ChatMessage} from "@/model/chat";
import {sendChatMessage} from "@/services/chat";

interface ChatBoxProps {
    isOpen: boolean;
    onClose: () => void;
    gameName: string | null;
    pageUrl: string;
}

const TEAM_ID = "6";

export function ChatBox({onClose, gameName, pageUrl}: ChatBoxProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = {
            role: "user",
            content: input.trim(),
        };

        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            const response = await sendChatMessage({
                question: userMessage.content,
                context: {
                    teamId: TEAM_ID,
                    gameName: gameName,
                    pageUrl: pageUrl,
                },
                history: messages,
            });

            const assistantMessage: ChatMessage = {
                role: "assistant",
                content: response.answer,
            };

            setMessages([...newMessages, assistantMessage]);
        } catch (error: unknown) {
            let errorMessage = "Unknown error";
            
            if (error && typeof error === "object" && "kind" in error) {
                const appError = error as AppError;
                if (appError.kind === "api") {
                    errorMessage = appError.message || `Server error: ${appError.code || "Unknown"}`;
                } else if (appError.kind === "network") {
                    errorMessage = appError.message;
                }
            } else if (error instanceof Error) {
                errorMessage = error.message;
            }
            
            toaster.create({
                type: "error",
                title: "Failed to send message",
                description: errorMessage,
            });
            // Remove the user message if it failed
            setMessages(messages);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Box
            position="fixed"
            bottom={{base: "24px", md: "32px"}}
            right={{base: "24px", md: "32px"}}
            w={{base: "calc(100vw - 48px)", sm: "400px", md: "450px"}}
            maxW={{base: "calc(100vw - 48px)", sm: "400px", md: "450px"}}
            h={{base: "calc(100vh - 48px)", sm: "600px"}}
            maxH={{base: "calc(100vh - 48px)", sm: "600px"}}
            bg="bg.header"
            borderRadius="xl"
            boxShadow="2xl"
            display="flex"
            flexDirection="column"
            borderWidth="2px"
            borderColor="border.emphasized"
            zIndex={1001}
            backdropFilter="blur(10px)"
        >
                {/* Header */}
                <Box p={4} borderBottomWidth="1px" borderColor="border.emphasized">
                    <VStack align="stretch" gap={2}>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Heading size="md">AI Chat</Heading>
                            <IconButton
                                aria-label="Close chat"
                                onClick={onClose}
                                variant="ghost"
                                size="sm"
                            >
                                <MdClose/>
                            </IconButton>
                        </Box>
                        {gameName && (
                            <Text fontSize="sm" color="text.secondary">
                                Game: {gameName}
                            </Text>
                        )}
                    </VStack>
                </Box>

                {/* Messages */}
                <Box
                    flex={1}
                    p={4}
                    overflowY="auto"
                    ref={scrollRef}
                >
                    <VStack align="stretch" gap={4}>
                        {messages.length === 0 ? (
                            <Text color="text.secondary" textAlign="center" py={8}>
                                Start a conversation with AI. Ask questions about games, rules, or anything else!
                            </Text>
                        ) : (
                            messages.map((message, index) => (
                                <Box
                                    key={index}
                                    alignSelf={message.role === "user" ? "flex-end" : "flex-start"}
                                    maxW="80%"
                                >
                                    <Box
                                        bg={message.role === "user" ? "blue.500" : "bg.subtle"}
                                        color={message.role === "user" ? "white" : "text.body"}
                                        p={3}
                                        borderRadius="lg"
                                        boxShadow="sm"
                                    >
                                        <Text fontSize="sm" whiteSpace="pre-wrap">
                                            {message.content}
                                        </Text>
                                    </Box>
                                </Box>
                            ))
                        )}
                        {isLoading && (
                            <Box alignSelf="flex-start" maxW="80%">
                                <Box bg="bg.subtle" p={3} borderRadius="lg">
                                    <Text fontSize="sm" color="text.secondary">
                                        Thinking...
                                    </Text>
                                </Box>
                            </Box>
                        )}
                    </VStack>
                </Box>

                {/* Input */}
                <Box p={4} borderTopWidth="1px" borderColor="border.emphasized">
                    <VStack gap={2}>
                        <Box display="flex" gap={2} w="100%">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                disabled={isLoading}
                                flex={1}
                            />
                            <IconButton
                                aria-label="Send message"
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                colorPalette="blue"
                            >
                                <MdSend/>
                            </IconButton>
                        </Box>
                    </VStack>
                </Box>
            </Box>
    );
}

