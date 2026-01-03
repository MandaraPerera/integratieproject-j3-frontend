import {Box, Circle, Float, IconButton, useBreakpointValue} from "@chakra-ui/react";
import {useContext} from "react";
import {TbDeviceGamepad2} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {Tooltip} from "@/components/ui";
import {AuthContext} from "@/context";
import {useActiveLobby} from "@/hooks";

export function ActiveLobbyIcon() {
    const navigate = useNavigate()
    const iconSize = useBreakpointValue({base: "25px", sm: "25px", md: "30px"})
    const {isInitialised, user} = useContext(AuthContext)
    const {data: lobbyId, isLoading, isError} = useActiveLobby(isInitialised && user != null)

    const handleToActiveLobby = () => {
        navigate(`/lobby/${lobbyId}`)
    }

    if (isLoading || !isInitialised || isError || !lobbyId) return (
        <Tooltip content="No Active Lobby" showArrow>
            <IconButton variant="plain" size="lg" opacity="0.5" cursor="default">
                <TbDeviceGamepad2 style={{width: iconSize, height: "auto"}}/>
            </IconButton>
        </Tooltip>
    )

    return (
        <Tooltip content="Go To Active Lobby" showArrow>
            <Box position="relative" onClick={handleToActiveLobby} cursor="pointer">
                <Float placement="bottom-end" offsetX="1" offsetY="2" zIndex="2">
                    <Circle size="5" bg="purple.500" color="white">!</Circle>
                </Float>
                <IconButton variant="plain" size="lg">
                    <TbDeviceGamepad2 style={{width: iconSize, height: "auto"}}/>
                </IconButton>
            </Box>
        </Tooltip>
    )
}