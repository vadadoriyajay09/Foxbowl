import { Link } from "wouter";
import { Product } from "../data/products";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  btnText: string;
}

export function ProductCard({ product, btnText }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`relative flex flex-col items-center p-6 rounded-[20px] ${product.bgColor} shadow-lg w-full max-w-[350px] mx-auto min-h-[450px] overflow-hidden`}
    >
      {/* Brand Label Top Left */}
      <div className="absolute top-6 left-6 bg-[#1f683e] text-white text-[10px] px-2 py-1 font-bold rounded z-10">
        FOX BOWL
      </div>

      {/* Product Image */}
      <div className="flex-1 flex items-center justify-center w-full mb-6 mt-8">
        <div className="w-56 h-56 relative drop-shadow-xl">
           <motion.img 
             whileHover={{ scale: 1.05 }}
             transition={{ duration: 0.4 }}
             src={product.image} 
             alt={product.name} 
             className="w-full h-full object-cover rounded-full border-4 border-white/50 shadow-md"
           />
        </div>
      </div>

      {/* Content */}
      <div className="text-center w-full flex flex-col items-center gap-2 mb-4 relative z-10">
        <h3 className="font-['Lexend'] text-[#462d1d] text-2xl font-medium">
          {product.name}
        </h3>
        
        <div className="flex flex-col items-center">
          <span className="font-['Golos_Text'] text-[#8c8379] text-sm font-medium">
            {product.subtitle}
          </span>
        </div>
      </div>

      {/* Button */}
      <Link href={`/product/${product.id}`}>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#1f683e] hover:bg-[#164d2e] text-white font-medium text-sm px-8 py-3 rounded-full transition-colors mt-auto shadow-md"
        >
          {btnText}
        </motion.button>
      </Link>
    </motion.div>
  );
}
