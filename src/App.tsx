import {ChakraProvider} from "@chakra-ui/react";
import {system} from "@/theme/theme.ts";
import {ColorModeProvider} from "@/components/ui/color-mode.tsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Home} from "@/components/Home";

export function App() {
    return (
        <ChakraProvider value={system}>
            <ColorModeProvider forcedTheme="light" enableSystem={false}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                    </Routes>
                </BrowserRouter>
            </ColorModeProvider>
        </ChakraProvider>
    )
}