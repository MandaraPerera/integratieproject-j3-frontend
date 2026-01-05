import {EmptyState, VStack} from "@chakra-ui/react";
import {TbDeviceGamepad} from "react-icons/tb";

interface NoGamesStateProps {
    filter: "all" | "favourites" | "purchased"
}

export function NoGamesState({filter}: NoGamesStateProps) {
    const title = () => {
        switch (filter) {
            case "favourites":
                return "No favourite games"
            case "purchased":
                return "No purchased games"
            case "all":
            default:
                return "No games available"
        }
    }

    const description = () => {
        switch (filter) {
            case "favourites":
                return "Add games to your favourites to see them here!"
            case "purchased":
                return "Purchase your first game to see it here!"
            case "all":
            default:
                return "There are no games ready to be played right now. Check back later!"
        }
    }

    return (
        <EmptyState.Root size="lg">
            <EmptyState.Content>
                <EmptyState.Indicator color="icon.emptyState">
                    <TbDeviceGamepad/>
                </EmptyState.Indicator>
                <VStack textAlign="center">
                    <EmptyState.Title>{title()}</EmptyState.Title>
                    <EmptyState.Description>{description()}</EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    )
}