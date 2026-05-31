import { motion } from "framer-motion";
import { Stars } from "./Stars";

export const Doors = ({ onOpen }: { onOpen: () => void }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      initial={false}
      animate={{}}
      exit={{ opacity: 0 }}
    >
      <Stars count={80} />
      {/* Left door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
        className="absolute inset-y-0 left-0 w-1/2"
        style={{ background: "var(--gradient-doors)" }}
      >
        <div className="absolute inset-4 border border-gold/30 rounded-l-md" />
        <div className="absolute inset-8 border border-gold/15 rounded-l-md" />
      </motion.div>
      {/* Right door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
        className="absolute inset-y-0 right-0 w-1/2"
        style={{ background: "var(--gradient-doors)" }}
      >
        <div className="absolute inset-4 border border-gold/30 rounded-r-md" />
        <div className="absolute inset-8 border border-gold/15 rounded-r-md" />
      </motion.div>

      {/* Center seal */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 pointer-events-none">
        <p className="font-display text-xs tracking-[0.5em] text-champagne/80">
          WEDDING INVITATION
        </p>
        <motion.button
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto relative h-32 w-32 rounded-full border border-gold/40 bg-midnight-deep/80 shadow-glow flex flex-col items-center justify-center gap-1 backdrop-blur"
          style={{ color: "hsl(var(--gold))" }}
        >
          <div className="absolute inset-2 rounded-full border border-gold/20" />
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
          </svg>
          <span className="font-display text-[10px] tracking-[0.3em]">TAP TO OPEN</span>
        </motion.button>
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="font-display text-[10px] tracking-[0.4em] text-champagne/60"
        >
          ✧ TAP TO OPEN
        </motion.p>
      </div>
    </motion.div>
  );
};