import { useQuery } from "@tanstack/react-query";
import { $api } from "../api/axioisIntance";
import type { ICategories, IPaginatedResponse } from "../types";

export const useCategories= () => {
    return useQuery({
        queryKey: ['categories'],
        queryFn: async () => {
            const {data} = await $api.get<IPaginatedResponse<ICategories>>( '/main/categories/');
            return data.results
        }


    })
}