import {Button, Center, DataList, VStack} from "@chakra-ui/react";
import {useContext, useEffect} from "react";
import {Error, Loading} from "@/components/util";
import {AuthContext} from "@/context";

export function Profile() {
    const {user, login, logout, accountManagement, isInitialised} = useContext(AuthContext)

    useEffect(() => {
        if (isInitialised) {
            if (!user) {
                return login()
            }
        }
    }, [isInitialised, login, user]);

    if (!isInitialised) return <Loading text="Loading user data"/>
    if (!user) return <Error text="Error loading user data"/>

    return (
        <Center p={4}>
            <VStack gap={6} w="100%" maxW="600px">
                <DataList.Root orientation="horizontal">
                    <DataList.Item>
                        <DataList.ItemLabel>ID</DataList.ItemLabel>
                        <DataList.ItemValue>{user.id}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Name</DataList.ItemLabel>
                        <DataList.ItemValue>{user.name}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Username</DataList.ItemLabel>
                        <DataList.ItemValue>{user.username}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Given Name</DataList.ItemLabel>
                        <DataList.ItemValue>{user.givenName}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Family Name</DataList.ItemLabel>
                        <DataList.ItemValue>{user.familyName}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Email</DataList.ItemLabel>
                        <DataList.ItemValue>{user.email}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>roles</DataList.ItemLabel>
                        <DataList.ItemValue>{user.roles.join(", ")}</DataList.ItemValue>
                    </DataList.Item>
                </DataList.Root>
                <Button onClick={accountManagement} colorPalette="purple" variant="solid" w="full">
                    Edit Profile in Keycloak
                </Button>
                <Button onClick={logout}>Logout</Button>
            </VStack>
        </Center>
    )
}