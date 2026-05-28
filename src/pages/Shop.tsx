import { useState, useEffect } from "react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import {Users, BadgeCheck, ChevronLeft, ChevronRight,Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import User1 from "../assets/user_image/user1.png"
import user2 from "../assets/user_image/user2.png"
import user3 from "../assets/user_image/user3.png"
import user4 from "../assets/user_image/user4.png"
import user5 from "../assets/user_image/user5.png"




export function Shop() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Premium", "Combos"];
    const [currentReview, setCurrentReview] = useState(0);
    const [isReviewAutoScrollPaused, setIsReviewAutoScrollPaused] = useState(false);
    const [visibleCards, setVisibleCards] = useState(3);
    
  
    const customerReviews = [
      {
        name: "Priya Sharma",
        rating: 5,
        text: "Amazing taste and very crunchy. Perfect healthy snack for daily munching.",
        image: User1,
      },
      {
        name: "Rohit Verma",
        rating: 5,
        text: "Cheesy flavor is so good and not oily at all. Will definitely buy again.",
        image: user2,
      },
      {
        name: "Anjali Mehta",
        rating: 4.5,
        text: "Very tasty and fresh. Great option for kids and adults both.",
        image: user3,
      },
      {
        name: "Vikas Singh",
        rating: 5,
        text: "Super crunchy and light. Perfect with evening tea.",
        image: user4,
      },
    ];
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  useEffect(() => {
    if (isReviewAutoScrollPaused) return;

    const intervalId = window.setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % customerReviews.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [customerReviews.length, isReviewAutoScrollPaused]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % customerReviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + customerReviews.length) % customerReviews.length);
  };

  const visibleReviews = Array.from({ length: visibleCards }, (_, i) => {
    return customerReviews[(currentReview + i) % customerReviews.length];
  });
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
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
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

                {/* Customer Reviews */}
        <section className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="bg-white/85 backdrop-blur-md rounded-[32px] sm:rounded-[40px] border border-orange-100 shadow-[0_12px_40px_rgb(0,0,0,0.04)] p-6 sm:p-10 md:p-12"
          >
            <h2 className="text-center font-['Lexend'] text-2xl sm:text-3xl font-bold text-stone-800 mb-8 sm:mb-10">
              Customer Reviews
            </h2>

            <div className="mb-8 relative">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={prevReview}
                  onMouseEnter={() => setIsReviewAutoScrollPaused(true)}
                  onMouseLeave={() => setIsReviewAutoScrollPaused(false)}
                  className="w-10 h-10 absolute top-1/2 -left-11 -translate-y-1/2 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-50 transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextReview}
                  onMouseEnter={() => setIsReviewAutoScrollPaused(true)}
                  onMouseLeave={() => setIsReviewAutoScrollPaused(false)}
                  className="w-10 h-10 absolute top-1/2 -right-11 -translate-y-1/2 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-50 transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                  className={`grid gap-4 ${visibleCards === 1 ? "grid-cols-1" : visibleCards === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}
                >
                  {visibleReviews.map((review, idx) => (
                    <div key={`${review.name}-${idx}`} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={review.image}
                          alt={review.name}
                          className="w-14 h-14 rounded-full object-cover border border-stone-200"
                          loading="lazy"
                        />
                        <p className="font-bold text-stone-800">{review.name}</p>
                      </div>
                      <div className="flex items-center gap-1 text-[#FF7A00] mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            fill="currentColor"
                            size={16}
                            className={i < Math.floor(review.rating) ? "opacity-100" : "opacity-30"}
                          />
                        ))}
                        <span className="ml-2 text-xs font-semibold text-stone-500">{review.rating}/5</span>
                      </div>
                      <p className="text-stone-600 text-sm leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-2 mt-4">
                {customerReviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentReview(index)}
                    className={`h-2.5 rounded-full transition-all ${index === currentReview ? "w-6 bg-primary" : "w-2.5 bg-stone-300 hover:bg-stone-400"}`}
                    aria-label={`Go to review ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 bg-gradient-to-r from-[#3a2314] to-[#5a341f] text-white rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <Star className="text-[#f7c59b]" fill="currentColor" size={22} />
                <div>
                  <p className="font-bold leading-tight">4.8 out of 5</p>
                  <p className="text-xs text-orange-100">Overall Ratings</p>
                </div>
              </div>
              <div className="flex items-center gap-3 justify-center">
                <Users className="text-[#f7c59b]" size={22} />
                <div>
                  <p className="font-bold leading-tight">1000+ Happy Customers</p>
                  <p className="text-xs text-orange-100">Loved by snackers</p>
                </div>
              </div>
              <div className="flex items-center gap-3 justify-center sm:justify-end">
                <BadgeCheck className="text-[#f7c59b]" size={22} />
                <div>
                  <p className="font-bold leading-tight">Quality You Can Trust</p>
                  <p className="text-xs text-orange-100">Healthy & Crunchy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
