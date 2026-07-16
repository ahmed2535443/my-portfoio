"use client";

import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import { Send, MessageCircle, Mail, MapPin, Github, Linkedin } from "lucide-react";
import Link from "next/link";

export function ContactSection() {
  const { t } = useI18n();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            {t("contact.title")}
          </h2>
          <p className="text-center text-muted max-w-2xl mx-auto mb-12">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t("contact.name")}
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground"
                placeholder={t("contact.name")}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t("contact.email")}
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground"
                placeholder={t("contact.email")}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t("contact.message")}
              </label>
              <textarea
                required
                rows={5}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground resize-none"
                placeholder={t("contact.message")}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              <Send className="w-5 h-5" />
              {t("contact.send")}
            </motion.button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                {t("contact.or")}
              </h3>

              <div className="space-y-4">
                <Link
                  href="https://wa.me/201061772800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-green-500/10 rounded-xl hover:bg-green-500/20 transition-colors"
                >
                  <div className="p-2 bg-green-500 rounded-lg">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
                      {t("contact.whatsapp")}
                    </div>
                    <div className="text-sm text-muted">
                      +20 106 177 2800
                    </div>
                  </div>
                </Link>

                <Link
                  href="mailto:a7med7any2222@gmail.com"
                  className="flex items-center gap-4 p-4 bg-card-hover rounded-xl hover:bg-accent/10 transition-colors"
                >
                  <div className="p-2 bg-accent rounded-lg">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
                      Email
                    </div>
                    <div className="text-sm text-muted">
                      a7med7any2222@gmail.com
                    </div>
                  </div>
                </Link>

                <div className="flex items-center gap-4 p-4 bg-card-hover rounded-xl">
                  <div className="p-2 bg-purple-500 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
                      Location
                    </div>
                    <div className="text-sm text-muted">
                      Egypt
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Link
                href="https://github.com/ahmed2535443"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 bg-card border border-border rounded-xl text-center hover:border-accent/50 hover:bg-card-hover transition-all"
              >
                <Github className="w-6 h-6 mx-auto mb-2 text-foreground" />
                <span className="font-medium text-foreground">GitHub</span>
              </Link>
              <Link
                href="https://www.linkedin.com/in/ahmed-hany-34b911419"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 bg-card border border-border rounded-xl text-center hover:border-accent/50 hover:bg-card-hover transition-all"
              >
                <Linkedin className="w-6 h-6 mx-auto mb-2 text-foreground" />
                <span className="font-medium text-foreground">LinkedIn</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
