import {Input, InputGroup, VStack} from "@chakra-ui/react";
import {useContext, useState} from "react";
import {TbSearch} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {FriendCard, NoFriendsState} from "@/components/friends";
import {toaster} from "@/components/ui";
import {Error, Loading} from "@/components/util";
import {AuthContext} from "@/context";
import {useAcceptedFriendships, useFriendshipMutations} from "@/hooks";
import {filterFriends} from "@/utils";

export function AllFriends() {
    const navigate = useNavigate()
    const {user, isInitialised} = useContext(AuthContext)
    const {removeFriendship: {mutate: removeFriend, isPending}} = useFriendshipMutations()
    const {data: friends, isLoading, isError} = useAcceptedFriendships()

    const [search, setSearch] = useState<string>("")
    const filteredFriends = filterFriends(friends, user?.id, search)

    const handleRemoveFriend = (friendshipId: string, friendUsername: string) => {
        removeFriend(friendshipId, {
            onSuccess: () => {
                toaster.create({
                    type: "success",
                    title: `Removed ${friendUsername} from friends`
                })
                navigate("/friends")
            }
        })
    }

    if (isLoading || !isInitialised) return <Loading text="Loading friends"/>;
    if (isError || !friends || !user) return <Error text="Error loading friends"/>

    if (friends.length === 0) return <NoFriendsState/>

    return (
        <VStack w="100%">
            <InputGroup flex={1} startElement={<TbSearch/>}>
                <Input placeholder="Search" bg="white"
                       value={search} onChange={(e) => setSearch(e.target.value)}/>
            </InputGroup>

            {filteredFriends.map(f => <FriendCard
                key={f.id}
                currentUserId={user.id}
                friendship={f}
                removeFriendPending={isPending}
                removeFriend={handleRemoveFriend}
            />)}
        </VStack>
    )
}