import {IconButton, Skeleton} from "@chakra-ui/react";
import {useContext} from "react";
import {FaHeart, FaRegHeart} from "react-icons/fa";
import {Error} from "@/components/util";
import {AuthContext} from "@/context";
import {useFavourite, useFavouriteMutations} from "@/hooks";

type FavouriteButtonProps = {
    gameId: string;
}

export function FavouriteButton({gameId}: FavouriteButtonProps) {
    const {isInitialised} = useContext(AuthContext)
    const {data: isFavourite, isLoading, isError, refetch} = useFavourite(isInitialised, gameId)
    const {toggleFavourite: {mutate: toggleFavourite, isPending}} = useFavouriteMutations()

    const label = isFavourite ? "Remove from favourites" : "Add to favourites";

    const handleToggle = () => {
        console.log("gameId: ", gameId, "favourite: ", isFavourite, "isInitialised: ", isInitialised, "")
        if (!gameId || !isInitialised || isFavourite === undefined) return;
        toggleFavourite(gameId)
        refetch().then()
    }

    if (isLoading || !isInitialised) {
        return (
            <Skeleton w="160px" h="40px"/>
        )
    }

    if (isFavourite === undefined || isError) return <Error text="Failed to fetch favourite status"/>

    return (
        <IconButton onClick={handleToggle} aria-label="Favorite toggle" variant="surface"
                    colorPalette={isFavourite ? "yellow" : "grey"} px={2} loading={isPending}>
            {isFavourite ? <FaHeart/> : <FaRegHeart/>} {label}
        </IconButton>
    )
}
