import {Box, Heading, Table, Text, VStack} from "@chakra-ui/react";
import type {GameSession} from "@/model";
import {formatTimeAgo} from "@/utils";

interface LobbySessionsProps {
    sessions: GameSession[]
    now: number
}

export function LobbySessions({sessions, now}: LobbySessionsProps) {

    return (
        <VStack bg="bg.lobbyCardOuter" p={2} rounded="2xl" w="100%">
            <Heading color="text.lobbyCard">SESSIONS ({sessions.length})</Heading>
            <Box bg="bg.lobbyCardInner" w="100%" rounded="xl" py={2} minH="20px">
                {sessions.length === 0
                    ? <Text textAlign="center">No game sessions have been played yet.</Text>
                    : <Table.Root>
                        <Table.Header>
                            <Table.Row>
                                <Table.ColumnHeader>No.</Table.ColumnHeader>
                                <Table.ColumnHeader>Winner</Table.ColumnHeader>
                                <Table.ColumnHeader textAlign="end">Ended</Table.ColumnHeader>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            {sessions.map(session => (
                                <Table.Row key={session.id}>
                                    <Table.Cell>{sessions.indexOf(session) + 1}</Table.Cell>
                                    <Table.Cell>
                                        {session.winner ?
                                            session.winner == "AI" ?
                                                "AI" :
                                                session.players.find(p => p.playerId === session.winner)?.username :
                                            "Draw"}
                                    </Table.Cell>
                                    <Table.Cell
                                        textAlign="end">{session.endedAt ? formatTimeAgo(session.endedAt, now) : ""}</Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table.Root>
                }
            </Box>
        </VStack>
    )
}