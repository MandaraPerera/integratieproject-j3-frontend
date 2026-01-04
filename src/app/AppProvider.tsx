import {ChakraProvider} from "@chakra-ui/react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {useEffect} from "react";
import type {ReactNode} from "react";
import {ColorModeProvider} from "@/components/ui";
import {AuthContextProvider} from "@/context";
import {ingestSitemap} from "@/services";
import {system} from "@/theme";

interface ProviderProps {
    children: ReactNode
}

const queryClient = new QueryClient()

export function AppProvider({children}: ProviderProps) {
    useEffect(() => {
        // The ingestSitemap function will use window.location.origin as fallback if VITE_BASE_URL is not set
        ingestSitemap().catch(err => {
            console.warn("Failed to ingest sitemap:", err);
        });
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            <ChakraProvider value={system}>
                <ColorModeProvider forcedTheme="light" enableSystem={false}>
                    <AuthContextProvider>
                        {children}
                    </AuthContextProvider>
                </ColorModeProvider>
            </ChakraProvider>
        </QueryClientProvider>
    )
}