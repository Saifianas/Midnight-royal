import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const TARGET = new Date("2026-06-14T17:00:00").getTime();

const calc = () => {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export const Countdown = () => {
  const [t, setT] = useState(calc());
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <section className="py-32 px-6 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-40" />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <SectionHeading title="Counting Down to Forever" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {items.map((it, idx) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className="group relative bg-gradient-to-br from-midnight-soft/60 to-midnight/40 border border-gold/30 rounded-xl p-4 md:p-8 text-center shadow-premium glass-premium backdrop-blur-sm hover:border-gold/50 transition-all duration-300"
            >
              <div className="absolute inset-1 border border-gold/10 rounded-lg pointer-events-none group-hover:border-gold/20 transition-colors duration-300" />
              <div className="relative z-10">
                <motion.div
                  key={it.value}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-names text-5xl md:text-7xl text-gradient-gold leading-none"
                >
                  {String(it.value).padStart(2, "0")}
                </motion.div>
                <div className="font-display text-[10px] md:text-xs tracking-[0.3em] text-champagne/80 mt-4 uppercase">
                  {it.label}
                </div>
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};