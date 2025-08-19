import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@/test/test-utils";
import { ProductCard } from "./ProductCard";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <button {...props} type="button">
      {children}
    </button>
  ),
  useParams: vi.fn(() => ({})),
  useRouter: vi.fn(() => ({})),
  useRouterState: vi.fn(() => ({})),
  useLinkProps: vi.fn(() => ({})),
}));

const mockProduct = {
  id: "1",
  name: "Test Product",
  price: "$19.99",
  description: "A test product description",
  category: "electronics",
  imageUrl: "https://example.com/image.jpg",
  rating: 4.5,
  reviewCount: 100,
};

describe("ProductCard", () => {
  it("renders product information correctly", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$19.99")).toBeInTheDocument();
    expect(screen.getByText("electronics")).toBeInTheDocument();
    expect(screen.getByText("A test product description")).toBeInTheDocument();
    expect(screen.getByText("4.5 (100 reviews)")).toBeInTheDocument();
  });

  it("renders product image with correct alt text", () => {
    render(<ProductCard product={mockProduct} />);

    const image = screen.getByAltText("Test Product");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("renders view details button", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("View Details")).toBeInTheDocument();
  });
});
