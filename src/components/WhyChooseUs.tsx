import { motion } from "motion/react";
import { Leaf, ShieldCheck, HeartPulse, Recycle } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Organic Origin",
    description: "Sourced directly from the finest farms ensuring natural perfection without synthetic chemicals.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Rigorous quality checks guarantee that only the highest grade snacks reach your table.",
  },
  {
    icon: HeartPulse,
    title: "Nutrient Dense",
    description: "Packed with essential proteins, fibers, and minerals for a balanced, healthy diet.",
  },
  {
    icon: Recycle,
    title: "Sustainable Practices",
    description: "Committed to eco-friendly packaging and ethical sourcing for a greener tomorrow.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-['Lexend'] text-4xl md:text-5xl font-bold text-stone-800 mb-6"
          >
            The Gold Standard in Snacking
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-stone-500"
          >
            We believe that healthy food shouldn't compromise on taste or quality. Discover why thousands choose FoxBowl for their daily nutrition.
          </motion.p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              whileHover={{ y: -10 }}
              className="cursor-pointer bg-white p-8 rounded-[24px] shadow-[0_4px_24px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(255,122,0,0.15)] border-2 border-stone-200 hover:border-primary transition-all duration-500 group"
            >
              <div className="mb-6 w-16 h-16 bg-orange-50 rounded-[20px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-400 shadow-sm">
                <motion.div
                   whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                   transition={{ duration: 0.5 }}
                >
                  <feature.icon size={30} strokeWidth={2} />
                </motion.div>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-3">{feature.title}</h3>
              <p className="text-stone-500 leading-relaxed font-medium">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
