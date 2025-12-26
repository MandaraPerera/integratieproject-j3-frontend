import {EmptyState, VStack} from "@chakra-ui/react";
import {TbMail} from "react-icons/tb";

export function NoRequestsState() {
    return (
        <EmptyState.Root size="lg">
            <EmptyState.Content>
                <EmptyState.Indicator color="icon.emptyState">
                    <TbMail/>
                </EmptyState.Indicator>
                <VStack textAlign="center">
                    <EmptyState.Title>No Requests</EmptyState.Title>
                    <EmptyState.Description>
                        You currently don't have incoming or outgoing friend requests.
                        Add friends through the button above!
                    </EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    )
}