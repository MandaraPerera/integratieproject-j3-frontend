import {Button, Skeleton} from "@chakra-ui/react";
import {useContext} from "react";
import {TbExclamationCircle, TbHeartMinus, TbHeartPlus} from "react-icons/tb";
import {toaster} from "@/components/ui";
import {AuthContext} from "@/context";
import {useFavourite, useLibraryMutations} from "@/hooks";

interface FavouriteButtonProps {
    gameId: string
}

export function FavouriteButton({gameId}: FavouriteButtonProps) {
    const {user, isInitialised} = useContext(AuthContext)
    const {data: isFavourite, isLoading, isError} = useFavourite(isInitialised, gameId)
    const {
        addAsFavourite: {mutate: addAsFavourite, isPending: addPending},
        removeFromFavourite: {mutate: removeFromFavourites, isPending: removePending},
    } = useLibraryMutations()

    const handleToggle = () => {
        if (!gameId || !user || !isInitialised || isFavourite === undefined) return;
        if (isFavourite) {
            removeFromFavourites(gameId, {
                onSuccess: () => toaster.create({type: "success", title: "Removed from favourites"})
            })
        } else {
            addAsFavourite(gameId, {
                onSuccess: () => toaster.create({type: "success", title: "Added to favourites"})
            })
        }
    }

    if (isLoading || !isInitialised) return <Skeleton flex={1} h="40px"/>

    if (isFavourite === undefined || isError || !user) return (
        <Button flex={1} variant="surface" colorPalette="red" disabled={true}><TbExclamationCircle/> Favourite
            Error</Button>
    )

    return (
        <Button onClick={handleToggle} aria-label="Favorite toggle" variant="surface" flex={1}
                colorPalette={isFavourite ? "purple" : "green"} px={2} loading={addPending || removePending}>
            {isFavourite ? <TbHeartMinus/> : <TbHeartPlus/>} {isFavourite ? "Remove Favourite" : "Add Favourite"}
        </Button>
    )
}
