import { motion } from "framer-motion";
import { Ornament } from "./Ornament";

export const Footer = () => (
  <footer className="relative py-32 px-6 text-center overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/60 to-transparent pointer-events-none" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-40" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative z-10"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <Ornament />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-serif-elegant italic text-xl md:text-2xl text-champagne/85"
      >
        We can't wait to celebrate with you!
      </motion.p>

      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-names text-6xl md:text-7xl text-gradient-gold mt-6 drop-shadow-lg"
      >
        Sam & Sofía
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="font-display text-[10px] tracking-[0.5em] text-champagne/60 mt-12 uppercase"
      >
        Midnight Royal · Wedding Invitation
      </motion.p>
    </motion.div>
  </footer>
);