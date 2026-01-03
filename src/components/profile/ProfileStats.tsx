import {DataList, Heading, Separator, Skeleton, Text, VStack} from "@chakra-ui/react";
import type {PlayerStatsResponse} from "@/model";
import {formatPercentage} from "@/utils";

interface ProfileStatsProps {
    stats?: PlayerStatsResponse
    isLoading: boolean
    isError: boolean
}

export function ProfileStats({stats, isLoading, isError}: ProfileStatsProps) {
    return (
        <VStack w="300px" px={6} py={4} bg="bg.profileCard" rounded="md" pb={8}
                border="1px solid" borderColor="border.profileCard">
            <Heading>Statistics</Heading>
            <Text mb={4}>All games</Text>
            {isLoading ? (
                <DataList.Root orientation="horizontal">
                    {["Won", "Drawn", "Lost", "Win Ratio", "Draw Ratio", "Loss Ratio", "Total Played"].map((item, index) => (
                        <DataList.Item key={index}>
                            <DataList.ItemLabel>{item}</DataList.ItemLabel>
                            <DataList.ItemValue><Skeleton w="20px" h="20px"/></DataList.ItemValue>
                        </DataList.Item>
                    ))}
                </DataList.Root>
            ) : isError || !stats ? (
                <Text>Failed to fetch stats</Text>
            ) : (
                <DataList.Root orientation="horizontal">
                    <DataList.Item>
                        <DataList.ItemLabel>Won</DataList.ItemLabel>
                        <DataList.ItemValue>{stats.gamesWon}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Drawn</DataList.ItemLabel>
                        <DataList.ItemValue>{stats.gamesDrawn}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Lost</DataList.ItemLabel>
                        <DataList.ItemValue>{stats.gamesPlayed - stats.gamesWon - stats.gamesDrawn}</DataList.ItemValue>
                    </DataList.Item>
                    <Separator w="100%" borderColor="border.default"/>
                    <DataList.Item>
                        <DataList.ItemLabel>Win Ratio</DataList.ItemLabel>
                        <DataList.ItemValue>{formatPercentage(stats.gamesWon, stats.gamesPlayed)}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Draw Ratio</DataList.ItemLabel>
                        <DataList.ItemValue>{formatPercentage(stats.gamesDrawn, stats.gamesPlayed)}</DataList.ItemValue>
                    </DataList.Item>
                    <DataList.Item>
                        <DataList.ItemLabel>Loss Ratio</DataList.ItemLabel>
                        <DataList.ItemValue>{formatPercentage((stats.gamesPlayed - stats.gamesWon - stats.gamesDrawn), stats.gamesPlayed)}</DataList.ItemValue>
                    </DataList.Item>
                    <Separator w="100%" borderColor="border.default"/>
                    <DataList.Item>
                        <DataList.ItemLabel>Total Played</DataList.ItemLabel>
                        <DataList.ItemValue>{stats.gamesPlayed}</DataList.ItemValue>
                    </DataList.Item>
                </DataList.Root>
            )}
        </VStack>
    )
}