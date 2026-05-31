import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export const DressCode = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-30" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto relative z-10"
    >
      <SectionHeading title="Dress Code" />
      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            label: "Women",
            text: "Elegant formal attire in pastel or jewel tones",
          },
          { label: "Men", text: "Suit or traditional formal wear" },
        ].map((d, i) => (
          <motion.div
            key={d.label}
            initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            whileHover={{ scale: 1.05, translateY: -8 }}
            className="group bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-2xl p-10 text-center shadow-premium glass-premium hover:border-gold/50 transition-all duration-300"
          >
            <h3 className="font-display text-sm tracking-[0.4em] text-gold/90 mb-6 uppercase group-hover:text-gold transition-colors duration-300">
              {d.label}
            </h3>
            <p className="font-serif-elegant text-lg text-champagne/85 group-hover:text-champagne transition-colors duration-300">
              {d.text}
            </p>
            
            {/* Animated glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);