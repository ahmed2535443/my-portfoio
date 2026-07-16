"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import { Clock, Quote } from "lucide-react";

export function TestimonialsSection() {
  const { t } = useI18n();

  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-12">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        {/* Coming Soon Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl border border-border p-12 text-center card-glow"
        >
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6"
          >
            <Quote className="w-10 h-10 text-accent" />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {t("testimonials.comingSoon")}
          </h3>
          
          <p className="text-muted max-w-md mx-auto mb-6">
            {t("testimonials.comingSoonDesc")}
          </p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
            <Clock className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent font-medium">Coming Soon</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
