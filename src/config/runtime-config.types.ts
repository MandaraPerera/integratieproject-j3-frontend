export type RuntimeConfig = Partial<{
    VITE_KC_URL: string;
    VITE_KC_REALM: string;
    VITE_KC_CLIENT_ID: string;
    VITE_BASE_URL: string;
    VITE_SITEMAP_INGEST_URL: string;
}>;