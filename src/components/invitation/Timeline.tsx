import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const events = [
  { title: "Guest Arrival", time: "Jun 15, 2026 · 4:00 PM" },
  { title: "Wedding Ceremony", time: "Jun 15, 2026 · 5:00 PM" },
  { title: "Cocktail Hour", time: "Jun 15, 2026 · 6:30 PM" },
  { title: "Dinner Reception", time: "Jun 15, 2026 · 7:00 PM" },
  { title: "Dance & Celebration", time: "Jun 15, 2026 · 9:00 PM" },
];

export const Timeline = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute top-1/4 -left-48 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-30" />
    <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-30" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl mx-auto relative z-10"
    >
      <SectionHeading title="Program Timeline" />
      <div className="relative pl-8 md:pl-0">
        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent md:block hidden" />
        {events.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            className={`relative flex md:items-center mb-12 md:mb-16 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.3, type: "spring", stiffness: 200 }}
              className="absolute left-3 md:left-1/2 -translate-x-1/2 z-20"
            >
              <div className="w-3 h-3 rounded-full bg-gradient-gold ring-4 ring-midnight-deep shadow-glow" />
            </motion.div>
            <div className="md:w-1/2 md:px-10">
              <motion.div
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-xl p-6 shadow-premium glass-premium group hover:border-gold/50 transition-all duration-300"
              >
                <h3 className="font-display text-sm tracking-[0.2em] text-gold/90 uppercase group-hover:text-gold transition-colors duration-300">
                  {e.title}
                </h3>
                <p className="font-serif-elegant text-champagne/85 mt-3 group-hover:text-champagne transition-colors duration-300">
                  {e.time}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);