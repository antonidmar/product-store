import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Product } from "../types/domain";
import { useCartStore } from "@/store/cartStore";

interface ProductDetailsContentProps {
  product: Product;
}

export const ProductDetailsContent = ({
  product,
}: ProductDetailsContentProps) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-card rounded-xs p-2">
      <div className="space-y-4">
        <div className=" p-8 flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-96 object-contain"
          />
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <Badge variant="outline" className="mb-3 capitalize">
            {product.category}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-3xl font-bold">{product.price}</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            <span className="text-yellow-500 text-xl mr-2">★</span>
            <span className="font-semibold text-gray-900">
              {product.rating}
            </span>
            <span className="text-gray-500 ml-1">
              ({product.reviewCount} reviews)
            </span>
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Description
          </h3>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>
        <div className="space-y-3 pt-4">
          <Button
            size="lg"
            variant="secondary"
            className="w-full"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
        <div className="p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Product Details</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Category:</span>
              <span className="capitalize">{product.category}</span>
            </div>
            <div className="flex justify-between">
              <span>Rating:</span>
              <span>{product.rating} / 5</span>
            </div>
            <div className="flex justify-between">
              <span>Reviews:</span>
              <span>{product.reviewCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
