import axios from "axios";
import type {ActiveLobbyResponse, Lobby} from "@/model";

const BASE_URL = '/api/lobby'

export async function createLobby(gameId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/create`, {gameId})
    return response.data
}

export async function startSession(lobbyId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/start/${lobbyId}`)
    return response.data
}

export async function getAllOpenLobbiesForGame(gameId: string): Promise<ActiveLobbyResponse[]> {
    const response = await axios.get(`${BASE_URL}/get-open?gameId=${gameId}`)
    return response.data
}