"use client";

import { useI18n } from "./I18nProvider";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted text-sm">
          © {new Date().getFullYear()} Portfolio. {t("footer.copyright")}
        </p>
      </div>
    </footer>
  );
}
