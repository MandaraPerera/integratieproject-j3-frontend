import {
    IconButton,
    PopoverRoot,
    PopoverTrigger,
    PopoverContent,
    PopoverPositioner
} from "@chakra-ui/react"
import {TbBell} from "react-icons/tb"
import {NotificationList} from "@/components/notification/NotificationList"

interface NotificationDropdownProps {
    iconSize?: string
}

export function NotificationDropdown({iconSize}: NotificationDropdownProps) {
    return (
        <PopoverRoot>
            <PopoverTrigger asChild>
                <IconButton variant="plain" size="lg">
                    <TbBell style={{width: iconSize, height: "auto"}}/>
                </IconButton>
            </PopoverTrigger>

            <PopoverPositioner>
                <PopoverContent
                    w="400px"
                    maxH="500px"
                    overflowY="auto"
                    p={3}
                >
                    <NotificationList/>
                </PopoverContent>
            </PopoverPositioner>
        </PopoverRoot>
    )
}
