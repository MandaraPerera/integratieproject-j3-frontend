export type SitemapRoute = {
    path: string;
    description?: string;
    requiresAuth?: boolean;

    // Internal metadata (not for real sitemaps)
    isTemplate?: boolean;
};

export const SITEMAP_ROUTES: SitemapRoute[] = [
    {path: "/", description: "Home page with game catalog overview.", requiresAuth: false},
    {path: "/profile", description: "View and edit your personal profile.", requiresAuth: true},
    {path: "/friends", description: "Manage friend list and requests.", requiresAuth: true},

    {
        path: "/game/:gameId",
        description: "Direct link to a specific game detail page.",
        requiresAuth: true,
        isTemplate: true
    },
    {
        path: "/game-session/:sessionId",
        description: "Join an active game session.",
        requiresAuth: true,
        isTemplate: true
    },
    {path: "/lobby/:lobbyId", description: "Join a specific multiplayer lobby.", requiresAuth: true, isTemplate: true},
];