import {Alert, Box, Spinner} from "@chakra-ui/react";

interface LoadingProps {
    text: string
}

export function Loading({text}: LoadingProps) {
    return (
        <Box w="500px" maxW="90%" p={2}>
            <Alert.Root status="info">
                <Alert.Indicator>
                    <Spinner size="sm"/>
                </Alert.Indicator>
                <Alert.Content>
                    <Alert.Title>Loading</Alert.Title>
                    <Alert.Description>{text}</Alert.Description>
                </Alert.Content>
            </Alert.Root>
        </Box>
    )
}