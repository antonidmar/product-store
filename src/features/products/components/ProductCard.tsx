import { Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { Product } from "../types/domain";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to="/product/$productId" params={{ productId: product.id }}>
      <Card
        className="group hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-[1.05] relative overflow-hidden"
        role="article"
      >
        <CardHeader className="px-4">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-40 object-contain"
          />
        </CardHeader>
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 h-14">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex justify-between items-center mb-3">
            <span className="text-lg font-bold">{product.price}</span>
            <Badge variant="outline" className="capitalize">
              {product.category}
            </Badge>
          </div>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1 text-sm text-muted-foreground">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
