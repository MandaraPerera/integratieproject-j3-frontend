import {Alert, Box, Center} from "@chakra-ui/react";

interface ErrorProps {
    text: string
}

export function Error({text}: ErrorProps) {
    return (
        <Center>
            <Box w="500px" maxW="90%" p={2}>
                <Alert.Root status="error">
                    <Alert.Indicator/>
                    <Alert.Content>
                        <Alert.Title>Error</Alert.Title>
                        <Alert.Description>{text}</Alert.Description>
                    </Alert.Content>
                </Alert.Root>
            </Box>
        </Center>
    )
}