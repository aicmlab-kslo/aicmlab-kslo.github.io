import {
  ArrowUp,
  Globe,
  Instagram,
  Mail,
} from "lucide-react";
import { SITE_LINKS, type SiteContent, type TabId } from "@/data/content";

interface FooterSectionProps {
  t: SiteContent["footer"];
  nav?: SiteContent["nav"];
  onSelectTab: (tab: TabId) => void;
}

export function FooterSection({ t, onSelectTab }: FooterSectionProps) {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="mt-auto border-t border-slate-200 bg-[#F8FAFC] text-slate-600 transition-colors duration-200 dark:border-slate-800 dark:bg-[#0A101D] dark:text-slate-400"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Compact Brand Block (No Description) */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectTab("home")}
              className="shrink-0 focus:outline-none"
              aria-label="AICMLAB Home"
            >
              <img
                src="/images/aicmlab-logo.webp"
                alt="AICMLAB Logo"
                className="h-8 w-auto object-contain"
              />
            </button>
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#0B1220] uppercase dark:text-white">
                AI CODING MAKERS LAB · AI 編程創科學會
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  {t.schoolFull}
                </span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span className="font-mono font-medium text-blue-700 dark:text-cyan-400">
                  Code your Vibe, Make your Product.
                </span>
              </div>
            </div>
          </div>

          {/* Compact Official Contact Pills */}
          {/* Minimal Contact Strip: Plain Email Text (No Link) + Icon-Only Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex select-all items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
              <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
              <span>{SITE_LINKS.email}</span>
            </span>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-slate-200 dark:bg-slate-800 sm:inline-block"
            />

            <a
              href={SITE_LINKS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${SITE_LINKS.instagramHandle}`}
              title={`Instagram (${SITE_LINKS.instagramHandle})`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-purple-300 hover:text-purple-600 dark:border-slate-800 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-purple-400/50 dark:hover:text-purple-400"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <a
              href={SITE_LINKS.schoolUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.schoolLinkLabel}
              title={t.schoolLinkLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Compact Bottom Copyright Strip */}
        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {t.copyright}
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-[#0B1220] dark:text-slate-400 dark:hover:text-white"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
