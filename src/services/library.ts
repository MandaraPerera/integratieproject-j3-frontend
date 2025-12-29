import {api} from "@/services";

const BASE_URL = '/libraries'

export async function readFavourite(gameId: string): Promise<boolean> {
    const res = await api.post<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    return res.data;
}

export async function updateToggleFavourite(gameId: string): Promise<boolean> {
    const res = await api.get<boolean>(`${BASE_URL}/me/favorites/${gameId}`);
    console.log("toggleFavourite")
    return res.data;
}