import { motion } from "motion/react";

export function Catering() {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      <motion.div 
         initial={{ scale: 1.1 }}
         whileInView={{ scale: 1 }}
         transition={{ duration: 1.5 }}
         className="absolute inset-0"
      >
        <img 
          src="https://scienceindiamag.in/wp-content/uploads/2025/04/1440px-Foxnut_Makhana_-_Nawada_District_-_Bihar_-_1.jpg" 
          alt="Catering Background" 
          className="w-full h-full object-cover brightness-75"
        />
      </motion.div>
      
      <div className="absolute inset-0 flex items-center justify-start md:justify-center px-6 md:px-12">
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
