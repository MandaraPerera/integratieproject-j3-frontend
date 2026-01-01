import {EmptyState, VStack} from "@chakra-ui/react";
import {TbUsersPlus} from "react-icons/tb";

export function NoFriendsState() {
    return (
        <EmptyState.Root size="lg">
            <EmptyState.Content>
                <EmptyState.Indicator color="icon.emptyState">
                    <TbUsersPlus/>
                </EmptyState.Indicator>
                <VStack textAlign="center">
                    <EmptyState.Title>Add your first friend</EmptyState.Title>
                    <EmptyState.Description>
                        You currently aren't connected to anyone yet. Add friends through the button above!
                    </EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    )
}