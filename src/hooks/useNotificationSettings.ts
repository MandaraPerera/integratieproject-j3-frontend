import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {NotificationSettings} from "@/model";
import {api} from "@/services";


const BASE_URL = "/players/me/notifications";

export function useNotifications() {
    const queryClient = useQueryClient();

    const query = useQuery<NotificationSettings>({
        queryKey: ["notifications"],
        queryFn: async () => {
            const {data} = await api.get(BASE_URL);
            return data;
        },
    });

    const mutation = useMutation({
        mutationFn: async (newSettings: NotificationSettings) => {
            const {data} = await api.patch(`${BASE_URL}Update`, newSettings);
            return data;
        },
        onSuccess: (updatedData) => {
            queryClient.setQueryData(["notifications"], updatedData);
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        },
    });

    return {
        ...query,
        updateSettings: mutation.mutate,
        isUpdating: mutation.isPending
    };
}