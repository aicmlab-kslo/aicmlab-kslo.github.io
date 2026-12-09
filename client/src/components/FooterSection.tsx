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
import { SITE_LINKS, type SiteContent } from "@/data/content";

interface FooterSectionProps {
  t: SiteContent["footer"];
  nav: SiteContent["nav"];
}

export function FooterSection({ t, nav }: FooterSectionProps) {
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

  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-[#F8FAFC] text-slate-600"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <img
              src="/images/aicmlab-logo.webp"
              alt="AICMLAB Logo"
              className="h-9 w-auto object-contain"
            />
            <p className="mt-4 font-mono text-xs font-semibold tracking-wider text-[#0B1220] uppercase">
              AI CODING MAKERS LAB · AI 編程創科學會
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {t.schoolFull}
            </p>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-600">
              {t.description}
            </p>
            <p className="mt-4 font-mono text-xs font-semibold text-blue-700">
              Code your Vibe, Make your Product.
            </p>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {t.contactHeading}
            </h3>

            <div className="mt-4 space-y-3">
              {/* Email */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Mail className="h-3.5 w-3.5 text-blue-600" />
                    {t.emailLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#0B1220]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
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
                  className="mt-1.5 block break-all font-mono text-xs font-semibold text-[#0B1220] transition-colors hover:text-blue-700 sm:text-[13px]"
                >
                  {SITE_LINKS.email}
                </a>
              </div>

              {/* Instagram */}
              <a
                href={SITE_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300"
              >
                <div className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-purple-600" />
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {t.instagramLabel}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#0B1220]">
                      {SITE_LINKS.instagramHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              {/* School Website */}
              <a
                href={SITE_LINKS.schoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300"
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-blue-600" />
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {t.schoolLinkLabel}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#0B1220]">
                      hkmakslo.edu.hk
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {t.linksHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-slate-600 transition-colors hover:text-[#0B1220]"
                >
                  {nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  className="text-slate-600 transition-colors hover:text-[#0B1220]"
                >
                  {nav.philosophy}
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-slate-600 transition-colors hover:text-[#0B1220]"
                >
                  {nav.projects}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={SITE_LINKS.realhitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-blue-700 transition-colors hover:text-blue-800"
                >
                  <span>Artemis: RealHit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/90 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-slate-500">{t.copyright}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0B1220]"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
