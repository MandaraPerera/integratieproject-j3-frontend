import {AspectRatio, Box, Button, ButtonGroup, Image, SimpleGrid, VStack} from "@chakra-ui/react";
import {useContext, useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {GamesSkeleton, NoGamesState} from "@/components/game";
import {Error} from "@/components/util";
import {AuthContext} from "@/context";
import {useFavouriteGames, useGames, usePurchasedGames} from "@/hooks";

export function Home() {
    const navigate = useNavigate();
    const {user, isInitialised} = useContext(AuthContext);
    const {data: games, isLoading, isError} = useGames();
    const {data: favIds, isLoading: isLoadingF, isError: isErrorF} = useFavouriteGames(isInitialised && user != null);
    const {data: purIds, isLoading: isLoadingP, isError: isErrorP} = usePurchasedGames(isInitialised && user != null);
    const [filter, setFilter] = useState<"all" | "favourites" | "purchased">("all");

    const filtered = useMemo(() => {
        if (!games) return []

        const favSet = new Set(favIds ?? [])
        const purSet = new Set(purIds ?? [])

        switch (filter) {
            case "favourites":
                return games.filter(g => favSet.has(g.id))
            case "purchased":
                return games.filter(g => purSet.has(g.id))
            case "all":
            default:
                return games
        }
    }, [favIds, filter, games, purIds]);

    const navigateToLobby = (gameId: string) => navigate('/game/' + gameId);

    if (isLoading || isLoadingF || isLoadingP) return <GamesSkeleton/>;
    if (isError || isErrorF || isErrorP || !games) return <Error text="Failed to load games"/>

    return (
        <VStack>
            <ButtonGroup w="90%" maxW="800px" mt={4} display={user == null ? "none" : "inline-flex"}>
                <Button onClick={() => setFilter("all")} colorPalette="purple" rounded="xl"
                        variant={filter === "all" ? "surface" : "ghost"}>
                    All
                </Button>
                <Button onClick={() => setFilter("favourites")} colorPalette="purple" rounded="xl"
                        variant={filter === "favourites" ? "surface" : "ghost"}>
                    Favourites
                </Button>
                <Button onClick={() => setFilter("purchased")} colorPalette="purple" rounded="xl"
                        variant={filter === "purchased" ? "surface" : "ghost"}>
                    Purchased
                </Button>
            </ButtonGroup>
            {filtered.length === 0 ? (
                <NoGamesState filter={filter}/>
            ) : (
                <SimpleGrid columns={{base: 2, md: 3}} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
                    {filtered.map(game => (
                        <AspectRatio key={game.id} ratio={1} cursor="pointer"
                                     onClick={() => navigateToLobby(game.id)}>
                            <Box borderWidth={{base: "5px", sm: "8px"}} borderColor="border.gameCard"
                                 rounded={{base: "2xl", sm: "4xl"}}>
                                <Image src={"/games/" + game.imageUrl} aspectRatio={1}/>
                            </Box>
                        </AspectRatio>
                    ))}
                </SimpleGrid>
            )}
        </VStack>
    )
}