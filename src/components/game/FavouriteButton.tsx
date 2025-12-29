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
    const { user, isInitialised } = useContext(AuthContext);
    const { data: isFavourite, isLoading, isError } = useFavourite(isInitialised, gameId);
    const {
        addAsFavourite,
        removeFromFavourite,
        addAsFavouriteAsync,
        removeFromFavouriteAsync
    } = useFavouriteMutations();

    if (!user && isInitialised) {
        return null;
    }

    const fav = !!isFavourite;
    const pending = addAsFavourite.isPending || removeFromFavourite.isPending;
    const label = fav ? "Remove from favourites" : "Add to favourites";

    const handleToggle = async () => {
        if (!gameId || !user || !isInitialised || isFavourite === undefined) return;
        try {
            if (fav) {
                await removeFromFavouriteAsync(gameId);
            } else {
                await addAsFavouriteAsync(gameId);
            }
        } catch (err) {
            console.error("Favourite toggle failed", err);
        }
    }

    if (isLoading || !isInitialised) {
        return (
            <Skeleton w="160px" h="40px"/>
        )
    }

    if (isFavourite === undefined || isError || !user) return <Error text="Failed to fetch favourite status"/>

    return (
        <IconButton onClick={handleToggle} aria-label="Favorite toggle" variant="surface"
                    colorPalette={isFavourite ? "yellow" : "grey"} px={2} loading={pending}>
            {isFavourite ? <FaHeart/> : <FaRegHeart/>} {label}
        </IconButton>
    )
}
