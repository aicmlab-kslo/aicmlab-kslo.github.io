import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import type { Lang, SiteContent, TabId } from "@/data/content";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  projectCount: number;
  t: SiteContent["nav"];
}

export function Navbar({
  lang,
  onToggleLang,
  activeTab,
  onSelectTab,
  projectCount,
  t,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "home", label: t.home },
    { id: "about", label: t.about },
    { id: "philosophy", label: t.philosophy },
    { id: "projects", label: t.projects, count: projectCount },
    { id: "achievements", label: t.achievements },
  ];

  const themeToggleLabel = isDark
    ? lang === "zh"
      ? "切換至日間模式"
      : "Switch to Light Mode"
    : lang === "zh"
      ? "切換至夜間模式"
      : "Switch to Night Mode";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#070B14]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => onSelectTab("home")}
          className="group flex shrink-0 items-center gap-3 text-left focus:outline-none"
          aria-label="AICMLAB Home"
        >
          <img
            src="/images/aicmlab-logo.webp"
            alt="AICMLAB Logo"
            className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-9"
          />
          <span className="hidden h-5 w-px bg-slate-200 dark:bg-slate-800 xl:inline-block" />
          <span className="hidden font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400 xl:inline-block">
            {t.schoolShort}
          </span>
        </button>

        {/* Desktop Segmented Top Tabs */}
        <nav
          role="tablist"
          aria-label="Site Sections"
          className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 dark:border-slate-800 dark:bg-slate-900/90 md:flex"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                    : "text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white dark:bg-[#070B14]/15 dark:text-[#070B14]"
                        : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right controls: Night Mode + Bilingual switch */}
        <div className="flex items-center gap-2">
          {toggleTheme && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
              title={themeToggleLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#0B1220] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium dark:border-slate-700/80 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => onToggleLang("zh")}
              aria-pressed={lang === "zh"}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === "zh"
                  ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                  : "text-slate-600 hover:text-[#0B1220] dark:text-slate-400 dark:hover:text-white"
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
                  ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                  : "text-slate-600 hover:text-[#0B1220] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Compact Horizontal Tab Bar */}
      <div className="border-t border-slate-200/80 bg-white/95 px-3 py-2 dark:border-slate-800/80 dark:bg-[#070B14]/95 md:hidden">
        <nav
          role="tablist"
          aria-label="Mobile Site Sections"
          className="flex items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-50 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-slate-800 dark:bg-slate-900"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex shrink-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                    : "text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`rounded-full px-1 font-mono text-[9px] ${
                      isActive
                        ? "bg-white/20 text-white dark:bg-[#070B14]/15 dark:text-[#070B14]"
                        : "bg-slate-200/90 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
