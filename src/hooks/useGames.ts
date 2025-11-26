import {useQuery} from "@tanstack/react-query";
import {getAllGames} from "@/services";

export function useGames() {
    const getGames = useQuery({
        queryKey: ['games'],
        queryFn: getAllGames,
        staleTime: 1000 * 60 * 5
    })

    return {
        getGames
    }
}