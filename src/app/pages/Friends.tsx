import {Box, Center, HStack, Separator, Text, VStack} from "@chakra-ui/react";
import {useContext, useEffect} from "react";
import {TbCircleFilled, TbUsers} from "react-icons/tb";
import {Outlet} from "react-router-dom";
import {FriendsNavButton} from "@/components/friends";
import {AuthContext} from "@/context";

export function Friends() {
    const {user, login, isInitialised} = useContext(AuthContext)

    useEffect(() => {
        if (isInitialised) {
            if (!user) {
                return login()
            }
        }
    }, [isInitialised, login, user]);

    return (
        <Center>
            <VStack maxW="90%" w="500px" mt={4}>
                <HStack w="100%" gap={{base: 2, sm: 4}} px={4}>
                    <HStack display={{base: "none", sm: "flex"}}>
                        <TbUsers/>
                        <Text>Friends</Text>
                    </HStack>
                    <Box display={{base: "none", sm: "block"}}>
                        <TbCircleFilled style={{width: "6px", height: "auto"}}/>
                    </Box>
                    <HStack w="100%">
                        <FriendsNavButton text="All" target="/friends"/>
                        <FriendsNavButton text="Pending" target="/friends/pending"/>
                        <FriendsNavButton text="Add Friend" target="/friends/add"/>
                    </HStack>
                </HStack>
                <Separator w="100%"/>
                <Outlet/>
            </VStack>
        </Center>
    )
}