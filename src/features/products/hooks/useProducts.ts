import { useQuery } from "@tanstack/react-query";
import { productApi } from "../services/productApi";
import { transformApiProductsToDomainProducts } from "../services/transformers";

export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const apiProducts = await productApi.getProducts();
      return transformApiProductsToDomainProducts(apiProducts);
    },
  });
};
