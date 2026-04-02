import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviews: number;
    image: string;
    category: string;
    description?: string;
    isTrending?: boolean;
  };
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <div className={cn("group relative flex flex-col gap-4", className)}>
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-900">
        <Link to={`/product/${product.id}`} className="absolute inset-0 z-10">
          <span className="sr-only">View {product.name}</span>
        </Link>
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute left-3 top-3 z-20 bg-white px-2 py-1 text-xs font-bold uppercase tracking-wider text-black">
            Sale
          </div>
        )}

        <button className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black">
          <Heart className="h-4 w-4" />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
          <button className="flex w-full items-center justify-center gap-2 bg-white px-4 py-3 text-sm font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <ShoppingBag className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{product.category}</p>
          <div className="flex items-center gap-1 text-zinc-400">
            <Star className="h-3 w-3 fill-current text-yellow-500" />
            <span className="text-xs">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-medium text-white line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-zinc-500 line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
