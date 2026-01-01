import {Button, Dialog, Heading, HStack, Portal, Text, VStack} from "@chakra-ui/react";
import {toaster} from "@/components/ui";
import {useGame, usePurchaseMutations} from "@/hooks";
import type {Purchase} from "@/model";
import {formatPrice} from "@/utils";

interface PurchaseDialogProps {
    open: boolean
    setOpen: (open: boolean) => void
    purchase: Purchase | null
    refetch: () => void
}

export function PurchaseDialog({open, setOpen, purchase, refetch}: PurchaseDialogProps) {
    const {data: game, isLoading, isError} = useGame(purchase?.gameId)
    const {
        completePurchase: {mutate: completePurchase, isPending: completePending},
        cancelPurchase: {mutate: cancelPurchase, isPending: cancelPending},
    } = usePurchaseMutations()

    const pending = completePending || cancelPending || isLoading

    const handleConfirm = () => {
        if (!purchase) return
        completePurchase(purchase.id, {
            onSuccess: () => {
                setOpen(false)
                toaster.create({type: "success", title: "Game purchased successfully!"})
                refetch()
            },
        })
    }

    const handleCancel = () => {
        if (!purchase) return
        cancelPurchase(purchase.id, {
            onSuccess: () => {
                setOpen(false)
                toaster.create({type: "success", title: "Canceled purchase"})
                refetch()
            },
        })
    }

    if (!purchase || isError) return null

    return (
        <Dialog.Root lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}
                     closeOnEscape={false} closeOnInteractOutside={false}>
            <Portal>
                <Dialog.Backdrop/>
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title fontSize="xl">Confirm purchase</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                            {game ? (
                                <HStack>
                                    <VStack w="70%" align="start">
                                        <Heading fontSize="lg">{game.name}</Heading>
                                        <Text>{game.description}</Text>
                                    </VStack>
                                    <VStack w="30%" align="end" pr={2}>
                                        <Text fontSize="lg" fontWeight="500">{formatPrice(purchase)}</Text>
                                    </VStack>
                                </HStack>
                            ) : (
                                <></>
                            )}
                        </Dialog.Body>
                        <Dialog.Footer>
                            <Dialog.ActionTrigger asChild>
                                <Button variant="outline" loading={cancelPending}
                                        onClick={handleCancel}>
                                    Cancel
                                </Button>
                            </Dialog.ActionTrigger>
                            <Button colorPalette="purple" loading={pending}
                                    onClick={handleConfirm}>
                                Confirm
                            </Button>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}