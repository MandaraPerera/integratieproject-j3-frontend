import {Heading, Image, Text, VStack} from "@chakra-ui/react";
import type {Game} from "@/model";

interface GameDetailsProps {
    game: Game
}

export function GameDetails({game}: GameDetailsProps) {
    return (
        <VStack>
            <Heading>{game.name}</Heading>
            <Text>{game.description}</Text>
            {game.maxPlayers === game.minPlayers ? (
                <Text>Players: {game.maxPlayers}</Text>
            ) : (
                <Text>Players: {game.minPlayers} - {game.maxPlayers}</Text>
            )}
            <Image src={game.imageUrl} w="200px"/>
        </VStack>
    )
}