import { motion } from "motion/react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

export function Favorites() {
  return (
    <section className="bg-[#fbf2e7] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Lexend'] text-[#a4481b] text-5xl md:text-[80px] font-semibold leading-tight mb-4"
          >
            Customer Favorites
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="font-['Golos_Text'] text-[#8c8379] text-lg max-w-2xl mx-auto"
          >
            Explore Our Selections
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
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
      </div>
    </section>
  );
}
