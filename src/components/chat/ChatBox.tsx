import {Box, Field, Heading, HStack, IconButton, Input, Text, VStack,} from "@chakra-ui/react";
import {useContext, useEffect, useRef} from "react";
import {useForm} from "react-hook-form";
import {MdClose, MdSend} from "react-icons/md";
import {TbTrash} from "react-icons/tb";
import {useLocalStorage} from "usehooks-ts";
import {AuthContext} from "@/context";
import {useChat} from "@/hooks/useChat.ts";
import type {ChatMessage} from "@/model";

interface ChatBoxProps {
    isOpen: boolean;
    onClose: () => void;
    gameName: string | null;
    pageUrl: string;
}

interface FormValues {
    question: string
}

const TEAM_ID = "6";

export function ChatBox({onClose, gameName, pageUrl}: ChatBoxProps) {
    const {user} = useContext(AuthContext)
    const {mutate: sendMessage, isPending} = useChat()
    const [messages, setMessages] = useLocalStorage<ChatMessage[]>('platformChatMessages', [])
    const scrollRef = useRef<HTMLDivElement>(null);

    const {register, handleSubmit, formState: {errors}, reset} = useForm<FormValues>()

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const onSubmit = handleSubmit(async (values: FormValues) => {
        if (!values.question?.trim() || isPending) return;

        const userMessage: ChatMessage = {
            role: "user",
            content: values.question.trim(),
        };

        sendMessage({
            question: userMessage.content ?? "",
            playerId: user ? user.id : "",
            context: {
                teamId: TEAM_ID,
                gameName,
                pageUrl
            },
            history: messages
        }, {
            onSuccess: (data) => {
                const assistantMessage: ChatMessage = {
                    role: "assistant",
                    content: data.answer ?? "",
                }
                setMessages([...messages, userMessage, assistantMessage])
                reset()
            }
        })
    });

    return (
        <Box position="fixed"
             bottom={{base: "24px", md: "32px"}}
             right={{base: "24px", md: "32px"}}
             w={{base: "calc(100vw - 48px)", sm: "400px", md: "450px"}}
             maxW={{base: "calc(100vw - 48px)", sm: "400px", md: "450px"}}
             h={{base: "calc(100vh - 48px)", sm: "600px"}}
             maxH={{base: "calc(100vh - 48px)", sm: "600px"}}
             bg="bg.header" borderRadius="xl" boxShadow="2xl" display="flex" flexDirection="column"
             borderWidth="2px" borderColor="border.emphasized" zIndex={1001} backdropFilter="blur(10px)"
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
            <Box flex={1} p={4} overflowY="auto" ref={scrollRef}>
                <VStack align="stretch" gap={4}>
                    {messages.length === 0 ? (
                        <Text color="text.secondary" textAlign="center" py={8}>
                            Start a conversation with AI. Ask questions about games, rules, or anything else!
                        </Text>
                    ) : (
                        messages.map((message, index) => (
                            <Box key={index} alignSelf={message.role === "user" ? "flex-end" : "flex-start"} maxW="80%">
                                <Box bg={message.role === "user" ? "blue.500" : "bg.subtle"}
                                     color={message.role === "user" ? "white" : "text.body"}
                                     p={3} borderRadius="lg" boxShadow="sm">
                                    <Text fontSize="sm" whiteSpace="pre-wrap">
                                        {message.content}
                                    </Text>
                                </Box>
                            </Box>
                        ))
                    )}
                    {isPending && (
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
                    <form onSubmit={onSubmit} style={{width: "100%"}}>
                        <HStack gap={2} w="100%" h="100%">
                            <IconButton onClick={() => setMessages([])}
                                        loading={isPending} colorPalette="red">
                                <TbTrash/>
                            </IconButton>
                            <Field.Root>
                                <Field.Label hidden>Question</Field.Label>
                                <Input disabled={isPending} placeholder="Type your message..."
                                       {...register("question", {
                                           required: "Enter a question"
                                       })}
                                />
                                <Field.ErrorText>{errors.question?.message}</Field.ErrorText>
                            </Field.Root>
                            <IconButton aria-label="Send message" type="submit"
                                        loading={isPending} colorPalette="blue">
                                <MdSend/>
                            </IconButton>
                        </HStack>
                    </form>
                </VStack>
            </Box>
        </Box>
    );
}

