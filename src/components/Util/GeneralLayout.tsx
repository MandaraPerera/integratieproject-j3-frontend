import {Container} from "@chakra-ui/react";
import type {ReactNode} from "react";
import {Navbar} from "@/components/Navigation";

interface GeneralLayoutProps {
    children: ReactNode
}

export function GeneralLayout({children}: GeneralLayoutProps) {
    return (
        <>
            <Navbar/>
            <Container pt={{base: "81px", sm: "97px", md: "109px"}}>
                {children}
            </Container>
        </>
    )
}