import {ChakraProvider} from "@chakra-ui/react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Home} from "@/components/Home";
import {Profile} from "@/components/Profile";
import {ColorModeProvider} from "@/components/ui";
import {GeneralLayout, NotFoundPage} from "@/components/Util";
import {AuthContextProvider} from "@/context";
import {system} from "@/theme/theme.ts";

export function App() {
    return (
        <ChakraProvider value={system}>
            <ColorModeProvider forcedTheme="light" enableSystem={false}>
                <AuthContextProvider>
                    <BrowserRouter>
                        <GeneralLayout>
                            <Routes>
                                <Route path="/" element={<Home/>}/>
                                <Route path="/profile" element={<Profile/>}/>
                                <Route path="*" element={<NotFoundPage/>}/>
                            </Routes>
                        </GeneralLayout>
                    </BrowserRouter>
                </AuthContextProvider>
            </ColorModeProvider>
        </ChakraProvider>
    )
}