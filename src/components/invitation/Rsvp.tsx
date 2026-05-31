import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const Rsvp = () => {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thank you! Your message has been sent.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section className="py-32 px-6 overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl opacity-40" />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto relative z-10"
      >
        <SectionHeading eyebrow="RSVP" title="Send a Message" />
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="bg-gradient-to-br from-midnight-soft/50 to-midnight/40 backdrop-blur border border-gold/30 rounded-2xl p-8 md:p-12 space-y-6 shadow-premium glass-premium"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Input
              required
              placeholder="Your Name"
              className="bg-midnight-deep/60 border-gold/30 text-champagne placeholder:text-champagne/50 h-12 focus:border-gold focus:ring-gold/30 transition-all duration-300"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Input
              required
              type="email"
              placeholder="Email"
              className="bg-midnight-deep/60 border-gold/30 text-champagne placeholder:text-champagne/50 h-12 focus:border-gold focus:ring-gold/30 transition-all duration-300"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Select>
              <SelectTrigger className="bg-midnight-deep/60 border-gold/30 text-champagne h-12 focus:border-gold focus:ring-gold/30 transition-all duration-300">
                <SelectValue placeholder="Will you be attending?" />
              </SelectTrigger>
              <SelectContent className="bg-midnight-deep/95 border-gold/30">
                <SelectItem value="yes">Yes, I'll be there!</SelectItem>
                <SelectItem value="no">Sorry, I can't make it</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Textarea
              placeholder="Your Message"
              rows={4}
              className="bg-midnight-deep/60 border-gold/30 text-champagne placeholder:text-champagne/50 focus:border-gold focus:ring-gold/30 transition-all duration-300 rounded-lg"
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="w-full bg-gradient-to-r from-gold to-gold-bright text-midnight-deep font-display tracking-[0.3em] text-sm py-4 rounded-lg hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase font-semibold"
          >
            {submitting ? "SENDING..." : "Send Message"}
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
};