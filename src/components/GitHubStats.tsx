"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import { GitBranch, GitCommit, Star, ExternalLink } from "lucide-react";
import Link from "next/link";

export function GitHubStats() {
  const { t } = useI18n();

  const stats = [
    { icon: GitBranch, label: "Repositories", value: "10+" },
    { icon: GitCommit, label: "Commits", value: "100+" },
    { icon: Star, label: "Stars", value: "10+" },
  ];

  return (
    <section id="github" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("github.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-12">
            {t("github.subtitle")}
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card rounded-xl border border-border p-6 text-center card-glow hover:border-accent/50 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="https://github.com/ahmed2535443"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl text-foreground hover:border-accent/50 hover:bg-card-hover transition-all"
          >
            <span className="font-medium">{t("github.viewProfile")}</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
