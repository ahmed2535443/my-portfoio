"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Zap,
  Calendar,
  FolderOpen,
  GraduationCap,
} from "lucide-react";

export function AboutSection() {
  const { t } = useI18n();

  const stats = [
    { icon: Calendar, value: "1+", label: t("about.stats.experience") },
    { icon: FolderOpen, value: "5+", label: t("about.stats.projects") },
    { icon: GraduationCap, value: "10+", label: t("about.stats.courses") },
  ];

  const skills = [
    { icon: Code2, title: "Clean Code", desc: "Writing maintainable, readable code" },
    { icon: Palette, title: "Responsive Design", desc: "Building for all screen sizes" },
    { icon: Zap, title: "Performance", desc: "Optimizing for speed" },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("about.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-12">
            {t("about.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-foreground leading-relaxed">
              {t("about.description")}
            </p>
            <p className="text-muted leading-relaxed">
              {t("about.description2")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border hover:border-accent/50 transition-colors"
              >
                <div className="p-2 bg-accent/10 rounded-lg">
                  <skill.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-muted">{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
