import {Button, Skeleton} from "@chakra-ui/react";
import {useContext, useState} from "react";
import {TbExclamationCircle, TbShoppingBag, TbShoppingBagCheck} from "react-icons/tb";
import {PurchaseDialog} from "@/components/game";
import {toaster} from "@/components/ui";
import {AuthContext} from "@/context";
import {usePurchased, usePurchaseMutations} from "@/hooks";
import type {Game, Purchase} from "@/model";
import {formatPrice} from "@/utils";

interface PurchaseButtonProps {
    game: Game
}

export function PurchaseButton({game}: PurchaseButtonProps) {
    const {user, isInitialised} = useContext(AuthContext)
    const {data: isPurchased, isLoading, isError, refetch} = usePurchased(isInitialised, game.id)
    const {addPurchase: {mutate: addPurchase, isPending}} = usePurchaseMutations()
    const [open, setOpen] = useState<boolean>(false)
    const [purchase, setPurchase] = useState<Purchase | null>(null)

    const handlePurchase = () => {
        if (!game || !user || !isInitialised || isPurchased === undefined) return;
        if (!isPurchased) {
            addPurchase({gameId: game.id}, {
                onSuccess: (purchase) => {
                    setPurchase(purchase)
                    setOpen(true)
                }
            })
        } else {
            toaster.create({type: "warning", title: "Game already in library"})
        }
    }

    if (isLoading || !isInitialised) return <Skeleton flex={1} h="40px"/>

    if (isPurchased === undefined || isError || !user) return (
        <Button flex={1} variant="surface" colorPalette="red" disabled={true}><TbExclamationCircle/> Purchase
            Error</Button>
    )

    return (
        <>
            <Button onClick={handlePurchase} aria-label="Favorite toggle" variant="surface" flex={1}
                    colorPalette={isPurchased ? "purple" : "green"} px={2} loading={isPending}>
                {isPurchased ? <TbShoppingBagCheck/> :
                    <TbShoppingBag/>} {isPurchased ? "Purchased" : `Purchase (${formatPrice(game)})`}
            </Button>
            <PurchaseDialog open={open} setOpen={setOpen} purchase={purchase} refetch={refetch}/>
        </>
    )
}