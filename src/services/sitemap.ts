import {api} from "@/services/axios";

export async function ingestSitemap(): Promise<void> {
    const sitemapUrl = import.meta.env.VITE_BASE_URL 
        ? `${import.meta.env.VITE_BASE_URL}/sitemap.xml`
        : `${window.location.origin}/sitemap.xml`;
    
    const response = await api.post(
        '/chat/ingest/sitemap',
        {
            sitemapUrl: sitemapUrl,
        }
    )
    return response.data
}