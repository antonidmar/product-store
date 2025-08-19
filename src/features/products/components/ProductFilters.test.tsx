import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@/test/test-utils";
import type { FilterState } from "@/features/products/hooks/useProductFilters";
import { ProductFilters } from "./ProductFilters";

const mockFilters: FilterState = {
  search: "",
  category: "all",
  minPrice: 0,
  maxPrice: 1000,
  sortBy: "name",
  sortOrder: "low-to-high",
};

const mockActiveFilters: FilterState = {
  search: "",
  category: "electronics",
  minPrice: 0,
  maxPrice: 1000,
  sortBy: "name",
  sortOrder: "low-to-high",
};

const mockOnFilterChange = vi.fn();
const mockOnClearFilters = vi.fn();
const mockCategories = ["electronics", "clothing", "books"];

describe("ProductFilters", () => {
  it("renders search input", () => {
    render(
      <ProductFilters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        onClearFilters={mockOnClearFilters}
        categories={mockCategories}
      />
    );

    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });

  it("calls onFilterChange when search input changes", () => {
    render(
      <ProductFilters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        onClearFilters={mockOnClearFilters}
        categories={mockCategories}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search products...");
    fireEvent.change(searchInput, { target: { value: "test" } });

    expect(mockOnFilterChange).toHaveBeenCalledWith("search", "test");
  });

  it("shows advanced filters when toggle button is clicked", () => {
    render(
      <ProductFilters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        onClearFilters={mockOnClearFilters}
        categories={mockCategories}
      />
    );

    const toggleButton = screen.getByText("Show Filters");
    fireEvent.click(toggleButton);

    expect(screen.getByText("Advanced Filters")).toBeInTheDocument();
    expect(screen.getByText("Category")).toBeInTheDocument();
    expect(screen.getByText("Price Range")).toBeInTheDocument();
  });

  it("calls onClearFilters when clear filters button is clicked", () => {
    render(
      <ProductFilters
        filters={mockActiveFilters}
        onFilterChange={mockOnFilterChange}
        onClearFilters={mockOnClearFilters}
        categories={mockCategories}
      />
    );

    const clearButton = screen.getByText("Clear Filters");
    fireEvent.click(clearButton);

    expect(mockOnClearFilters).toHaveBeenCalled();
  });
});
