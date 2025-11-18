import {useEffect, useState} from "react";
import type {Game} from "@/model";
import {SimpleGrid} from "@chakra-ui/react";
import {GameCard} from "@/components/Home/GameCard.tsx";

const gamesPlaceholder: Game[] = [
    {id: "1", name: "Tic Tac Toe", description: "Description", image: "https://via.placeholder.com/150"},
    {id: "2", name: "Checkers", description: "Description", image: "https://via.placeholder.com/150"},
    {id: "3", name: "Four In A Row", description: "Description", image: "https://via.placeholder.com/150"}
]

export function GameList() {
    const [games, setGames] = useState<Game[]>([])

    useEffect(() => {
        // will be replaced by api call
        setGames(gamesPlaceholder)
    }, []);

    return (
        <SimpleGrid columns={2} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
            {games.map(game => <GameCard key={game.id} game={game}/>)}
        </SimpleGrid>
    )
}