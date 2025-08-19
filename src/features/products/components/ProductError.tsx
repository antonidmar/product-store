import { Card, CardContent } from "@/components/ui/card";

interface ProductErrorProps {
  message: string;
}

export const ProductError = ({ message }: ProductErrorProps) => (
  <Card className="border-destructive">
    <CardContent className="pt-6">
      <p className="text-destructive">Error loading products: {message}</p>
    </CardContent>
  </Card>
);
