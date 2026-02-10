import { motion } from "motion/react";
import aboutImage from "../assets/homepage/about.png";

export function About() {

  const scrollToMenu = () => {
    const element = document.querySelector('[data-section="products-section"]');
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#4e321e] py-24 md:py-32 overflow-hidden" data-section="about">
      {/* Background Pattern - Subtle Texture */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url(https://www.transparenttextures.com/patterns/cubes.png)`, backgroundRepeat: 'repeat' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left order-2 md:order-1">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Lexend'] text-[#fffdf5] text-4xl md:text-6xl font-semibold mb-8">
              About FoxBowl
            </h2>
            <p className="font-['Golos_Text'] text-[#c1aa8f] text-lg md:text-[18px] font-medium leading-loose mb-10">
              FoxBowl is a premium food and drink company that prides itself on using only the freshest, 
              high-quality ingredients to create a wide variety of delectable dishes and beverages. 
              Our mission is to provide our customers with a truly exceptional dining experience that 
              nourishes both the body and the soul.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMenu}
              className="bg-[#fff6e2] hover:bg-white text-[#817360] font-semibold text-lg px-10 py-4 rounded-full transition-colors shadow-lg"
            >
              Order Now
            </motion.button>
          </motion.div>
        </div>

        {/* Image */}
        <div className="flex-1 order-1 md:order-2">
          <motion.img 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ rotate: 5, scale: 1.05 }}
            src={aboutImage}
            alt="About FoxBowl Bowl" 
            className="w-full max-w-[500px] mx-auto object-cover rounded-3xl shadow-2xl" 
          />
        </div>
      </div>
    </section>
  );
}
