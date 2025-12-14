import {ChakraProvider} from "@chakra-ui/react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import type {ReactNode} from "react";
import {ColorModeProvider} from "@/components/ui";
import {AuthContextProvider} from "@/context";
import {system} from "@/theme/theme.ts";

interface ProviderProps {
    children: ReactNode
}

const queryClient = new QueryClient()

export function AppProvider({children}: ProviderProps) {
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