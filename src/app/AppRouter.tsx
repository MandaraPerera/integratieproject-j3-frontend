import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Friends, Game, GameSession, Home, Lobby, NotFound, Profile} from "@/app/pages";
import {AddFriend, AllFriends, PendingFriends} from "@/components/friends";
import {GeneralLayout} from "@/components/util";

export function AppRouter() {
    return (
        <BrowserRouter>
            <GeneralLayout>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/game/:gameId" element={<Game/>}/>
                    <Route path="/game-session/:sessionId" element={<GameSession/>}/>
                    <Route path="/lobby/:lobbyId" element={<Lobby/>}/>
                    <Route path="/profile" element={<Profile/>}/>
                    <Route path="/friends" element={<Friends/>}>
                        <Route index element={<AllFriends/>}/>
                        <Route path="pending" element={<PendingFriends/>}/>
                        <Route path="add" element={<AddFriend/>}/>
                    </Route>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </GeneralLayout>
        </BrowserRouter>
    )
}