import {Button, Text, VStack} from "@chakra-ui/react";
import {useContext, useState} from "react";
import {ProfileEditDialog} from "@/components/profile";
import {NotificationSettingsDialog} from "@/components/profile/NotificationSettingDIalog.tsx";
import {AuthContext} from "@/context";
import type {Player, RoleType} from "@/model";

interface ProfileUtilProps {
    player: Player
}

export function ProfileUtil({player}: ProfileUtilProps) {
    const {accountManagement, logout, user} = useContext(AuthContext)
    const [open, setOpen] = useState<boolean>(false)
    const [openNotifications, setOpenNotifications] = useState<boolean>(false)
    const isModerator = user?.roles.includes("moderator" as RoleType)

    return (
        <>
            <VStack px={6} py={4} align="start" bg="bg.profileCard" rounded="md"
                    border="1px solid" borderColor="border.profileCard">
                {isModerator && (
                    <Text
                        fontSize="xs"
                        fontWeight="bold"
                        color="purple.400"
                        textTransform="uppercase"
                    >
                        Moderator
                    </Text>
                )}
                <Button w="100%" rounded="full" onClick={accountManagement}
                        colorPalette="purple" variant="surface">
                    Edit account
                </Button>
                <Text fontSize="sm" mb={6}>Name, Email</Text>

                <Button w="100%" rounded="full" colorPalette="purple" variant="surface"
                        onClick={() => setOpen(true)}>
                    Edit platform data
                </Button>
                <Text fontSize="sm">Birthdate, Country, Gender</Text>
                <Button
                    w="100%"
                    rounded="full"
                    colorPalette="purple"
                    variant="surface"
                    onClick={() => setOpenNotifications(true)}
                >
                    Notification settings
                </Button>
                <Text fontSize="sm">In-game Notifications</Text>
                <Button w="100%" rounded="full" mt={8} alignSelf="center" onClick={logout}
                        colorPalette="purple">
                    Logout
                </Button>
            </VStack>
            <ProfileEditDialog open={open} setOpen={setOpen} player={player}/>
            <NotificationSettingsDialog
                open={openNotifications}
                setOpen={setOpenNotifications}
            />
        </>
    )
}