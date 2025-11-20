import {ChakraProvider} from "@chakra-ui/react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {system} from "@/theme/theme.ts";
import {Home} from "@/components/Home";
import {GeneralLayout, NotFoundPage} from "@/components/Util";
import {ColorModeProvider} from "@/components/ui";
import {SignIn} from "@/components/Authentication";
import { CallbackPage } from "./components/Util/CallbackPage";

export function App() {
    return (
        <ChakraProvider value={system}>
            <ColorModeProvider forcedTheme="light" enableSystem={false}>
                <BrowserRouter>
                    <GeneralLayout>
                        <Routes>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/login" element={<SignIn/>}/>
                            <Route path="*" element={<NotFoundPage/>}/>
                            <Route path="/callback" element={<CallbackPage />} />
                        </Routes>
                    </GeneralLayout>
                </BrowserRouter>
            </ColorModeProvider>
        </ChakraProvider>
    )
}