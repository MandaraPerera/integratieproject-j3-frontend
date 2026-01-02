import {HStack, Skeleton, VStack} from "@chakra-ui/react";

export function ProfileSkeleton() {
    return (
        <VStack p={4}>
            <HStack align="start" w="800px" h="300px">
                <Skeleton flex={3} h="100%"/>
                <VStack flex={4} h="100%">
                    <Skeleton w="100%" flex={3}/>
                    <Skeleton w="100%" flex={4}/>
                </VStack>
                <Skeleton flex={2} h="100%"/>
            </HStack>
        </VStack>
    )
}