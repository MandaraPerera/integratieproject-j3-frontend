import {api} from "@/services";

const BASE_URL = '/libraries'

export async function toggleMyFavourite(gameUuid: string): Promise<boolean> {
    const res = await api.post<boolean>(`${BASE_URL}/me/favorites/${gameUuid}`);
    console.log("Is Favorite: " + res.data)
    return res.data;
}

export async function getMyFavourite(gameUuid: string): Promise<boolean> {
    const res = await api.get<boolean>(`${BASE_URL}/me/favorites/${gameUuid}`);
    console.log("Initial Favorite: " + res.data)
    return res.data;
}