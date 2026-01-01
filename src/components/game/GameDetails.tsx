import {Box, Button, HStack, Image, Text, VStack} from "@chakra-ui/react";
import type {ReactNode} from "react";
import {FavouriteButton, PurchaseButton} from "@/components/game";
import type {Game} from "@/model";

interface GameDetailsProps {
    game: Game
    createLobby: () => void
    isPending: boolean
}

export function GameDetails({game, createLobby, isPending}: GameDetailsProps) {
    return (
        <VStack gap={6}>
            <Box borderWidth={{base: "3px", sm: "5px"}} borderColor="border.gameCard"
                 rounded={{base: "xl", sm: "2xl"}} overflow="hidden">
                <Image src={"/games/" + game.imageUrl}/>
            </Box>
            <Text fontWeight="500" fontSize="lg">{game.description}</Text>
            <HStack w="100%" justify="space-between" mt={4}>
                <FavouriteButton gameId={game.id}/>
                <PurchaseButton game={game}/>
            </HStack>
            <HStack w="100%" mt={8}>
                <TextCard>PLAYERS</TextCard>
                {game.maxPlayers === game.minPlayers ? (
                    <TextCard>{game.maxPlayers}</TextCard>
                ) : (
                    <TextCard>{game.minPlayers} - {game.maxPlayers}</TextCard>
                )}
            </HStack>
            <Button bg="bg.lobbyButton" fontSize="2xl" fontWeight="700" w="100%" rounded="2xl" py={8}
                    onClick={createLobby} loading={isPending}>
                CREATE LOBBY
            </Button>
        </VStack>
    )
}

function TextCard({children}: { children: ReactNode }) {
    return (
        <Text p={4} bg="bg.textCard" flex={1} rounded="2xl" textAlign="center" fontSize="xl" fontWeight="700"
              color="text.textCard">
            {children}
        </Text>
    )
}