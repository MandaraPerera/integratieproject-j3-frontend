import type {PlacePurchaseRequest, Purchase} from "@/model";
import {api} from "@/services";

const BASE_URL = '/purchases'

export async function createPurchase(request: PlacePurchaseRequest): Promise<Purchase> {
    const response = await api.post(`${BASE_URL}`, request)
    return response.data
}

export async function readPurchase(id: string): Promise<Purchase> {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
}

export async function updateCompletePurchase(id: string): Promise<Purchase> {
    const response = await api.patch(`${BASE_URL}/${id}/complete`)
    return response.data
}

export async function updateCancelPurchase(id: string): Promise<Purchase> {
    const response = await api.patch(`${BASE_URL}/${id}/cancel`)
    return response.data
}