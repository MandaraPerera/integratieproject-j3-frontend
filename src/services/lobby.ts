import axios from "axios";
import type {ActiveLobbyResponse, Lobby} from "@/model";

const BASE_URL = '/api/lobby'

export async function createLobby(gameId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/create`, {gameId})
    return response.data
}

export async function readOpenLobbiesForGame(gameId: string): Promise<ActiveLobbyResponse[]> {
    const response = await axios.get(`${BASE_URL}/get-open?gameId=${gameId}`)
    return response.data
}

export async function readLobby(lobbyId: string): Promise<Lobby> {
    const response = await axios.get(`${BASE_URL}/${lobbyId}`)
    return response.data
}

export async function updateJoinLobby(lobbyId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/${lobbyId}/join`)
    return response.data
}

export async function updateLeaveLobby(lobbyId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/${lobbyId}/leave`)
    return response.data
}

export async function updateStartSession(lobbyId: string): Promise<Lobby> {
    const response = await axios.post(`${BASE_URL}/${lobbyId}/start`)
    return response.data
}

export async function updateOpenMatchmaking(lobbyId: string): Promise<Lobby> {
    const response = await axios.patch(`${BASE_URL}/${lobbyId}/open-matchmaking`)
    return response.data
}

export async function updateCloseMatchmaking(lobbyId: string): Promise<Lobby> {
    const response = await axios.patch(`${BASE_URL}/${lobbyId}/close-matchmaking`)
    return response.data
}