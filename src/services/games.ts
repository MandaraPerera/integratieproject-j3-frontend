import axios from "axios";
import type {Game} from "@/model";

export async function getAllGames(): Promise<Game[]> {
    const response = await axios.get('/api/games/active')
    return response.data
}