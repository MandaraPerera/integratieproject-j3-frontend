import {Center, Tabs} from "@chakra-ui/react";
import {useContext} from "react";
import {TbBell, TbDeviceGamepad2, TbHome, TbUserCircle, TbUsers} from "react-icons/tb";
import {useLocation, useNavigate} from "react-router-dom";
import {AuthContext} from "@/context";
import {useActiveLobby} from "@/hooks";

const pathToTab: Array<[RegExp, string]> = [
    [/^\/friends(\/|$)/, "friends"],
    [/^\/lobby(\/|$)/, "lobby"],
    [/^\/notifications(\/|$)/, "notifications"],
    [/^\/profile(\/|$)/, "profile"],
    [/^\/($|home)/, "home"],
]

function tabFromPath(pathname: string) {
    return pathToTab.find(([re]) => re.test(pathname))?.[1] ?? "home"
}

export function NavbarMobile() {
    const navigate = useNavigate()
    const {pathname} = useLocation()
    const {isInitialised, user} = useContext(AuthContext)
    const {data: lobbyId} = useActiveLobby(isInitialised && user != null)

    const handleToActiveLobby = () => {
        if (!lobbyId) return
        navigate(`/lobby/${lobbyId}`)
    }

    const value = tabFromPath(pathname)

    const handleNavigate = (location: string) => {
        switch (location) {
            case "friends":
                navigate("/friends");
                break;
            case "lobby":
                handleToActiveLobby()
                break;
            case "home":
                navigate("/");
                break;
            case "notifications":
                navigate("/notifications");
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
                    <Tabs.Trigger value="friends" flex={1}>
                        <TbUsers style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="lobby" flex={1}>
                        <TbDeviceGamepad2 style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="home" flex={1}>
                        <TbHome style={{width: "25px", height: "auto"}}/>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="notifications" flex={1}>
                        <TbBell style={{width: "25px", height: "auto"}}/>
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