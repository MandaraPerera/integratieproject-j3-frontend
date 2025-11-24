import {AspectRatio, Box, Heading, Text, VStack} from "@chakra-ui/react";
import type {Game} from "@/model";

interface GameCardProps {
    game: Game
}

export function GameCard({game}: GameCardProps) {
    return (
        <AspectRatio ratio={1}>
            <Box border="1px solid" borderColor="gameCardBorder" bg="gameCardBg" borderRadius="lg">
                <VStack>
                    <Heading fontSize={{base: "md", sm: "lg"}}>{game.name}</Heading>
                    <Text fontSize={{base: "sm", sm: "md"}}>{game.description}</Text>
                </VStack>
            </Box>
        </AspectRatio>
    )
}