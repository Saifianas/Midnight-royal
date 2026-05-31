import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const events = [
  { name: "Mehendi", time: "Jun 13, 2026 · 3:00 PM", at: "Bride's Home" },
  { name: "Haldi", time: "Jun 14, 2026 · 10:00 AM", at: "Groom's Home" },
  { name: "Sangeet", time: "Jun 14, 2026 · 7:00 PM", at: "Grand Palace Hall" },
];

export const Events = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-30" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto relative z-10"
    >
      <SectionHeading title="Pre-Wedding Events" />
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {events.map((e, i) => (
          <motion.div
            key={e.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            whileHover={{ scale: 1.05, translateY: -8 }}
            className="group relative bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-2xl p-8 md:p-10 text-center shadow-premium glass-premium hover:border-gold/50 transition-all duration-300"
          >
            <div className="absolute inset-2 border border-gold/10 rounded-xl pointer-events-none group-hover:border-gold/20 transition-colors duration-300" />
            <div className="relative z-10">
              <h3 className="font-names text-4xl text-gradient-gold mb-4">{e.name}</h3>
              <p className="font-display text-[10px] tracking-[0.3em] text-champagne/80 mb-3 uppercase">
                {e.time}
              </p>
              <p className="font-serif-elegant italic text-champagne/75 group-hover:text-champagne/90 transition-colors duration-300">
                at {e.at}
              </p>
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);