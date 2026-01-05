import {Container} from "@chakra-ui/react";
import {type ReactNode, useEffect, useRef} from "react";
import {Chat} from "@/components/chat";
import {Navbar, NavbarMobile} from "@/components/navigation";
import {Toaster} from "@/components/ui";
import {config} from "@/config";
import {useSitemap} from "@/hooks";

interface GeneralLayoutProps {
    children: ReactNode
}

export function GeneralLayout({children}: GeneralLayoutProps) {
    const {mutate: ingestSitemap} = useSitemap()
    const didRun = useRef(false)

    useEffect(() => {
        if (didRun.current) return
        didRun.current = true

        ingestSitemap({
            sitemapUrl: config.sitemapIngestUrl
        })
    }, [ingestSitemap]);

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