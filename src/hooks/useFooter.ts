import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { IFooter, IPaginatedResponse } from "../types";

export const useFooter = () => {
    return useQuery({
        queryKey: ['footer'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<IFooter>>( '/main/footer/');
            return data.results
        }


    })
}