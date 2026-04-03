import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { IBanner, IPaginatedResponse } from "../types";

export const useBanners = () => {
    return useQuery({
        queryKey: ['banners'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<IBanner>>( '/main/banners/');
            return data.results
        }


    })
}