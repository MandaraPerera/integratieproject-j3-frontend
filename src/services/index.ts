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
    readFavouriteGames,
    readPurchasedGames
} from './library'

export {
    createLobby,
    readLobby,
    readOpenLobbiesForGame,
    readActiveLobby,
    updateJoinLobby,
    updateLeaveLobby,
    updateStartSession,
    updateOpenMatchmaking,
    updateCloseMatchmaking
} from './lobby'

export {
    readPlayer,
    readOtherPlayer,
    readPlayerStats,
    updatePlayer
} from './player'

export {
    createPurchase,
    readPurchase,
    updateCompletePurchase,
    updateCancelPurchase
} from './purchase'

export {
    readMyNotifications,
    markNotificationAsRead,
    deleteNotification,
    sendPlatformNotification
} from './notification.ts'

export {ingestSitemap} from './sitemap'

export {sendChatMessage} from './chat'