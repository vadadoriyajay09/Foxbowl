import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Fitness Enthusiast",
    content: "FoxBowl has completely transformed my snacking habits. The quality of the Makhana is unmatched—crispy, light, and perfectly seasoned.",
  },
  {
    name: "Rahul Verma",
    role: "Tech Executive",
    content: "Finding a healthy snack during long office hours was tough until I found these. The organic promise and premium taste keep me coming back.",
  },
  {
    name: "Anjali Gupta",
    role: "Nutritionist",
    content: "I recommend FoxBowl to all my clients. The nutritional profile is fantastic, and the fact that it's sustainably sourced makes it a guilt-free pleasure.",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white text-stone-800 relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-sm mb-3"
          >
            Customer Stories
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Lexend'] text-4xl md:text-5xl font-bold mb-6 text-stone-800"
          >
            Loved by Thousands
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#fafafa] p-10 rounded-[32px] border border-stone-100 relative shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(255,122,0,0.1)] transition-all duration-400 group"
            >
              <div className="flex text-[#FF9900] mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-stone-600 text-lg leading-relaxed mb-8 italic font-medium">"{t.content}"</p>
              <div>
                <h4 className="font-bold text-stone-800 text-lg tracking-wide group-hover:text-primary transition-colors">{t.name}</h4>
                <p className="text-stone-500 text-sm mt-1 font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
