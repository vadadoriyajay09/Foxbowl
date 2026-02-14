import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "wouter";
import cateringImage from "../assets/homepage/8.jpg";
import cateringImage2 from "../assets/homepage/6.png";
import cateringImage3 from "../assets/homepage/7.png";

const backgroundImages = [
  cateringImage,
  cateringImage2,
  cateringImage3,
];

export function Catering() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[800px] md:h-[700px] overflow-hidden" data-section="catering">
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img 
              src={backgroundImages[currentSlide]} 
              alt={`Catering Background ${currentSlide + 1}`} 
              className="w-full h-full object-cover brightness-75"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Static Card Overlay */}
      <div className="absolute inset-0 flex items-center justify-start md:justify-center px-6 md:px-12 z-10">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-start-1 md:pl-16 py-20 md:py-0">
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-[40px] md:max-w-lg shadow-2xl border border-white/50"
               >
                 <h2 className="font-['Lexend'] text-[#4d2b1c] text-3xl md:text-5xl font-semibold leading-tight mb-2 tracking-tight">
                   Indian & Natural Touch
                 </h2>
                 <p className="font-['Golos_Text'] text-[#dd6b26] text-lg md:text-xl font-semibold leading-snug mb-5 italic">
                   Nature's Gift, Truly Pure Taste
                 </p>
                 <p className="font-['Golos_Text'] text-[#685039] text-base md:text-[18px] leading-relaxed mb-6">
                   Carefully handpicked premium Makhana free from chemicals, Full of purity.
                 </p>
                 <ul className="font-['Golos_Text'] text-[#685039] text-[15px] md:text-[17px] leading-relaxed space-y-2.5 mb-8 pl-1">
                   <li className="flex items-start gap-2">
                     <span className="text-[#dd6b26] mt-1.5 shrink-0">•</span>
                     <span>Hygienic - increase health & stamina</span>
                   </li>
                   <li className="flex items-start gap-2">
                     <span className="text-[#dd6b26] mt-1.5 shrink-0">•</span>
                     <span>Cholesterol free</span>
                   </li>
                   <li className="flex items-start gap-2">
                     <span className="text-[#dd6b26] mt-1.5 shrink-0">•</span>
                     <span>Increase Immunity - Gluten free</span>
                   </li>
                 </ul>
                 <div className="pt-2">
                   <Link href="/contact">
                     <motion.button 
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       className="w-full sm:w-auto bg-[#dd6b26] hover:bg-[#c2581d] text-[#faddc7] font-semibold text-lg px-10 py-3.5 rounded-full transition-colors shadow-lg"
                     >
                       Contact Us
                     </motion.button>
                   </Link>
                 </div>
               </motion.div>
            </div>
        </div>
      </div>
    </section>
  );
}
