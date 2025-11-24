import {SimpleGrid} from "@chakra-ui/react";
import {useState} from "react";
import {GameCard} from "@/components/Home";
import type {Game} from "@/model";

const gamesPlaceholder: Game[] = [
    {id: "1", name: "Tic Tac Toe", description: "Description", image: "https://via.placeholder.com/150"},
    {id: "2", name: "Checkers", description: "Description", image: "https://via.placeholder.com/150"},
    {id: "3", name: "Four In A Row", description: "Description", image: "https://via.placeholder.com/150"}
]

export function GameList() {
    const [games] = useState(gamesPlaceholder)

    return (
        <SimpleGrid columns={2} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
            {games.map(game => <GameCard key={game.id} game={game}/>)}
        </SimpleGrid>
    )
}