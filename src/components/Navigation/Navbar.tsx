import {Center, Heading, HStack, IconButton, Spacer, useBreakpointValue} from "@chakra-ui/react";
import {TbMenu3, TbUserCircle} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "@/context";

export function Navbar() {
    const iconSize = useBreakpointValue({base: "20px", sm: "25px", md: "30px"})
    const navigate = useNavigate()
    const {login} = useContext(AuthContext)

    return (
        <Center w="full" bg="headerBg" color="headerText" borderBottom="5px solid" borderColor="headerBorder"
                position="fixed" zIndex="sticky" py={4} shadow="sm">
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
                <IconButton variant="plain" size="lg" onClick={() => login()}>
                    <TbUserCircle style={{width: iconSize, height: "auto"}}/>
                </IconButton>
            </HStack>
        </Center>
    )
}