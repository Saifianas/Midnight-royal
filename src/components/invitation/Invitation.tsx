import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ScratchCard } from "./ScratchCard";

export const Invitation = () => (
  <section className="relative py-32 px-6 overflow-hidden">
    {/* Subtle animated background elements */}
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl opacity-40 animate-float" />
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-royal/5 rounded-full blur-3xl opacity-40 animate-float" style={{ animationDelay: "2s" }} />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl mx-auto text-center relative z-10"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="font-serif-elegant italic text-xl md:text-2xl text-champagne/90 leading-relaxed mb-16"
      >
        With hearts full of love and joy, we warmly invite you to share in the
        celebration of our union. Your presence would mean the world to us as we
        begin this beautiful journey together.
      </motion.p>

      <SectionHeading title="Scratch to Reveal" />
      <ScratchCard />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-12 flex flex-col items-center gap-3 text-champagne"
      >
        <p className="font-display text-xs tracking-[0.4em] text-gold/90">
          JUNE 14, 2026
        </p>
        <p className="font-serif-elegant text-lg tracking-wider">Sunday · 5:00 PM</p>
      </motion.div>
    </motion.div>
  </section>
);