import {api} from "@/services";

const BASE_URL = '/libraries'

export async function readFavourite(gameId: string): Promise<boolean> {
    const res = await api.get<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function addFavourite(gameId: string): Promise<boolean> {
    const res = await api.post<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function removeFavourite(gameId: string): Promise<boolean> {
    const res = await api.delete<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function readFavouriteGames(): Promise<string[]> {
    const res = await api.get<string[]>(`${BASE_URL}/me/favorites`);
    return res.data;
}