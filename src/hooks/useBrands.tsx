import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { IBrands, IPaginatedResponse } from "../types";

export const useBrands = () => {
    return useQuery({
        queryKey: ['brands'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<IBrands>>( '/main/brands/');
            return data.results;
        }
    })
}