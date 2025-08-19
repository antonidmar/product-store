import type { ApiProduct } from "../types/api";
import type { Product } from "../types/domain";

export const transformApiProductToDomainProduct = (
  apiProduct: ApiProduct
): Product => ({
  id: apiProduct.id.toString(),
  name: apiProduct.title,
  price: `$${apiProduct.price.toFixed(2)}`,
  description: apiProduct.description,
  category: apiProduct.category,
  imageUrl: apiProduct.image,
  rating: apiProduct.rating.rate,
  reviewCount: apiProduct.rating.count,
});

export const transformApiProductsToDomainProducts = (
  apiProducts: ApiProduct[]
): Product[] => apiProducts.map(transformApiProductToDomainProduct);
