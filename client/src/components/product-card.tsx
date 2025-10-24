import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, ShoppingCart, Battery } from "lucide-react";
import { type Product, safeGetSpecs } from "@shared/schema";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  product: Product;
  showBestSeller?: boolean;
}

export default function ProductCard({ product, showBestSeller = false }: ProductCardProps) {
  const { toast } = useToast();
  const { setItemCount } = useCart();
  const queryClient = useQueryClient();

  const { data: cartItems } = useQuery({
    queryKey: ["/api/cart"],
  });

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      return apiRequest("POST", "/api/cart", { productId, quantity: 1 });
    },
    onSuccess: () => {
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      // Update cart count
      if (cartItems && Array.isArray(cartItems)) {
        setItemCount(cartItems.length + 1);
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const specs = safeGetSpecs(product);

  return (
    <Card className="card-hover overflow-hidden border-2 border-transparent hover:border-tigon-red h-full flex flex-col">
      <div className="relative">
        <img 
          src="/attached_assets/TIGON BATTERIES TRANS BG_1755534409586.png" 
          alt={product.altText}
          className="w-full h-40 sm:h-48 object-contain bg-gray-50" 
          data-testid={`img-product-${product.id}`}
        />
        {showBestSeller && (
          <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-tigon-blue text-white text-xs sm:text-sm">
            Best Seller
          </Badge>
        )}
        <Badge className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-white/90 text-gray-900 text-xs sm:text-sm">
          {specs.voltage}V {specs.ampHours}Ah
        </Badge>
      </div>
      
      <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2" data-testid={`text-product-name-${product.id}`}>{product.name}</h3>
        <p className="text-sm sm:text-base text-gray-600 mb-3">{product.technology}</p>
        
        <div className="mb-4 space-y-1">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Voltage:</span>
            <span>{specs.voltage}V</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Capacity:</span>
            <span>{specs.ampHours}Ah</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Lifespan:</span>
            <span>{specs.lifespan}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 mt-auto">
          <div className="text-xl sm:text-2xl font-bold text-tigon-red" data-testid={`text-price-${product.id}`}>
            {product.price === "Call for Pricing" ? (
              <span className="text-base sm:text-lg">Call for Pricing</span>
            ) : (
              `$${product.price}`
            )}
          </div>
          <Badge variant={product.inStock ? "default" : "destructive"} className="bg-tigon-blue text-xs sm:text-sm">
            {product.inStock ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>

        <div className="space-y-2">
          <Button 
            className="w-full bg-tigon-blue text-white hover:bg-blue-700 min-h-[44px] sm:min-h-[48px] text-sm sm:text-base"
            onClick={() => addToCartMutation.mutate(product.id)}
            disabled={!product.inStock || addToCartMutation.isPending || product.price === "Call for Pricing"}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">
              {product.price === "Call for Pricing" ? "Call for Quote" : 
               addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
            </span>
          </Button>
          <div className="flex gap-2">
            <Link href={`/product/${product.id}`} className="flex-1">
              <Button 
                variant="outline" 
                className="w-full px-2 sm:px-3 py-2 min-h-[44px] text-xs sm:text-sm"
                data-testid={`button-view-details-${product.id}`}
              >
                <span className="truncate">View Details</span>
              </Button>
            </Link>
            <a href="tel:1-844-888-7732" className="flex-1">
              <Button 
                variant="outline" 
                className="w-full border-tigon-red text-tigon-red hover:bg-tigon-red hover:text-white px-2 sm:px-3 py-2 min-h-[44px] text-xs sm:text-sm"
                data-testid={`button-call-expert-${product.id}`}
              >
                <Phone className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="truncate">Call</span>
              </Button>
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
