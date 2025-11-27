import {Center, Heading, HStack, IconButton, Spacer, useBreakpointValue} from "@chakra-ui/react";
import {TbMenu3} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {ProfileIcon} from "@/components/Navigation/ProfileIcon.tsx";

export function Navbar() {
    const iconSize = useBreakpointValue({base: "20px", sm: "25px", md: "30px"})
    const navigate = useNavigate()

    return (
        <Center w="full" h={{base: "80px", sm: "100px", md: "110px"}} bg="headerBg" color="headerText"
                borderBottom="5px solid" borderColor="headerBorder" position="fixed" zIndex="sticky" py={4} shadow="sm">
            <HStack w="90%" maxW="800px" gap={0}>
                <IconButton variant="plain" color="headerText" size="lg">
                    <TbMenu3 style={{width: iconSize, height: "auto"}}/>
                </IconButton>
                <Spacer/>
                <Heading size={{base: "4xl", sm: "5xl", md: "6xl"}} fontWeight="800"
                         onClick={() => navigate("/")} _hover={{cursor: "pointer"}}>
                    Game Platform
                </Heading>
                <Spacer/>
                <ProfileIcon iconSize={iconSize}/>
            </HStack>
        </Center>
    )
}