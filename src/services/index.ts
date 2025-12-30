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
    addFavourite,
    removeFavourite,
    readFavouriteGames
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