import { motion } from "motion/react";

export function Dining() {
  return (
    <section className="relative w-full h-[600px] md:h-[868px] overflow-hidden flex items-center">
      {/* Main Background Image */}
      <motion.div 
         initial={{ scale: 1.1 }}
         whileInView={{ scale: 1 }}
         transition={{ duration: 1.5 }}
         className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1636406205882-ed4fdc2d39d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGhlYWx0aHklMjBmb29kJTIwYm93bCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzAxNDMxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Dining Background" 
          className="w-full h-full object-cover brightness-[0.6]"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
         >
            <h2 className="font-['Lexend'] text-[#fdf6ec] text-5xl md:text-[69px] font-semibold mb-8 drop-shadow-lg">
              Dine with Us
            </h2>
            <p className="font-['Golos_Text'] text-[#f8dcbf] text-lg md:text-[20px] font-medium leading-loose mb-10 drop-shadow-md">
              Join us at FoxBowl for a truly memorable dining experience, 
              where the flavors of the season and the warmth of our ambiance 
              come together to create a culinary haven.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#fef0db] hover:bg-white text-[#776958] font-semibold text-lg px-12 py-4 rounded-full transition-colors shadow-xl"
            >
              Reserve
            </motion.button>
         </motion.div>
      </div>
    </section>
  );
}
