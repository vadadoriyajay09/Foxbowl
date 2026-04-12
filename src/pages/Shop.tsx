import { useState, useEffect } from "react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";

export function Shop() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Premium", "Combos"];

  const filteredProducts = products.filter(product => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Combos") return product.id.includes("combo");
    if (activeFilter === "Premium") return !product.id.includes("combo");
    return true;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen font-['Inter',sans-serif] relative overflow-hidden">
      <Navbar />
      <main className="pt-32 pb-24">
        <section className="relative w-full py-10" data-section="shop-section">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div className="max-w-2xl">
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-primary font-bold tracking-widest uppercase text-sm mb-3"
                >
                  Our Collection
                </motion.p>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-['Lexend'] text-stone-800 text-5xl md:text-6xl font-bold leading-tight"
                >
                  Shop Premium Makhana
                </motion.h1>
              </div>

              {/* Filter UI Placeholder */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="hidden lg:flex bg-white rounded-full p-1.5 shadow-[0_4px_16px_rgb(0,0,0,0.04)] border border-stone-100">
                  {filters.map(f => (
                    <button 
                      key={f}
                      onClick={() => setActiveFilter(f)}
                      className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                        activeFilter === f 
                        ? 'bg-primary text-white shadow-md' 
                        : 'text-stone-500 hover:text-stone-900 hover:bg-orange-50'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                
                <button className="flex items-center gap-2 bg-white border border-stone-200 text-stone-700 px-5 py-3 rounded-full hover:bg-orange-50 hover:text-primary hover:border-primary/30 transition-all font-semibold text-sm shadow-[0_2px_8px_rgb(0,0,0,0.04)]">
                  <SlidersHorizontal size={18} />
                  <span className="hidden sm:inline">Sort Option</span>
                </button>
              </motion.div>
            </div>

            {/* Mobile Filter Scroll */}
            <div className="flex lg:hidden overflow-x-auto pb-6 mb-4 -mx-6 px-6 gap-3 no-scrollbar">
              {filters.map(f => (
                <button 
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                    activeFilter === f 
                    ? 'bg-primary text-white' 
                    : 'bg-white border border-stone-200 text-stone-600'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            
            {/* Product Grid - Staggered entrance */}
            <motion.div 
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
                  }}
                  className="flex justify-center"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
