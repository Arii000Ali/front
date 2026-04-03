import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { ICollections, IPaginatedResponse } from "../types";

export const useCollections = () => {
    return useQuery({
        queryKey: ['collections'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<ICollections>>( '/main/collections/');
            return data.results
        }


    })
}