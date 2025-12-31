import type {Friendship, SendFriendRequestRequest} from "@/model";
import {api} from "@/services";

const BASE_URL = '/friendships'

export async function createFriendship(request: SendFriendRequestRequest): Promise<Friendship> {
    const response = await api.post(`${BASE_URL}`, request)
    return response.data
}

export async function readFriendship(id: string): Promise<Friendship> {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
}

export async function readReceivedFriendships(): Promise<Friendship[]> {
    const response = await api.get(`${BASE_URL}/received`)
    return response.data
}

export async function readSentFriendships(): Promise<Friendship[]> {
    const response = await api.get(`${BASE_URL}/sent`)
    return response.data
}

export async function readAcceptedFriendships(): Promise<Friendship[]> {
    const response = await api.get(`${BASE_URL}/friends`)
    return response.data
}

export async function updateAcceptFriendship(friendshipId: string): Promise<Friendship> {
    const response = await api.post(`${BASE_URL}/${friendshipId}/accept`)
    return response.data
}

export async function deleteFriendship(friendshipId: string): Promise<void> {
    const response = await api.delete(`${BASE_URL}/${friendshipId}`)
    return response.data
}