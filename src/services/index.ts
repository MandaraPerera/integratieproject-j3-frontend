export {api, setAuthToken} from './axios'

export {
    createFriendship,
    readFriendship,
    readReceivedFriendships,
    readSentFriendships,
    readAcceptedFriendships,
    updateAcceptFriendship,
    deleteFriendship
} from './friendship'

export {
    readGame,
    readGames
} from './game'

export {
    readGameSessionGameUrl
} from './game-session'

export {
    readIsFavourite,
    readIsPurchased,
    updateAddToFavourite,
    updateRemoveFromFavourite,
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

export {
    createPurchase,
    readPurchase,
    updateCompletePurchase,
    updateCancelPurchase
} from './purchase'