import { useState } from "react";
import { Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  material: string;
  price?: number;
  isSold?: boolean;
  isNew?: boolean;
  animationDelay?: number;
}

const ProductCard = ({
  id,
  image,
  title,
  material,
  price,
  isSold = false,
  isNew = false,
  animationDelay = 0,
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <article
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-champagne mb-4">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isSold && (
            <span className="bg-charcoal text-ivory text-[10px] font-sans font-medium tracking-wider uppercase px-3 py-1.5">
              Sold
            </span>
          )}
          {isNew && !isSold && (
            <span className="bg-gold text-primary-foreground text-[10px] font-sans font-medium tracking-wider uppercase px-3 py-1.5">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? "text-gold"
              : "text-muted-foreground opacity-0 group-hover:opacity-100"
          } hover:scale-110`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className="w-4 h-4"
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>

        {/* Quick View Overlay */}
        {!isSold && (
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500 flex items-end justify-center pb-6">
            <button className="bg-background text-foreground text-xs font-sans font-medium tracking-wide-luxury uppercase px-6 py-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-charcoal hover:text-ivory">
              Quick View
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="text-center">
        <h3 className="font-serif text-base md:text-lg font-medium text-foreground mb-1 line-clamp-1">
          {title}
        </h3>
        <p className="font-sans text-xs text-muted-foreground tracking-wide uppercase mb-2">
          {material}
        </p>
        {price && !isSold && (
          <p className="bg-black text-white text-xs font-sans font-medium tracking-wide-luxury uppercase px-6 py-3 transition-all duration-500">
            Rs/{price.toLocaleString()}
          </p>
        )}

        {isSold && (
          <p className="font-sans text-xs text-muted-foreground italic">
            Contact for Similar
          </p>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
