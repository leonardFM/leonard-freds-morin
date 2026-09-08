"use client";
import { useLocalization } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLocalization();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="section-padding mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
          {t.footer.copyright}
        </p>
        <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
          {t.footer.credits}
        </p>
      </div>
    </footer>
  );
}