import { products } from "../data/products";
import { ProductCard } from "./ProductCard";
import { motion } from "motion/react";

export function Products() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-[#fbf2e7]" id="products-section">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-['Lexend'] text-[#a4481b] text-5xl md:text-[80px] font-semibold leading-tight mb-4"
        >
          Our Products
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-['Golos_Text'] text-[#8c8379] text-lg max-w-2xl mx-auto"
        >
          Discover our range of healthy and delicious makhana snacks
        </motion.p>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="w-full flex justify-center"
          >
            <ProductCard 
              product={product} 
              btnText="View Details"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
