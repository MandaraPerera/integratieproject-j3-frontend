import type {IngestSitemapRequest} from "@/model";
import {api} from "@/services/axios";

export async function ingestSitemap(request: IngestSitemapRequest): Promise<void> {
    const response = await api.post('/chat/ingest/sitemap', request)
    return response.data
}