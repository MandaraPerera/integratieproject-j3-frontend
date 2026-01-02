import {IconButton, Menu} from "@chakra-ui/react";
import {useContext} from "react";
import {TbUserCircle} from "react-icons/tb";
import {useNavigate} from "react-router-dom";
import {Tooltip} from "@/components/ui";
import {AuthContext} from "@/context";

interface ProfileIconProps {
    iconSize?: string
}

export function ProfileIcon({iconSize}: ProfileIconProps) {
    const {user, login: signIn, logout: signOut} = useContext(AuthContext)
    const navigate = useNavigate()

    const login = () => {
        signIn()
    }

    const logout = () => {
        signOut()
        navigate("/")
    }

    return (
        <Menu.Root variant="solid">
            <Menu.Trigger asChild>
                <Tooltip content="Profile" showArrow>
                    <IconButton variant="plain" size="lg" display={{base: "none", md: "flex"}}>
                        <TbUserCircle style={{width: iconSize, height: "auto"}}/>
                    </IconButton>
                </Tooltip>
            </Menu.Trigger>
            <Menu.Positioner>
                <Menu.Content>
                    {user ? (
                        <>
                            <Menu.Item value="profile" onClick={() => navigate("/profile")}>Profile</Menu.Item>
                            <Menu.Item value="logout" onClick={logout}>Logout</Menu.Item>
                        </>
                    ) : (
                        <Menu.Item value="profile" onClick={login}>Login</Menu.Item>
                    )}
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root>
    )
}