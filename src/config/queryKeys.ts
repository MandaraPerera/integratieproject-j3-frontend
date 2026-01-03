export const friendshipKeys = {
    all: ['friendships'] as const,
    received: ['friendships', 'received'] as const,
    sent: ['friendships', 'sent'] as const,
    accepted: ['friendships', 'accepted'] as const,
    detail: (id: string) => ['friendships', id] as const
}

export const gameKeys = {
    all: ['games'] as const,
    detail: (id: string) => ['games', id] as const
}

export const gameSessionKeys = {
    all: ['game-session'] as const,
    detail: (id: string) => ['game-session', id] as const
}

export const lobbyKeys = {
    all: ['lobbies'] as const,
    active: ['lobbies', 'active'] as const,
    detail: (id: string) => ['lobbies', id] as const,
    game: (gameId: string) => ['lobbies', 'game', gameId] as const
}

export const purchaseKeys = {
    all: ['purchases'] as const,
    detail: (id: string) => ['purchases', id] as const
}

export const favouriteKeys = {
    all: ['favourites'] as const,
    detail: (gameId: string) => ['favourites', gameId] as const
}

export const playerKeys = {
    all: ['players'] as const,
    stats: ['players', 'stats'] as const,
    detail: (playerId: string) => ['players', playerId] as const
}

export const notificationKeys = {
    all: ["notifications"] as const,
    detail: () => [...notificationKeys.all, "me"] as const,
}
