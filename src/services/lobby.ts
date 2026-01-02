import type {ActiveLobbyResponse, CreateLobbyRequest, Lobby} from "@/model";
import {api} from "@/services";

const BASE_URL = '/lobby'

export async function createLobby(request: CreateLobbyRequest): Promise<Lobby> {
    const response = await api.post(`${BASE_URL}/create`, request)
    return response.data
}

export async function readOpenLobbiesForGame(gameId: string): Promise<ActiveLobbyResponse[]> {
    const response = await api.get(`${BASE_URL}/get-open?gameId=${gameId}`)
    return response.data
}

export async function readLobby(lobbyId: string): Promise<Lobby> {
    const response = await api.get(`${BASE_URL}/${lobbyId}`)
    return response.data
}

export async function readActiveLobby(): Promise<string> {
    const response = await api.get(`${BASE_URL}/active`)
    return response.data
}

export async function updateJoinLobby(lobbyId: string): Promise<Lobby> {
    const response = await api.post(`${BASE_URL}/${lobbyId}/join`)
    return response.data
}

export async function updateLeaveLobby(lobbyId: string): Promise<Lobby> {
    const response = await api.post(`${BASE_URL}/${lobbyId}/leave`)
    return response.data
}

export async function updateStartSession(lobbyId: string): Promise<Lobby> {
    const response = await api.post(`${BASE_URL}/${lobbyId}/start`)
    return response.data
}

export async function updateOpenMatchmaking(lobbyId: string): Promise<Lobby> {
    const response = await api.patch(`${BASE_URL}/${lobbyId}/open-matchmaking`)
    return response.data
}

export async function updateCloseMatchmaking(lobbyId: string): Promise<Lobby> {
    const response = await api.patch(`${BASE_URL}/${lobbyId}/close-matchmaking`)
    return response.data
}