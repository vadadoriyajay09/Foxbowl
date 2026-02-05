import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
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
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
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
            <div className="md:col-start-1 md:pl-16 pt-20 md:pt-0">
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-[40px] md:max-w-lg shadow-2xl"
               >
                 <h2 className="font-['Lexend'] text-[#4d2b1c] text-4xl md:text-[61px] font-semibold leading-tight mb-6 drop-shadow-sm">
                   Catering and Events
                 </h2>
                 <p className="font-['Golos_Text'] text-[#685039] text-lg md:text-[19px] font-medium leading-relaxed mb-8 drop-shadow-sm">
                   Whether you're planning a corporate event, a family gathering, or a special celebration, 
                   FoxBowl's catering services can provide the perfect culinary solution.
                 </p>
                 <motion.button 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="bg-[#dd6b26] hover:bg-[#c2581d] text-[#faddc7] font-semibold text-xl px-12 py-4 rounded-full transition-colors shadow-lg"
                 >
                   Contact Us
                 </motion.button>
               </motion.div>
            </div>
        </div>
      </div>
    </section>
  );
}
