import {Container} from "@chakra-ui/react";
import type {ReactNode} from "react";
import {Chat} from "@/components/chat";
import {Navbar, NavbarMobile} from "@/components/navigation";
import {Toaster} from "@/components/ui";

interface GeneralLayoutProps {
    children: ReactNode
}

export function GeneralLayout({children}: GeneralLayoutProps) {
    return (
        <>
            <Navbar/>
            <NavbarMobile/>
            <Container pt={{base: "80px", sm: "100px", md: "110px"}} h="100dvh" bg="bg.body" color="text.body">
                {children}
            </Container>
            <Chat/>
            <Toaster/>
        </>
    )
}