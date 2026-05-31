import { motion } from "framer-motion";
import { Bus, Hotel, Gift } from "lucide-react";

const items = [
  {
    icon: Bus,
    title: "Transportation",
    text: "Shuttle service will be available from the city center to the venue. Pickup point: Central Station at 3:30 PM.",
  },
  {
    icon: Hotel,
    title: "Accommodation",
    text: "Special rates at The Royal Hotel (5 min from venue). Use code WEDDING2026 when booking.",
  },
  {
    icon: Gift,
    title: "Gifts",
    text: "Your love, blessings, and presence are the greatest gifts we could ever ask for.",
  },
];

export const Info = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute top-1/3 -left-48 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-40" />
    <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-40" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 relative z-10"
    >
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.7 }}
          whileHover={{ scale: 1.05, translateY: -8 }}
          className="group bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-2xl p-10 text-center shadow-premium glass-premium hover:border-gold/50 transition-all duration-300"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 + 0.2, type: "spring", stiffness: 200 }}
          >
            <it.icon className="mx-auto text-gold mb-6 group-hover:text-gold-bright group-hover:scale-110 transition-all duration-300" size={32} />
          </motion.div>
          <h3 className="font-display text-sm tracking-[0.3em] text-gold/90 mb-4 uppercase group-hover:text-gold transition-colors duration-300">
            {it.title}
          </h3>
          <p className="font-serif-elegant text-champagne/85 leading-relaxed group-hover:text-champagne transition-colors duration-300">
            {it.text}
          </p>
          
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      ))}
    </motion.div>
  </section>
);