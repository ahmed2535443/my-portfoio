"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";

export function SkillsSection() {
  const { t } = useI18n();

  const skills = [
    { name: "HTML / CSS", level: 85, color: "bg-orange-500" },
    { name: "JavaScript", level: 75, color: "bg-yellow-500" },
    { name: "React", level: 70, color: "bg-blue-500" },
    { name: "Next.js", level: 65, color: "bg-black dark:bg-white" },
    { name: "Tailwind CSS", level: 80, color: "bg-cyan-500" },
    { name: "Node.js", level: 50, color: "bg-green-500" },
    { name: "Git / GitHub", level: 60, color: "bg-purple-500" },
    { name: "TypeScript", level: 45, color: "bg-blue-600" },
  ];

  const techStack = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Tailwind", icon: "🎨" },
    { name: "Node.js", icon: "🟢" },
    { name: "Git", icon: "🔀" },
    { name: "Firebase", icon: "🔥" },
    { name: "Vercel", icon: "▲" },
    { name: "MongoDB", icon: "🍃" },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("skills.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-12">
            {t("skills.subtitle")}
          </p>
        </motion.div>

        {/* Tech Stack Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-16"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:border-accent/50 transition-all cursor-default"
            >
              <span className="text-3xl">{tech.icon}</span>
              <span className="text-xs text-muted text-center">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Bars */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between mb-2">
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="text-sm text-muted">{skill.level}%</span>
              </div>
              <div className="h-3 bg-card rounded-full overflow-hidden border border-border">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-full ${skill.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
