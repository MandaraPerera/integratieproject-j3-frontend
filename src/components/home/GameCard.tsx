import {AspectRatio, Box, Heading, Text, VStack} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import type {GamePreview} from "@/model";

interface GameCardProps {
    game: GamePreview
}

export function GameCard({game}: GameCardProps) {
    const navigate = useNavigate()

    const navigateToLobby = () => {
        navigate('/game-info/' + game.id)
    }

    return (
        <AspectRatio ratio={1} cursor="pointer" onClick={navigateToLobby}>
            <Box borderBottomWidth={{base: "5px", sm: "8px"}} color="gameCardText" borderColor="gameCardBorder"
                 bg="gameCardBg" borderRadius="xl">
                <VStack textAlign="center" px={2}>
                    <Heading fontSize={{base: "md", sm: "lg", md: "2xl"}} fontWeight="800">{game.name}</Heading>
                    <Text fontSize={{base: "sm", sm: "md", md: "lg"}}>{game.description}</Text>
                </VStack>
            </Box>
        </AspectRatio>
    )
}