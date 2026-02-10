import React from "react";
import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import seasonalImage1 from "../assets/homepage/5.png";
import seasonalImage2 from "../assets/homepage/9.png";

export function Seasonal() {
  const images = [seasonalImage1, seasonalImage2];
  const [index, setIndex] = React.useState(0);

  const next = React.useCallback(() => {
    setIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  // ⭐ Auto slide every 4 seconds
  React.useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">

        {/* Image Slider */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full"
        >
          <div className="relative md:h-[650px] h-[390px] rounded-2xl overflow-hidden shadow-2xl">


          <AnimatePresence mode="wait">
  <motion.img
    key={index}
    src={images[index]}
    alt="Seasonal Specialties"
    className="absolute inset-0 w-full h-[650px] object-cover object-top"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
  />
</AnimatePresence>


            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow-lg"
            >
              ‹
            </button>

            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow-lg"
            >
              ›
            </button>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${
                    i === index ? "w-6 bg-white" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>

          </div>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <h2 className="font-['Lexend'] text-[#664d3a] text-4xl md:text-5xl lg:text-[44px] font-semibold mb-6 leading-tight">
            Seasonal Specialties at FoxBowl
          </h2>

          <p className="font-['Golos_Text'] text-[#a19384] text-lg md:text-[21px] font-medium leading-relaxed mb-10">
            From our signature makhana-based bowls to our selection of seasonal specialties,
            we take pride in crafting each dish with the utmost care and attention to detail.
            Our team of skilled chefs constantly innovates to bring you the best of what nature has to offer.
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#eb6b1d] hover:bg-[#d55a15] text-[#ffe4ce] font-semibold text-xl px-10 py-4 rounded-full transition-colors shadow-lg"
          >
            Learn More
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
