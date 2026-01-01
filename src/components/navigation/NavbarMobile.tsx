import {Center, Tabs} from "@chakra-ui/react";
import {TbHome, TbLibrary, TbShoppingBag, TbUserCircle, TbUsers} from "react-icons/tb";
import {useLocation, useNavigate} from "react-router-dom";

const pathToTab: Array<[RegExp, string]> = [
    [/^\/shop(\/|$)/, "shop"],
    [/^\/library(\/|$)/, "library"],
    [/^\/friends(\/|$)/, "friends"],
    [/^\/profile(\/|$)/, "profile"],
    [/^\/($|home)/, "home"],
]

function tabFromPath(pathname: string) {
    return pathToTab.find(([re]) => re.test(pathname))?.[1] ?? "home"
}

export function NavbarMobile() {
    const navigate = useNavigate()
    const {pathname} = useLocation()

    const value = tabFromPath(pathname)

    const handleNavigate = (location: string) => {
        switch (location) {
            case "shop":
                navigate("/shop");
                break;
            case "library":
                navigate("/library");
                break;
            case "home":
                navigate("/");
                break;
            case "friends":
                navigate("/friends");
                break;
            case "profile":
                navigate("/profile");
                break;
        }
    }

    return (
        <Center display={{base: "flex", md: "none"}} h="100px" w="100dvw" position="fixed" bottom="0" p={4} zIndex={99}>
            <Tabs.Root
                bg="white" w="100%" p={2} rounded="2xl"
                variant="plain" fitted
                css={{
                    "--tabs-indicator-bg": "colors.gray.subtle",
                    "--tabs-indicator-shadow": "shadows.xs",
                    "--tabs-trigger-radius": "radii.xl",
                }}
                value={value}
                onValueChange={(e) => {
                    const value = typeof e === "string" ? e : e.value
                    handleNavigate(value)
                }}
            >
                <Tabs.List display="flex">
                    <Tabs.Trigger value="shop" flex={1}>
                        <TbShoppingBag style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="library" flex={1}>
                        <TbLibrary style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="home" flex={1}>
                        <TbHome style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="friends" flex={1}>
                        <TbUsers style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="profile" flex={1}>
                        <TbUserCircle style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Indicator/>
                </Tabs.List>
            </Tabs.Root>
        </Center>
    )
}