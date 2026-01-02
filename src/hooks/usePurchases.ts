import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toaster} from "@/components/ui";
import {purchaseKeys} from "@/config";
import type {AppError, PlacePurchaseRequest, Purchase} from "@/model";
import {createPurchase, readPurchase, updateCancelPurchase, updateCompletePurchase} from "@/services";

export function usePurchase(purchaseId?: string) {
    return useQuery<Purchase>({
        enabled: !!purchaseId,
        queryKey: purchaseId ? purchaseKeys.detail(purchaseId) : purchaseKeys.detail(""),
        queryFn: () => {
            if (!purchaseId) throw new Error("No purchaseId")
            return readPurchase(purchaseId)
        }
    })
}

export function usePurchaseMutations() {
    const queryClient = useQueryClient()

    const addPurchase = useMutation<Purchase, AppError, PlacePurchaseRequest>({
        mutationFn: (request: PlacePurchaseRequest) => createPurchase(request),
        onSuccess: async (_response, request) => {
            await queryClient.invalidateQueries({queryKey: purchaseKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: purchaseKeys.detail(request.gameId)})
        },
        onError: (err) => {
            if (err.kind === "api" && err.status === 409 && err.code === "GAME_ALREADY_OWNED") {
                toaster.create({type: "error", title: "Game already owned"})
                return
            }

            toaster.create({type: "error", title: "Failed to place order"})
        }
    })

    const completePurchase = useMutation<Purchase, AppError, string>({
        mutationFn: (purchaseId: string) => updateCompletePurchase(purchaseId),
        onSuccess: async (_response, purchaseId) => {
            await queryClient.invalidateQueries({queryKey: purchaseKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: purchaseKeys.detail(purchaseId)})
        },
        onError: (err) => completeCancelOnError(err)
    })

    const cancelPurchase = useMutation<Purchase, AppError, string>({
        mutationFn: (purchaseId: string) => updateCancelPurchase(purchaseId),
        onSuccess: async (_response, purchaseId) => {
            await queryClient.invalidateQueries({queryKey: purchaseKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: purchaseKeys.detail(purchaseId)})
        },
        onError: (err) => completeCancelOnError(err)
    })

    return {
        addPurchase,
        completePurchase,
        cancelPurchase
    }
}

function completeCancelOnError(err: AppError) {
    if (err.kind === "api" && err.status === 409 && err.code === "PURCHASE_NOT_OWNED_BY_PLAYER") {
        toaster.create({type: "error", title: "You don't own this purchase"})
        return
    }

    if (err.kind === "api" && err.status === 409 && err.code === "PURCHASE_ALREADY_COMPLETED") {
        toaster.create({type: "error", title: "This purchase has already been completed"})
        return
    }

    if (err.kind === "api" && err.status === 409 && err.code === "PURCHASE_ALREADY_CANCELED") {
        toaster.create({type: "error", title: "This purchase has already been canceled"})
        return
    }

    toaster.create({type: "error", title: "Failed to update purchase"})
}