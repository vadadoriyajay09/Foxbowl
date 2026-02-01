import React, { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Routing } from "../shared/Routing";

interface CardProps {
  image?: string;
  name?: string;
  routing?: string;
  product?: any;
  price?: string;
  originalPrice?: string;
}

const Card: React.FC<CardProps> = ({image, name, routing, product, price, originalPrice}) => {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const navigate = useNavigate();

  // Get pricing from product or props
  const productPrice = price || product?.price || product?.discount_Price || "₹ 200";
  const productOriginalPrice = originalPrice || product?.originalPrice || product?.price || "₹ 250";

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsInWishlist(!isInWishlist);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Navigate to product details page instead of adding to cart directly
    if (routing) {
      navigate(routing);
    }
  };

  return (
    <div 
      onClick={() => navigate(routing || Routing.Products)} 
      className="bg-white cursor-pointer w-full flex flex-col rounded-lg border border-gray-200 shadow-sm hover:shadow-md mb-4 group transition-all duration-300 overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-square bg-gray-50 flex items-center justify-center p-4">
        <img
          src={image}
          alt={name || "Product"}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
          }}
        />
        
        {/* Heart Icon - Wishlist */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center transition-all duration-200 z-10 ${
            isInWishlist 
              ? "text-red-500" 
              : "text-gray-600 hover:text-red-500"
          }`}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isInWishlist ? (
            <FaHeart className="text-lg" />
          ) : (
            <FaRegHeart className="text-lg" />
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 text-base mb-3 line-clamp-2 min-h-[48px]">
          {name || "Product Name"}
        </h3>

        {/* Pricing */}
        <div className="flex items-center gap-3 mb-4">
          {productOriginalPrice && productOriginalPrice !== productPrice && (
            <span className="text-gray-400 line-through text-sm">
              {productOriginalPrice}
            </span>
          )}
          <span className="font-bold text-gray-900 text-lg">
            {productPrice}
          </span>
        </div>

        {/* Add to Cart Link */}
        <a
          href={routing || "#"}
          onClick={(e) => {
            e.preventDefault();
            if (routing) {
              navigate(routing);
            }
          }}
          className="text-gray-700 text-sm underline hover:text-primary transition-colors duration-200 self-start"
        >
          Add to cart
        </a>
      </div>
    </div>
  );
};

export default Card;

