import {Box, Center, Heading, HStack, IconButton, useBreakpointValue} from "@chakra-ui/react";
import {TbBell, TbUsers} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {ActiveLobbyIcon, ProfileIcon} from "@/components/navigation";
import {Tooltip} from "@/components/ui";

export function Navbar() {
    const iconSize = useBreakpointValue({base: "25px", sm: "25px", md: "30px"})
    const navigate = useNavigate()

    return (
        <Center w="100%" h={{base: "80px", sm: "100px", md: "110px"}} bg="bg.header" color="text.navbar"
                borderBottom="5px solid" borderColor="border.navbar" position="fixed" zIndex="sticky" py={4}
                shadow="sm">
            <HStack w={{base: "90%", md: "95%"}} maxW="900px" gap={0}>
                <Box flex={1}>
                    <HStack display={{base: "none", md: "flex"}} gap={{base: 2, md: 3}} fontWeight="500">
                        <Tooltip content="Friends" showArrow>
                            <IconButton variant="plain" size="lg" onClick={() => navigate("/friends")}>
                                <TbUsers style={{width: iconSize, height: "auto"}}/>
                            </IconButton>
                        </Tooltip>
                        <ActiveLobbyIcon/>
                    </HStack>
                </Box>
                <Heading size={{base: "3xl", sm: "4xl", md: "5xl"}} fontWeight="800"
                         onClick={() => navigate("/")} _hover={{cursor: "pointer"}}>
                    Game Platform
                </Heading>
                <Box flex={1}>
                    <HStack gap={{base: 0, md: 6}} justify="end" mr="-10px">
                        <Tooltip content="Notifications" showArrow>
                            <IconButton variant="plain" size="lg">
                                <TbBell style={{width: iconSize, height: "auto"}}/>
                            </IconButton>
                        </Tooltip>
                        <ProfileIcon iconSize={iconSize}/>
                    </HStack>
                </Box>
            </HStack>
        </Center>
    )
}