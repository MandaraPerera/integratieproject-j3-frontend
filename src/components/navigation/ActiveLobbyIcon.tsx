import {IconButton, useBreakpointValue} from "@chakra-ui/react";
import {TbDeviceGamepad2} from "react-icons/tb";

export function ActiveLobbyIcon() {
    const iconSize = useBreakpointValue({base: "25px", sm: "25px", md: "30px"})

    return (
        <>
            <IconButton variant="plain" size="lg">
                <TbDeviceGamepad2 style={{width: iconSize, height: "auto"}}/>
            </IconButton>
        </>
    )
}