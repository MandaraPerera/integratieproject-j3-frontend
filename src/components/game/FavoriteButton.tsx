import { IconButton } from "@chakra-ui/react";
import {useContext} from "react";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {AuthContext} from "@/context";
import { toggleMyFavourite, getMyFavourite } from "@/services/library";

type Props = {
    gameUuid: string;
    onChange?: (nowFavourite: boolean) => void;
    onError?: (err: Error) => void;
};

export function FavoriteButton({gameUuid, onChange, onError,}: Props) {
    const [isFavourite, setIsFavourite] = useState<boolean>();

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const now = await getMyFavourite(gameUuid);
                if (!mounted) return;
                setIsFavourite(now);
                onChange?.(now);
            } catch (err: unknown) {
                const e = err instanceof Error ? err : new Error("Failed to fetch favourite");
                onError?.(e);
            }
        })();
        return () => {
            mounted = false;
        };
    }, [gameUuid, isFavourite, onChange, onError]);

    const handleToggle = async () => {
        try {
            const now =  await toggleMyFavourite(gameUuid);
            setIsFavourite(now);
            onChange?.(now);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Failed to toggle favourite";
            onError?.(err instanceof Error ? err : new Error(message));
        }
    };

    const label = isFavourite ? "Remove from favourites" : "Add to favourites";

    return (
        <IconButton onClick={handleToggle} aria-label="Favorite toggle" variant="surface" colorPalette={isFavourite ? "yellow" : "grey"}>
            {isFavourite ? <FaHeart /> : <FaRegHeart />} {label}
        </IconButton>
    );
}
