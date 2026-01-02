import {DataList} from "@chakra-ui/react";
import type {Player} from "@/model";
import {formatCountry, formatGender} from "@/utils";

interface ProfileDataProps {
    player: Player
}

export function ProfileData({player}: ProfileDataProps) {
    return (
        <DataList.Root orientation="horizontal" size="md" bg="bg.profileCard" p={4} rounded="md"
                       border="1px solid" borderColor="border.profileCard">
            <DataList.Item>
                <DataList.ItemLabel>Email</DataList.ItemLabel>
                <DataList.ItemValue>{player.email}</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Birthdate</DataList.ItemLabel>
                <DataList.ItemValue>{player.birthDate ? player.birthDate : "None"}</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Country</DataList.ItemLabel>
                <DataList.ItemValue>{player.country ? formatCountry(player.country) : "None"}</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Gender</DataList.ItemLabel>
                <DataList.ItemValue>{player.gender ? formatGender(player.gender) : "None"}</DataList.ItemValue>
            </DataList.Item>
        </DataList.Root>
    )
}