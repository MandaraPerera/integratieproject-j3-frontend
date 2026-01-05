import {useMutation} from "@tanstack/react-query";
import type {AppError, IngestSitemapRequest} from "@/model";
import {ingestSitemap} from "@/services";
import {chatError} from "@/utils";

export function useSitemap() {
    return useMutation<void, AppError, IngestSitemapRequest>({
        mutationFn: (request: IngestSitemapRequest) => ingestSitemap(request),
        onError: (err) => chatError(err, "Could not ingest sitemap"),
    })
}