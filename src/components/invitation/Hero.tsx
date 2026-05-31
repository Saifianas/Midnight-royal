import { motion } from "framer-motion";
import { Ornament } from "./Ornament";
import { Stars } from "./Stars";

export const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&h=1080&fit=crop&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
    {/* Enhanced dark gradient overlay for better text readability */}
    <div className="absolute inset-0 bg-gradient-to-b from-midnight-deep/85 via-midnight/75 to-midnight-deep/80" />
    {/* Additional dark corners for premium look */}
    <div className="absolute inset-0 bg-radial-gradient from-transparent via-midnight/30 to-midnight-deep/60" />
    <Stars count={50} />

    <div className="relative z-10 text-center px-6 max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="font-display text-xs tracking-[0.5em] text-champagne/90 mb-8 drop-shadow-lg"
      >
        WE'RE GETTING MARRIED
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1.2 }}
        className="font-names text-7xl md:text-9xl text-gradient-gold leading-none drop-shadow-2xl filter blur-0"
      >
        Sam
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="my-2"
      >
        <span className="font-display text-2xl text-gold/90 drop-shadow-lg">&</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1.2 }}
        className="font-names text-7xl md:text-9xl text-gradient-gold leading-none drop-shadow-2xl filter blur-0"
      >
        Sofía
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="mt-12"
      >
        <Ornament />
        <p className="font-display text-xs tracking-[0.4em] text-champagne/80 mt-6 drop-shadow-lg">
          JUNE · 14 · 2026
        </p>
      </motion.div>
    </div>

    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-champagne/60 drop-shadow-lg"
    >
      <span className="font-display text-[10px] tracking-[0.4em]">SCROLL</span>
      <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent" />
    </motion.div>
  </section>
);