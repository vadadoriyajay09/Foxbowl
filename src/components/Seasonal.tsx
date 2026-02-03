import React from "react";
import { motion } from "motion/react";

export function Seasonal() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full"
        >
           <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             <motion.img 
               whileHover={{ scale: 1.1 }}
               transition={{ duration: 0.6 }}
               src="https://traditionallymodernfood.com/wp-content/uploads/2020/06/roasted-makhana-recipe-4-flavors-107.jpeg" 
               alt="Seasonal Specialties" 
               className="w-full h-[500px] object-cover"
             />
           </div>
        </motion.div>

        {/* Content Side */}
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
