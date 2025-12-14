import type {Game, GameSession} from "@/model";

export type Lobby = {
    id: string
    startedAt: Date
    endedAt: Date | null
    status: string
    isMatchmakingOpen: boolean
    game: Game
    players: LobbyPlayer[]
    sessions: GameSession[]
}

export type LobbyPlayer = {
    id: string
    playerId: string
    username: string
    isHost: boolean
    joinedAt: Date
}

export type ActiveLobbyResponse = {
    id: string
    startedAt: Date
    status: string
    hostUsername: string
    playersInLobby: number
    maxPlayers: number
}