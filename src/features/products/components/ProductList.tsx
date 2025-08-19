import { useProducts } from "../hooks/useProducts";
import { ProductSkeleton } from "./SkeletonLoader";
import { ProductError } from "./ProductError";
import { ProductCard } from "./ProductCard";
import { useProductFilters } from "../hooks/useProductFilters";
import { useMemo } from "react";
import { ProductFilters } from "./ProductFilters";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/appStore";
import { Pagination } from "@/components/Pagination";

export const ProductList = () => {
  const { data: products, isLoading, error } = useProducts();
  const { currentCategory, currentPage, setCategory, setPage } = useAppStore();
  const { filters, filteredProducts, updateFilter, clearFilters } =
    useProductFilters(products, currentCategory || "all");

  const categories = useMemo(() => {
    if (!products) return [];
    return [...new Set(products.map((p) => p.category))].sort();
  }, [products]);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handleFilterChange = (
    key: keyof typeof filters,
    value: string | number
  ) => {
    if (key === "category") {
      setCategory(value === "all" ? null : (value as string));
    }
    updateFilter(key, value);
  };

  if (currentCategory && currentCategory !== filters.category) {
    updateFilter("category", currentCategory);
  } else if (!currentCategory && filters.category !== "all") {
    updateFilter("category", "all");
  }

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <ProductSkeleton />
      </div>
    );
  }

  if (error) {
    return <ProductError message={error.message} />;
  }

  if (!products || products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <ProductFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={() => {
          clearFilters();
          setCategory(null);
        }}
        categories={categories}
      />
      <div className="mb-4 text-muted-foreground">
        Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)}{" "}
        of {filteredProducts.length} products
        {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
      </div>
      {currentProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No products match your filters
          </p>
          <Button variant="outline" onClick={clearFilters} className="mt-2">
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};
