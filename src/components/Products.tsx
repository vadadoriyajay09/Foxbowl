import { products } from "../data/products";
import { ProductCard } from "./ProductCard";
import { motion } from "motion/react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export function Products() {
  // Only show first 3 for the featured section on landing page
  const featuredProducts = products.slice(0, 3);

  return (
    <section className="relative w-full py-24 md:py-32 bg-transparent" data-section="products-section">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-widest uppercase text-sm mb-3"
            >
              Top Picks
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-['Lexend'] text-stone-800 text-4xl md:text-6xl font-bold leading-tight"
            >
              Trending Right Now
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <Link href="/shop">
              <button className="flex items-center gap-2 bg-orange-50 text-primary border border-primary/20 px-6 py-3.5 rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-sm font-bold text-sm group">
                Shop Entire Collection
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
        
        {/* Product Grid - Staggered */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } }
              }}
              className="flex justify-center h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
