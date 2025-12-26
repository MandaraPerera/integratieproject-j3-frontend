import {Button} from "@chakra-ui/react";
import {useEffect} from "react";
import {useLocation, useNavigate} from "react-router-dom";

interface FriendsNavButtonProps {
    text: string
    target: string
}

export function FriendsNavButton({text, target}: FriendsNavButtonProps) {
    const navigate = useNavigate();
    const {pathname} = useLocation();

    useEffect(() => {
        console.log(pathname);
    }, [pathname]);

    return (
        <Button onClick={() => navigate(target)} rounded="lg" colorPalette="purple"
                variant={pathname === target ? "solid" : "ghost"}
                color={pathname === target ? "white" : "text.default"}
                flex={{base: 1, sm: "revert"}}
        >
            {text}
        </Button>
    )
}