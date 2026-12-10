import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AboutSection } from "@/components/AboutSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CONTENT, type Lang, type TabId } from "@/data/content";

const LANG_STORAGE_KEY = "aicmlab-lang";
const VALID_TABS: TabId[] = [
  "home",
  "about",
  "philosophy",
  "projects",
  "achievements",
];

function getInitialTab(): TabId {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace("#", "") as TabId;
  return VALID_TABS.includes(hash) ? hash : "home";
}

export default function Home() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "zh";
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "en" || saved === "zh" ? saved : "zh";
  });

  const [activeTab, setActiveTab] = useState<TabId>(getInitialTab);

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  }, [lang]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") as TabId;
      if (VALID_TABS.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    const nextHash = tab === "home" ? "" : `#${tab}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = CONTENT[lang];

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1220] transition-colors duration-200 dark:bg-[#070B14] dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        projectCount={t.projects.items.length}
        t={t.nav}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "home" && (
              <HeroSection t={t.hero} onSelectTab={handleSelectTab} />
            )}
            {activeTab === "about" && <AboutSection t={t.about} lang={lang} />}
            {activeTab === "philosophy" && (
              <PhilosophySection t={t.philosophy} />
            )}
            {activeTab === "projects" && <ProjectsSection t={t.projects} />}
            {activeTab === "achievements" && (
              <AchievementsSection t={t.about} lang={lang} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <FooterSection
        t={t.footer}
        nav={t.nav}
        onSelectTab={handleSelectTab}
      />
    </div>
  );
}
