import { useEffect, useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CONTENT, type Lang } from "@/data/content";

const LANG_STORAGE_KEY = "aicmlab-lang";

export default function Home() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "zh";
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "en" || saved === "zh" ? saved : "zh";
  });

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  }, [lang]);

  const t = CONTENT[lang];

  return (
    <div className="min-h-screen bg-white text-[#0B1220]">
      <Navbar lang={lang} onToggleLang={setLang} t={t.nav} />
      <main>
        <HeroSection t={t.hero} />
        <AboutSection t={t.about} />
        <PhilosophySection t={t.philosophy} />
        <ProjectsSection t={t.projects} />
      </main>
      <FooterSection t={t.footer} nav={t.nav} />
    </div>
  );
}
