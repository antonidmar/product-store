import { useParams, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useProduct } from "../hooks/useProduct";
import { ProductDetailsContent } from "./ProductDetailsContent";

import { ProductError } from "./ProductError";
import { useAppStore } from "@/store/appStore";

export const ProductDetails = () => {
  const { productId } = useParams({ from: "/product/$productId" });
  const { data: product, error } = useProduct(productId);
  const { currentCategory } = useAppStore();

  if (error) return <ProductError message={error.message} />;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <Button variant="outline" asChild className="mb-6">
        <Link to="/" search={{ category: currentCategory ?? undefined }}>
          ← Back to Products
        </Link>
      </Button>

      {product && <ProductDetailsContent product={product} />}
    </div>
  );
};
