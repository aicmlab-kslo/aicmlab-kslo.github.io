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
  nav: SiteContent["nav"];
  onSelectTab: (tab: TabId) => void;
}

export function FooterSection({ t, nav, onSelectTab }: FooterSectionProps) {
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
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onSelectTab("home")}
              className="focus:outline-none"
              aria-label="AICMLAB Home"
            >
              <img
                src="/images/aicmlab-logo.webp"
                alt="AICMLAB Logo"
                className="h-9 w-auto object-contain"
              />
            </button>
            <p className="mt-4 font-mono text-xs font-semibold tracking-wider text-[#0B1220] uppercase dark:text-white">
              AI CODING MAKERS LAB · AI 編程創科學會
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.schoolFull}
            </p>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.description}
            </p>
            <p className="mt-4 font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
              Code your Vibe, Make your Product.
            </p>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              {t.contactHeading}
            </h3>

            <div className="mt-4 space-y-3">
              {/* Email */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#0D1322]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                    {t.emailLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#0B1220] dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{t.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="mt-1.5 block break-all font-mono text-xs font-semibold text-[#0B1220] transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-300 sm:text-[13px]"
                >
                  {SITE_LINKS.email}
                </a>
              </div>

              {/* Instagram */}
              <a
                href={SITE_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
              >
                <div className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {t.instagramLabel}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#0B1220] dark:text-white">
                      {SITE_LINKS.instagramHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </a>

              {/* School Website */}
              <a
                href={SITE_LINKS.schoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {t.schoolLinkLabel}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#0B1220] dark:text-white">
                      hkmakslo.edu.hk
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </a>
            </div>
          </div>

          {/* Navigation & Live Apps Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              {t.linksHeading}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab("home")}
                  className="text-slate-600 transition-colors hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                >
                  {nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab("about")}
                  className="text-slate-600 transition-colors hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                >
                  {nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab("philosophy")}
                  className="text-slate-600 transition-colors hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                >
                  {nav.philosophy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab("projects")}
                  className="text-slate-600 transition-colors hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                >
                  {nav.projects}
                </button>
              </li>
              <li className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <a
                  href={SITE_LINKS.realhitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  <span>Artemis: RealHit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_LINKS.phyverseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  <span>PhyVerse</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_LINKS.redactedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  <span>Redacted 絕密檔案</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/90 pt-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {t.copyright}
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0B1220] dark:text-slate-400 dark:hover:text-white"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
