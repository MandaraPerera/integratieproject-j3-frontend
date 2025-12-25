import {useContext} from "react";
import {AuthContext} from "@/context";

export function Friends() {
    const {user} = useContext(AuthContext);


    return (
        <>{user?.username}</>
    )
}