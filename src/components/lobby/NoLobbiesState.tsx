import {EmptyState, VStack} from "@chakra-ui/react";
import {TbUsersGroup} from "react-icons/tb";

export function NoLobbiesState() {
    return (
        <EmptyState.Root size="lg">
            <EmptyState.Content>
                <EmptyState.Indicator color="icon.emptyState">
                    <TbUsersGroup/>
                </EmptyState.Indicator>
                <VStack textAlign="center">
                    <EmptyState.Title>No lobbies available</EmptyState.Title>
                    <EmptyState.Description>
                        There are no lobbies ready to be joined right now. Create one or check back later!
                    </EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    )
}