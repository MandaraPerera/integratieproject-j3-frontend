import type {RuntimeConfig} from "@/config";

// @ts-expect-error dynamic import
const runtime: RuntimeConfig = globalThis.__RUNTIME_CONFIG__ ?? {};

export const config = {
    kcUrl: runtime.VITE_KC_URL ?? import.meta.env.VITE_KC_URL,
    kcRealm: runtime.VITE_KC_REALM ?? import.meta.env.VITE_KC_REALM,
    kcClientId: runtime.VITE_KC_CLIENT_ID ?? import.meta.env.VITE_KC_CLIENT_ID,
    baseUrl: runtime.VITE_BASE_URL ?? import.meta.env.VITE_BASE_URL,
    sitemapIngestUrl: runtime.VITE_SITEMAP_INGEST_URL ?? import.meta.env.VITE_SITEMAP_INGEST_URL,
};