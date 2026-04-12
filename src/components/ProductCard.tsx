import { Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="block relative mt-[100px] mb-8">
      <motion.div
        whileHover={{ y: -8 }}
        className="group relative flex flex-col items-center cursor-pointer bg-white rounded-[40px] px-6 pb-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border-2 border-stone-200 hover:border-[#FF7A00] hover:shadow-[0_20px_50px_-12px_rgba(255,122,0,0.15)] transition-all duration-500 w-full"
      >
        {/* Floating Product Image (Using negative margin prevents overlapping text) */}
        <div className="w-56 h-56 z-20 mt-[-80px] mb-6 transition-transform duration-500 group-hover:scale-110">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>

        {/* Content Container */}
        <div className="flex flex-col items-center w-full relative z-10 text-center">

          {/* Title */}
          <h3 className="font-['Lexend'] text-stone-800 text-xl font-extrabold mb-1.5 px-2 leading-tight group-hover:text-[#FF7A00] transition-colors duration-300">
            {product.name}
          </h3>

          {/* Subtitle / Description */}
          {product.highlight && (
            <p className="text-stone-500 text-xs font-medium mb-3 px-4 leading-relaxed">
              {product.highlight}
            </p>
          )}

          {/* Specs Layout (e.g. Size / Weight) */}
          <div className="flex items-center gap-4 text-[10px] font-bold text-stone-400 mb-4 tracking-wider uppercase">
            {product.weight && (
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
                {product.weight}
              </span>
            )}
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
              Organic
            </span>
          </div>

          {/* Rating Stars - Small and perfectly centered */}
          <div className="flex items-center gap-0.5 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} fill="#FF7A00" className="text-[#FF7A00]" size={14} />
            ))}
          </div>

          {/* Pillow CTA Button (Replacing Add to Cart) border-style like the reference */}
          <div className="mt-auto">
            <button className="bg-transparent border-2 border-[#FF7A00] text-[#FF7A00] group-hover:bg-gradient-to-r group-hover:from-[#FF7A00] group-hover:to-[#FF5A00] group-hover:text-white px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm group-hover:shadow-[0_8px_20px_rgba(255,122,0,0.3)] transition-all duration-300 transform group-hover:-translate-y-1">
              View Details
            </button>
          </div>

        </div>

      </motion.div>
    </Link>
  );
}
