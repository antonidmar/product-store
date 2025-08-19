import type { ApiProduct } from "../types/api";

const API_BASE_URL = "https://fakestoreapi.com";

class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const productApi = {
  async getProducts(): Promise<ApiProduct[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);

      if (!response.ok) {
        throw new ApiError(`HTTP ${response.status}: ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError("Network error: Failed to fetch products");
    }
  },
  async getProduct(id: string): Promise<ApiProduct> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);

      if (!response.ok) {
        throw new ApiError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status
        );
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError("Network error: Failed to fetch product");
    }
  },
};
