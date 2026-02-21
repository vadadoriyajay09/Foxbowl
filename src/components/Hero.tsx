import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const goToSlide = (index: number) => setCurrentSlide(index);

  return (
    // <section className="relative w-full mt-[97px] overflow-hidden aspect-[16/9]">
      // <section className="relative w-full mt-[97px] overflow-hidden h-[100vh] sm:h-[75vh] md:h-[80vh] lg:aspect-[16/9]">

      // <section className="relative w-full mt-[97px] overflow-hidden h-[65vh] md:h-[80vh] lg:aspect-[16/9]">
      // <section className="relative w-full mt-[97px] overflow-hidden lg:aspect-[16/9]">
      // <section className="relative w-full mt-[97px] overflow-hidden min-h-[300px] md:min-h-[461px] lg:aspect-[16/9]">
      <section className="relative w-full mt-[97px] overflow-hidden lg:aspect-[16/9]">




      <div className="relative w-full h-full">

        {/* Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            // className="absolute inset-0"
            className="lg:absolute lg:inset-0"

            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* ⭐ Fullscreen Banner Image */}
            {/* <motion.img
              src={slides[currentSlide].image}
              alt={`Banner ${slides[currentSlide].id}`}
              className="w-full h-auto object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "easeOut" }}
            /> */}
            <motion.img
  src={slides[currentSlide].image}
  alt={`Banner ${slides[currentSlide].id}`}
  className="w-full h-auto lg:h-full lg:object-cover"
  initial={{ scale: 1.05 }}
  animate={{ scale: 1 }}
  transition={{ duration: 6, ease: "easeOut" }}
/>

          </motion.div>
        </AnimatePresence>

        {/* ⬅️ Previous */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full transition-all shadow-lg"
        >
          <ChevronLeft size={26} />
        </button>

        {/* ➡️ Next */}
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full transition-all shadow-lg"
        >
          <ChevronRight size={26} />
        </button>

        {/* 🔘 Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-[#df6f29] w-8"
                  : "bg-white/60 hover:bg-white w-3"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
