import {AspectRatio, Box, Center, Image, SimpleGrid} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {NoGamesState} from "@/components/game";
import {Error, Loading} from "@/components/util";
import {useGames} from "@/hooks";

export function Home() {
    const navigate = useNavigate()
    const {getGames: {data: games, isLoading, isError}} = useGames()

    const navigateToLobby = (gameId: string) => {
        navigate('/game-info/' + gameId)
    }

    if (isLoading) return <Loading text="Games are being loaded"/>

    if (isError || !games) return <Error text="Failed to load games"/>

    if (games.length === 0) return <NoGamesState/>

    return (
        <Center>
            <SimpleGrid columns={2} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
                {games.map(game => (
                    <AspectRatio key={game.id} ratio={1} cursor="pointer" onClick={() => navigateToLobby(game.id)}>
                        <Box borderWidth={{base: "5px", sm: "8px"}} borderColor="gameCardBorder"
                             rounded={{base: "2xl", sm: "4xl"}}>
                            <Image src={"/games/" + game.imageUrl}/>
                        </Box>
                    </AspectRatio>
                ))}
            </SimpleGrid>
        </Center>
    )
}