import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import banner1 from "../assets/banner/desktop-1.png";
import banner2 from "../assets/banner/desktop-2.jpeg";
import banner3 from "../assets/banner/desktop-3.png";

interface Slide {
  id: number;
  image: string;
}

const slides: Slide[] = [
  { id: 1, image: banner1 },
  { id: 2, image: banner2 },
  { id: 3, image: banner3 },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Parallax setup
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 250]); // Move image down slightly as user scrolls down

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const goToSlide = (index: number) => setCurrentSlide(index);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <section className="relative w-full mt-[97px] overflow-hidden lg:aspect-[16/9] bg-orange-50">
      <div className="relative w-full h-full group">
        {/* Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="lg:absolute lg:inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Soft semi-transparent overlay to ensure text/UI visibility without being black */}
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/10 via-transparent to-orange-900/5 z-10 pointer-events-none" />
            
            <motion.div style={{ y }} className="w-full h-full"> 
              <motion.img
                src={slides[currentSlide].image}
                alt={`Banner ${slides[currentSlide].id}`}
                className="w-full h-auto lg:h-[110%] lg:-mt-[5%] lg:object-cover"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* ⬅️ Previous - Shows on hover for clean UI */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/40 hover:bg-white backdrop-blur-xl text-stone-800 p-4 rounded-full transition-all duration-300 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110 hover:shadow-[0_0_20px_rgb(255,122,0,0.3)]"
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>

        {/* ➡️ Next */}
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/40 hover:bg-white backdrop-blur-xl text-stone-800 p-4 rounded-full transition-all duration-300 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110 hover:shadow-[0_0_20px_rgb(255,122,0,0.3)]"
        >
          <ChevronRight size={24} strokeWidth={2.5} />
        </button>

        {/* 🔘 Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-500 ease-out ${
                index === currentSlide
                  ? "bg-primary w-12 shadow-[0_0_15px_rgba(255,122,0,0.9)]"
                  : "bg-white/80 hover:bg-white w-3 shadow-sm"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
