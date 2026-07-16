"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setLocale(locale === "en" ? "ar" : "en")}
      className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-card hover:bg-card-hover border border-border transition-colors text-sm font-medium"
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4 text-accent" />
      <span className="uppercase">{locale === "en" ? "عربي" : "EN"}</span>
    </motion.button>
  );
}
