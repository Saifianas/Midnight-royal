import { motion } from "framer-motion";
import { Ornament } from "./Ornament";

export const SectionHeading = ({
  eyebrow,
  title,
}: {
  eyebrow?: string;
  title: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="text-center mb-16"
  >
    {eyebrow && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-display text-[10px] tracking-[0.5em] text-gold/80 mb-4 uppercase"
      >
        {eyebrow}
      </motion.p>
    )}
    <h2 className="font-names text-5xl md:text-7xl text-gradient-gold mb-8 drop-shadow-lg">
      {title}
    </h2>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <Ornament />
    </motion.div>
  </motion.div>
);