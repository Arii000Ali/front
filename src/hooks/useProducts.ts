import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { IProduct, IPaginatedResponse } from "../types";

export const useProducts = () => {
    return useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<IProduct>>( '/products/items/');
            return data.results;
        }
    })
}