import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const discountedPrice = product.studentDiscount
    ? product.price - (product.price * product.studentDiscount) / 100
    : product.price;

  return (
    <Card className="group overflow-hidden hover-lift border-border/50">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.studentDiscount && (
          <Badge className="absolute top-2 right-2 bg-warning text-warning-foreground animate-bounce-in">
            -{product.studentDiscount}% Student
          </Badge>
        )}
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-foreground">{product.name}</h3>
        <div className="flex items-baseline space-x-2">
          {product.studentDiscount ? (
            <>
              <span className="text-2xl font-bold text-primary">
                Rs. {discountedPrice}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                Rs. {product.price}
              </span>
            </>
          ) : (
            <span className="text-2xl font-bold text-primary">
              Rs. {product.price}
            </span>
          )}
          <span className="text-sm text-muted-foreground">/ {product.unit}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gradient-primary hover:opacity-90 transition-opacity"
          onClick={onAddToCart}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
