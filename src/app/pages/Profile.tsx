import {HStack, VStack} from "@chakra-ui/react";
import {useContext, useEffect} from "react";
import {ProfileBanner, ProfileData, ProfileSkeleton, ProfileStats, ProfileUtil} from "@/components/profile";
import {Error} from "@/components/util";
import {AuthContext} from "@/context";
import {usePlayer} from "@/hooks";

export function Profile() {
    const {user, login, isInitialised} = useContext(AuthContext)
    const {data: player, isLoading, isError} = usePlayer(isInitialised)

    useEffect(() => {
        if (isInitialised) {
            if (!user) {
                return login()
            }
        }
    }, [isInitialised, login, user]);

    if (!isInitialised || isLoading) return <ProfileSkeleton/>
    if (!user || !player || isError) return <Error text="Error loading user data"/>

    return (
        <VStack p={4}>
            <HStack align="start">
                <ProfileStats/>
                <VStack>
                    <ProfileBanner player={player}/>
                    <ProfileData player={player}/>
                </VStack>
                <ProfileUtil/>
            </HStack>
        </VStack>
    )
}