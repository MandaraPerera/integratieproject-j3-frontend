import {Center, SimpleGrid} from "@chakra-ui/react";
import {GameCard, NoGamesState} from "@/components/home";
import {Error, Loading} from "@/components/util";
import {useGames} from "@/hooks";

export function Home() {
    const {getGames: {data: games, isLoading, isError}} = useGames()

    if (isLoading) return <Loading text="Games are being loaded"/>

    if (isError || !games) return <Error text="Failed to load games"/>

    if (games.length === 0) return <NoGamesState/>

    return (
        <Center>
            <SimpleGrid columns={2} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
                {games.map(game => <GameCard game={game} key={game.id}/>)}
            </SimpleGrid>
        </Center>
    )
}