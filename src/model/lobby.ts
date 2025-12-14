import type {Game, GameSession} from "@/model";

export type Lobby = {
    id: string
    startedAt: string
    endedAt: string | null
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
    joinedAt: string
}