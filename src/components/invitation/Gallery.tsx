import { motion } from "framer-motion";

const photos = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&h=500&fit=crop",
];

export const Gallery = () => (
  <section className="py-32 px-6 overflow-hidden relative">
    {/* Decorative elements */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-30" />
    
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {photos.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.8 }}
            className="relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/20 group shadow-premium cursor-pointer"
          >
            <img
              src={src}
              alt={`Wedding moment ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/70 via-transparent to-transparent group-hover:from-midnight-deep/40 transition-all duration-500" />
            <div className="absolute inset-0 border border-gold/10 group-hover:border-gold/40 rounded-xl transition-colors duration-500" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);