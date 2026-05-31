import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export const Venue = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-40 -translate-y-1/2" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl mx-auto relative z-10"
    >
      <SectionHeading title="The Venue" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        whileHover={{ scale: 1.02 }}
        className="group bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-2xl p-10 md:p-14 text-center shadow-premium glass-premium hover:border-gold/50 transition-all duration-300"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <MapPin className="mx-auto text-gold mb-6 group-hover:text-gold-bright transition-colors duration-300" size={32} />
        </motion.div>
        
        <h3 className="font-names text-5xl text-gradient-gold mb-4 drop-shadow-lg">
          The Grand Palace
        </h3>
        <p className="font-serif-elegant text-champagne/85 mb-8 text-lg">
          123 Royal Avenue, London
        </p>
        <motion.a
          href="https://maps.google.com/?q=London"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block font-display text-xs tracking-[0.3em] text-gold border border-gold/50 px-8 py-4 rounded-full hover:bg-gold/20 hover:border-gold transition-all duration-300 uppercase shadow-glow"
        >
          View on Google Maps
        </motion.a>
      </motion.div>
    </motion.div>
  </section>
);