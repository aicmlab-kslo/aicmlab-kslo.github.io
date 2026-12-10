import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Instagram,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { SITE_LINKS, type SiteContent, type TabId } from "@/data/content";

interface FooterSectionProps {
  t: SiteContent["footer"];
  nav?: SiteContent["nav"];
  onSelectTab: (tab: TabId) => void;
}

export function FooterSection({ t, onSelectTab }: FooterSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      toast.success(`${t.copiedEmail}: ${SITE_LINKS.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_LINKS.email}`;
    }
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="mt-auto border-t border-slate-200 bg-[#F8FAFC] text-slate-600 transition-colors duration-200 dark:border-slate-800 dark:bg-[#0A101D] dark:text-slate-400"
    >
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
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
          <div className="flex flex-col gap-2 lg:items-end">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              {t.contactHeading}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {/* Email Pill with Inline Copy */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white py-1 pr-1.5 pl-3 text-xs dark:border-slate-800 dark:bg-[#0D1322]">
                <Mail className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="font-mono text-[11px] font-medium text-[#0B1220] transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-300"
                >
                  {SITE_LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={t.copyEmail}
                  aria-label={t.copyEmail}
                  className="ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1220] dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              {/* Instagram Pill */}
              <a
                href={SITE_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#0B1220] transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-[#0D1322] dark:text-white dark:hover:border-cyan-500/40 dark:hover:text-cyan-300"
              >
                <Instagram className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                <span>{SITE_LINKS.instagramHandle}</span>
                <ArrowUpRight className="h-3 w-3 text-slate-400" />
              </a>

              {/* School Website Pill */}
              <a
                href={SITE_LINKS.schoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#0B1220] transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-[#0D1322] dark:text-white dark:hover:border-cyan-500/40 dark:hover:text-cyan-300"
              >
                <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>hkmakslo.edu.hk</span>
                <ArrowUpRight className="h-3 w-3 text-slate-400" />
              </a>
            </div>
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
