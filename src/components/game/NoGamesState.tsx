import {EmptyState, VStack} from "@chakra-ui/react";
import {TbDeviceGamepad} from "react-icons/tb";

export function NoGamesState() {
    return (
        <EmptyState.Root size="lg">
            <EmptyState.Content>
                <EmptyState.Indicator color="icon.emptyState">
                    <TbDeviceGamepad/>
                </EmptyState.Indicator>
                <VStack textAlign="center">
                    <EmptyState.Title>No games available</EmptyState.Title>
                    <EmptyState.Description>
                        There are no games ready to be played right now. Check back later!
                    </EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    )
}