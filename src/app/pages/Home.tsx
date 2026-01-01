import {AspectRatio, Box, Button, ButtonGroup, Image, SimpleGrid, VStack} from "@chakra-ui/react";
import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {NoGamesState} from "@/components/game";
import {Error, Loading} from "@/components/util";
import {AuthContext} from "@/context";
import {useFavouriteGames, useGames} from "@/hooks";

export function Home() {
    const {user} = useContext(AuthContext);
    const navigate = useNavigate();
    const {data: games, isLoading, isError} = useGames();
    const {data: favIds, isLoading: isFavLoading, isError: isFavError} = useFavouriteGames(user != null);
    const [filter, setFilter] = useState<"all" | "favourites">("all");

    // Demo games (frontend only).
    const demoGames: Array<{ id: string; imageUrl: string; title?: string }> = [
        {id: "demo-connect-four", imageUrl: "connect-four.webp", title: "Connect Four"},
        {id: "demo-mastermind", imageUrl: "mastermind.jpeg", title: "Mastermind"},
        {id: "demo-stratego", imageUrl: "stratego.jpg", title: "Stratego"},
        {id: "demo-catan", imageUrl: "catan.webp", title: "Catan"},
        {id: "demo-ticket-to-ride", imageUrl: "ticket-to-ride.avif", title: "Ticket to Ride"}
    ];

    const navigateToLobby = (gameId: string) => navigate('/game/' + gameId);

    const loading = isLoading || (filter === "favourites" && isFavLoading);
    const error = isError || (filter === "favourites" && isFavError);

    if (loading) return <Loading text="Games are being loaded"/>;
    if (error || !games) return <Error text="Failed to load games"/>;

    let displayed = [...games, ...demoGames];
    if (filter === "favourites" && favIds) {
        const favSet = new Set(favIds);
        displayed = games.filter((g) => favSet.has(g.id));
    }

    if (games.length === 0) return <NoGamesState/>

    return (
        <VStack>
            <ButtonGroup w="90%" maxW="800px" mt={4} display={user == null ? "none" : "inline-flex"}>
                <Button onClick={() => setFilter("all")} colorPalette="orange" rounded="xl"
                        variant={filter === "all" ? "outline" : "subtle"}>
                    All
                </Button>
                <Button onClick={() => setFilter("favourites")} colorPalette="orange" rounded="xl"
                        variant={filter === "favourites" ? "outline" : "subtle"}>
                    Favourites
                </Button>
            </ButtonGroup>
            <SimpleGrid columns={4} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
                {displayed.map(game => {
                    const isDemo = game.id.startsWith("demo-");

                    return (
                        <AspectRatio key={game.id} ratio={1} onClick={() => {
                            if (!isDemo) navigateToLobby(game.id);
                        }}>
                            <Box borderWidth={{base: "5px", sm: "8px"}}
                                 borderColor={isDemo ? "lightgrey" : "border.gameCard"}
                                 rounded={{base: "2xl", sm: "4xl"}}
                                 cursor={isDemo ? "default" : "pointer"}
                                 opacity={isDemo ? 0.6 : 1}
                                 pointerEvents={isDemo ? "none" : "auto"}
                            >
                                <Image src={"/games/" + game.imageUrl} aspectRatio={1}/>
                            </Box>
                        </AspectRatio>
                    )
                })}
            </SimpleGrid>
        </VStack>
    )
}