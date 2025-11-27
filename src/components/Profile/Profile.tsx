import {Center, DataList} from "@chakra-ui/react";
import {useContext} from "react";
import {Error} from "@/components/Util";
import {AuthContext} from "@/context";

export function Profile() {
    const {user} = useContext(AuthContext)

    if (!user) return <Error text="Error loading user data"/>

    return (
        <Center p={4}>
            <DataList.Root orientation="horizontal">
                <DataList.Item>
                    <DataList.ItemLabel>name</DataList.ItemLabel>
                    <DataList.ItemValue>{user.name}</DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                    <DataList.ItemLabel>roles</DataList.ItemLabel>
                    <DataList.ItemValue>{user.roles.join(", ")}</DataList.ItemValue>
                </DataList.Item>
            </DataList.Root>
        </Center>
    )
}