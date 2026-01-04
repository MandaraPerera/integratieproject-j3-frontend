import {AspectRatio, SimpleGrid, Skeleton, VStack} from "@chakra-ui/react";

export function GamesSkeleton() {
    return (
        <VStack>
            <SimpleGrid columns={{base: 2, md: 3}} w="90%" maxW="800px" gap={{base: 2, sm: 4}} mt={4}>
                {Array(6).fill(0).map((_, i) => (
                    <AspectRatio key={i} ratio={1}>
                        <Skeleton key={i} rounded={{base: "2xl", sm: "4xl"}}/>
                    </AspectRatio>
                ))}
            </SimpleGrid>
        </VStack>
    )
}