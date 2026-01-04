import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {purchaseKeys} from "@/config";
import type {AppError, PlacePurchaseRequest, Purchase} from "@/model";
import {createPurchase, readPurchase, updateCancelPurchase, updateCompletePurchase} from "@/services";
import {purchaseError} from "@/utils";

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
        onError: (err) => purchaseError(err, "Failed to place purchase")
    })

    const completePurchase = useMutation<Purchase, AppError, string>({
        mutationFn: (purchaseId: string) => updateCompletePurchase(purchaseId),
        onSuccess: async (_response, purchaseId) => {
            await queryClient.invalidateQueries({queryKey: purchaseKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: purchaseKeys.detail(purchaseId)})
        },
        onError: (err) => purchaseError(err, "Failed to complete purchase")
    })

    const cancelPurchase = useMutation<Purchase, AppError, string>({
        mutationFn: (purchaseId: string) => updateCancelPurchase(purchaseId),
        onSuccess: async (_response, purchaseId) => {
            await queryClient.invalidateQueries({queryKey: purchaseKeys.all, exact: true})
            await queryClient.invalidateQueries({queryKey: purchaseKeys.detail(purchaseId)})
        },
        onError: (err) => purchaseError(err, "Failed to cancel purchase")
    })

    return {
        addPurchase,
        completePurchase,
        cancelPurchase
    }
}