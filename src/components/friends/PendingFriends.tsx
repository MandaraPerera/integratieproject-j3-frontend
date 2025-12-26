import {Input, InputGroup, Text, VStack} from "@chakra-ui/react";
import {useContext, useState} from "react";
import {TbSearch} from "react-icons/tb";
import {NoRequestsState, ReceivedRequestCard, SentRequestCard} from "@/components/friends";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {AuthContext} from "@/context";
import {useFriendshipMutations, useReceivedFriendships, useSentFriendships} from "@/hooks";
import {filterFriends} from "@/utils";

export function PendingFriends() {
    const {user, isInitialised} = useContext(AuthContext)
    const {data: received, isLoading: isLoadingReceived, isError: isErrorReceived} = useReceivedFriendships()
    const {data: sent, isLoading: isLoadingSent, isError: isErrorSent} = useSentFriendships()
    const {
        removeFriendship: {mutate: deleteRequest, isPending: isPendingDelete},
        acceptFriendRequest: {mutate: acceptRequest, isPending: isPendingAccept}
    } = useFriendshipMutations()

    const [search, setSearch] = useState<string>("")
    const filteredReceived = filterFriends(received, user?.id, search)
    const filteredSent = filterFriends(sent, user?.id, search)

    const handleAcceptRequest = (friendshipId: string, username: string) => {
        acceptRequest(friendshipId, {
            onSuccess: () => {
                toaster.create({
                    type: "success",
                    title: `Added ${username} to friends`
                })
            }
        })
    }

    const handleDeleteRequest = (friendshipId: string, username: string) => {
        deleteRequest(friendshipId, {
            onSuccess: () => {
                toaster.create({
                    type: "success",
                    title: "Removed request of " + username
                })
            }
        })
    }

    if (isLoadingReceived || isLoadingSent || !isInitialised) return <Loading text="Loading friend requests"/>
    if (isErrorReceived || isErrorSent || !received || !sent || !user) return <Error
        text="Error loading friend requests"/>

    if (received.length === 0 && sent.length === 0) return <NoRequestsState/>

    return (
        <VStack w="100%" align="start">
            <InputGroup flex={1} startElement={<TbSearch/>}>
                <Input placeholder="Search" bg="white"
                       value={search} onChange={(e) => setSearch(e.target.value)}/>
            </InputGroup>

            <Text display={filteredReceived.length != 0 ? "block" : "none"} mt={2}>Received
                - {filteredReceived.length}</Text>
            {filteredReceived.map(request => (
                <ReceivedRequestCard
                    key={request.id} request={request}
                    isPendingAccept={isPendingAccept} acceptRequest={handleAcceptRequest}
                    isPendingDelete={isPendingDelete} removeRequest={handleDeleteRequest}
                />
            ))}

            <Text display={filteredSent.length != 0 ? "block" : "none"} mt={2}>Sent - {filteredSent.length}</Text>
            {filteredSent.map(request => (
                <SentRequestCard
                    key={request.id} request={request}
                    isPending={isPendingDelete} removeRequest={handleDeleteRequest}
                />
            ))}
        </VStack>
    )
}