import { useMemo, useState } from "react";
import type { Product } from "../types/domain";

export interface FilterState {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  sortBy: "name" | "price" | "rating";
  sortOrder: "low-to-high" | "high-to-low";
}

export const useProductFilters = (
  products: Product[] | undefined,
  initialCategory?: string
) => {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: initialCategory || "all",
    minPrice: 0,
    maxPrice: 1000,
    sortBy: "name",
    sortOrder: "low-to-high",
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products
      .filter((product) => {
        if (
          filters.search &&
          !product.name.toLowerCase().includes(filters.search.toLowerCase())
        ) {
          return false;
        }
        if (
          filters.category !== "all" &&
          product.category !== filters.category
        ) {
          return false;
        }
        const price = parseFloat(product.price.replace("$", ""));
        if (filters.minPrice > 0 && price < filters.minPrice) {
          return false;
        }
        if (filters.maxPrice < 1000 && price > filters.maxPrice) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        let aValue: string | number;
        let bValue: string | number;

        switch (filters.sortBy) {
          case "price":
            aValue = parseFloat(a.price.replace("$", ""));
            bValue = parseFloat(b.price.replace("$", ""));
            break;
          case "rating":
            aValue = a.rating;
            bValue = b.rating;
            break;
          default:
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
        }

        if (filters.sortOrder === "low-to-high") {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
  }, [products, filters]);
  const updateFilter = (key: keyof FilterState, value: string | number) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "all",
      minPrice: 0,
      maxPrice: 1000,
      sortBy: "name",
      sortOrder: "low-to-high",
    });
  };

  return {
    filters,
    filteredProducts,
    updateFilter,
    clearFilters,
  };
};
