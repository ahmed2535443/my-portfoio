"use client";

import { useI18n } from "./I18nProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Eye } from "lucide-react";
import { useState } from "react";

export function WorkSection() {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All" },
    { id: "portfolio", label: "Portfolio" },
    { id: "webapp", label: "Web App" },
  ];

  const projects = [
    {
      id: "project1",
      image: "/images/project1.PNG",
      gradient: "from-blue-500 to-cyan-500",
      tags: ["React", "Next.js", "Tailwind"],
      category: "portfolio",
      liveUrl: "https://my-blog-rho-flax.vercel.app/",
      githubUrl: "https://github.com/ahmed2535443/my-blog",
    },
    {
      id: "project2",
      image: "/images/project2.PNG",
      gradient: "from-purple-500 to-pink-500",
      tags: ["React", "Next js", "tailwind"],
      category: "webapp",
      liveUrl: "https://landing-nextjs-psi-six.vercel.app/",
      githubUrl: "https://github.com/ahmed2535443/landing-Next_js",
    },
    {
      id: "project3",
      image: "/images/port.png",
      gradient: "from-orange-500 to-red-500",
      tags: ["React", "Next.js", "Tailwind"],
      category: "portfolio",
      liveUrl: "https://portofolio-num2.vercel.app/",
      githubUrl: "https://github.com/ahmed2535443/portofolio-num2.git",
    },
    {
       id: "project4",
      image: "/images/port.png",
      gradient: "from-orange-500 to-red-500",
      tags: ["React", "Next js", "tailwind"],
      category: "coming",
      liveUrl: "https://portofolio-num2.vercel.app/",
      githubUrl: "https://github.com/ahmed2535443/portofolio-num2.git",
      comingSoon: true,
    }
    
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("work.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-8">
            {t("work.subtitle")}
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-card border border-border text-muted hover:border-accent/50 hover:text-foreground"
                }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/50 transition-all duration-300 card-glow"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={t(`work.projects.${project.id}.title`)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Coming Soon Badge */}
                  {project.comingSoon && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                      Coming Soon
                    </div>
                  )}

                  {/* Hover Overlay */}
                  {!project.comingSoon && (
                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-accent rounded-full text-accent-foreground"
                      >
                        <Eye className="w-5 h-5" />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-card rounded-full text-foreground border border-border"
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {t(`work.projects.${project.id}.title`)}
                  </h3>
                  <p className="text-muted text-sm mb-4 line-clamp-2">
                    {t(`work.projects.${project.id}.description`)}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
