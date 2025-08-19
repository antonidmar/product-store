import { createRoute, createRootRoute } from "@tanstack/react-router";
import { ProductList } from "../features/products/components/ProductList";
import { ProductDetails } from "../features/products/components/ProductDetails";
import { RootLayout } from "@/components/RootLayout";

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: ProductList,
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || undefined,
  }),
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$productId",
  component: ProductDetails,
});

export const routeTree = rootRoute.addChildren([indexRoute, productRoute]);
