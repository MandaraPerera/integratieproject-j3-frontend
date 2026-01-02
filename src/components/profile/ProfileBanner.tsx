import {Avatar, Heading, HStack, Text, VStack} from "@chakra-ui/react";
import type {Player} from "@/model";

interface ProfileBannerProps {
    player: Player
}

export function ProfileBanner({player}: ProfileBannerProps) {
    return (
        <HStack bg="bg.profileCard" py={4} px={8} gap={4} w="100%" rounded="md"
                border="1px solid" borderColor="border.profileCard">
            <Avatar.Root size="2xl" variant="solid" colorPalette="purple">
                <Avatar.Fallback name={player.username}/>
            </Avatar.Root>
            <VStack align="start" gap={1}>
                <Heading>{player.firstName} {player.lastName}</Heading>
                <Text>@{player.username}</Text>
            </VStack>
        </HStack>
    )
}