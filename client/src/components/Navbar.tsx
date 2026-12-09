import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Lang, SiteContent } from "@/data/content";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  t: SiteContent["nav"];
}

export function Navbar({ lang, onToggleLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#about", label: t.about },
    { href: "#philosophy", label: t.philosophy },
    { href: "#projects", label: t.projects },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="AICMLAB Home"
        >
          <img
            src="/images/aicmlab-logo.webp"
            alt="AICMLAB Logo"
            className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-9"
          />
          <span className="hidden h-5 w-px bg-slate-200 md:inline-block" />
          <span className="hidden font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase md:inline-block">
            {t.schoolShort}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1220]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right controls: Bilingual switch + quick CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => onToggleLang("zh")}
              aria-pressed={lang === "zh"}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === "zh"
                  ? "bg-[#0B1220] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#0B1220]"
              }`}
            >
              繁中
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === "en"
                  ? "bg-[#0B1220] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#0B1220]"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#projects"
            className="hidden items-center gap-1.5 rounded-full bg-[#0B1220] px-3.5 py-1.5 text-xs font-medium text-white transition-all hover:bg-blue-700 sm:inline-flex"
          >
            <span>{t.launchProjects}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1220]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#projects"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B1220] px-4 py-2.5 text-sm font-medium text-white"
            >
              <span>{t.launchProjects}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
