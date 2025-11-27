import {Container} from "@chakra-ui/react";
import type {ReactNode} from "react";
import {Navbar} from "@/components/Navigation";
import {Toaster} from "@/components/ui";

interface GeneralLayoutProps {
    children: ReactNode
}

export function GeneralLayout({children}: GeneralLayoutProps) {
    return (
        <>
            <Navbar/>
            <Container pt={{base: "80px", sm: "100px", md: "110px"}}>
                {children}
            </Container>
            <Toaster/>
        </>
    )
}