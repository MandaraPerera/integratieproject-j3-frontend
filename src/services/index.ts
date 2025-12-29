export {api, setAuthToken} from './axios'

export {
    createFriendship,
    readFriendship,
    readReceivedFriendships,
    readSentFriendships,
    readAcceptedFriendships,
    updateAcceptFriendship,
    deleteFriendship
} from './friendships'

export {
    readGame,
    readGames
} from './game'

export {
    readGameSessionGameUrl
} from './game-session'

export {
    readFavourite,
    updateToggleFavourite
} from './library'

export {
    createLobby,
    readLobby,
    readOpenLobbiesForGame,
    updateJoinLobby,
    updateLeaveLobby,
    updateStartSession,
    updateOpenMatchmaking,
    updateCloseMatchmaking
} from './lobby'