import {api} from "@/services";

const BASE_URL = '/libraries'

export async function readIsFavourite(gameId: string): Promise<boolean> {
    const res = await api.get<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function readIsPurchased(gameId: string): Promise<boolean> {
    const res = await api.get<boolean>(`${BASE_URL}/me/purchased/${gameId}`);
    return res.data;
}

export async function readFavouriteGames(): Promise<string[]> {
    const res = await api.get<string[]>(`${BASE_URL}/me/favorites`);
    return res.data;
}

export async function readPurchasedGames(): Promise<string[]> {
    const res = await api.get<string[]>(`${BASE_URL}/me/purchased`);
    return res.data;
}

export async function updateAddToFavourite(gameId: string): Promise<boolean> {
    const res = await api.post<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function updateRemoveFromFavourite(gameId: string): Promise<boolean> {
    const res = await api.delete<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}