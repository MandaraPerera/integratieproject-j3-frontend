import {Heading, Text, VStack} from "@chakra-ui/react";

export function ProfileStats() {
    return (
        <VStack w="300px" px={6} py={4} bg="bg.profileCard" rounded="md"
                border="1px solid" borderColor="border.profileCard">
            <Heading>Statistics</Heading>
            <Text>Games won: x</Text>
            <Text>Games played: x</Text>
            <Text>...</Text>
        </VStack>
    )
}