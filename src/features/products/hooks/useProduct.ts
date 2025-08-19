import { useQuery } from "@tanstack/react-query";
import { productApi } from "../services/productApi";
import { transformApiProductToDomainProduct } from "../services/transformers";

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const apiProduct = await productApi.getProduct(id);
      return transformApiProductToDomainProduct(apiProduct);
    },
    enabled: !!id,
    placeholderData: (previousData) => previousData,
    staleTime: 300000,
    gcTime: 600000,
    retry: 3,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    refetchOnMount: false,
  });
};
