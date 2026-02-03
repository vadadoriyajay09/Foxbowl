import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// @ts-ignore - Vite handles image imports at runtime
import product1 from "../assets/product/1.jpg";
// @ts-ignore
import product2 from "../assets/product/2.jpg";
// @ts-ignore
import product3 from "../assets/product/3.jpg";
// @ts-ignore
import product4 from "../assets/product/4.jpg";
// @ts-ignore
import product5 from "../assets/product/5.jpg";
// @ts-ignore
import product6 from "../assets/product/6.jpg";
// @ts-ignore
import product7 from "../assets/product/7.jpg";
// @ts-ignore
import heroVideo from "../assets/file.mp4";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  tagline?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: product1,
    title: "Crunchy Goodness",
    subtitle: "Premium Roasted Makhana",
    description: "Discover the finest selection of roasted makhana, crafted with authentic spices for a guilt-free snacking experience.",
    tagline: "हर दाने में माँ का प्यार"
  },
  {
    id: 2,
    image: product2,
    title: "100% Organic",
    subtitle: "Nature's Perfect Snack",
    description: "Handpicked from the finest farms, ensuring only the best quality reaches your table. No artificial preservatives.",
  },
  {
    id: 3,
    image: product3,
    title: "Healthy & Delicious",
    subtitle: "Your Wellness Journey Starts Here",
    description: "Rich in protein and fiber, low in calories. The perfect snack for your active lifestyle.",
  },
  {
    id: 4,
    image: product4,
    title: "Traditional Taste",
    subtitle: "Authentic Flavors",
    description: "Slow-roasted to perfection with Himalayan Pink Salt, bringing out the natural nutty flavor.",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10 seconds
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Floating Makhana Decorative Elements */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Floating makhana item 1 */}
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 md:w-20 md:h-20 opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img src={product5} alt="Floating Makhana" className="w-full h-full object-cover rounded-full" />
        </motion.div>

        {/* Floating makhana item 2 */}
        <motion.div
          className="absolute top-40 right-20 w-12 h-12 md:w-16 md:h-16 opacity-15"
          animate={{
            y: [0, 15, 0],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <img src={product6} alt="Floating Makhana" className="w-full h-full object-cover rounded-full" />
        </motion.div>

        {/* Floating makhana item 3 */}
        <motion.div
          className="absolute bottom-32 left-20 w-14 h-14 md:w-18 md:h-18 opacity-18"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <img src={product7} alt="Floating Makhana" className="w-full h-full object-cover rounded-full" />
        </motion.div>

        {/* Floating makhana item 4 */}
        <motion.div
          className="absolute bottom-20 right-10 w-10 h-10 md:w-14 md:h-14 opacity-12"
          animate={{
            y: [0, 18, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        >
          <img src={product4} alt="Floating Makhana" className="w-full h-full object-cover rounded-full" />
        </motion.div>

        {/* Floating makhana item 5 - Top center */}
        <motion.div
          className="absolute top-10 left-1/2 transform -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 opacity-10"
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
        >
          <img src={product2} alt="Floating Makhana" className="w-full h-full object-cover rounded-full" />
        </motion.div>
      </div>

      {/* Slider Container */}
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Background Video (only on first slide) or Image */}
            <div className="absolute inset-0 z-0">
              {currentSlide === 0 ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center"
                >
                  <source src={heroVideo} type="video/mp4" />
                  {/* Fallback to image if video doesn't load */}
                  <motion.img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover object-center"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </video>
              ) : (
                <motion.img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-cover object-center"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              )}
              {/* Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-4xl mx-auto"
              >
                {/* Tagline */}
                {slides[currentSlide].tagline && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="font-['Golos_Text'] text-[#df6f29] text-lg md:text-xl font-medium mb-4 italic drop-shadow-md"
                  >
                    {slides[currentSlide].tagline}
                  </motion.p>
                )}

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-['Lexend'] text-[#fff] text-2xl md:text-4xl font-semibold mb-4 drop-shadow-md"
                >
                  {slides[currentSlide].subtitle}
                </motion.h2>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="font-['Lexend'] text-[#fff] text-5xl md:text-7xl lg:text-[96px] font-semibold leading-tight mb-8 drop-shadow-lg"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="font-['Golos_Text'] text-[#fbf2e7] text-lg md:text-xl font-medium max-w-xl mx-auto mb-10 leading-relaxed drop-shadow-md"
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#df6f29] hover:bg-[#c65e1e] text-[#fff] font-semibold text-lg px-8 py-4 rounded-full transition-colors shadow-xl"
                    onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Explore Our Menu
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all shadow-lg"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all shadow-lg"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-[#df6f29] w-8'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
