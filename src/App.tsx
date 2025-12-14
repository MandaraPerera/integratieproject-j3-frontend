import {ChakraProvider} from "@chakra-ui/react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {ColorModeProvider} from "@/components/ui";
import {GeneralLayout} from "@/components/util";
import {AuthContextProvider} from "@/context";
import {GameInfo, GamePlay, Home, Lobby, NotFound, Profile} from "@/pages";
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
                                <Route path="/game-info/:gameId" element={<GameInfo/>}/>
                                <Route path="/game-play" element={<GamePlay/>}/>
                                <Route path="/lobby/:lobbyId" element={<Lobby/>}/>
                                <Route path="/profile" element={<Profile/>}/>
                                <Route path="*" element={<NotFound/>}/>
                            </Routes>
                        </GeneralLayout>
                    </BrowserRouter>
                </AuthContextProvider>
            </ColorModeProvider>
        </ChakraProvider>
    )
}