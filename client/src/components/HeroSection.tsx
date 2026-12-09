import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import type { ProjectItem, SiteContent, TabId } from "@/data/content";

interface HeroSectionProps {
  t: SiteContent["hero"];
  liveProjects: ProjectItem[];
  onSelectTab: (tab: TabId) => void;
}

export function HeroSection({
  t,
  liveProjects = [],
  onSelectTab,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white transition-colors duration-200 dark:bg-[#070B14]"
    >
      {/* Subtle architectural dot grid & soft brand ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-dot-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_15%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[520px] rounded-full bg-gradient-to-br from-blue-500/10 via-cyan-400/10 to-purple-500/12 blur-3xl dark:from-blue-500/20 dark:via-cyan-400/15 dark:to-purple-600/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-18 sm:pb-24 lg:px-8 lg:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Primary Hero Typography */}
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60 dark:bg-cyan-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600 dark:bg-cyan-400" />
              </span>
              <span>{t.badge}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-6"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase dark:text-cyan-400 sm:text-sm">
                {t.clubNamePrimary}
              </p>
              <h1
                className="mt-3 text-4xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="block">{t.sloganLine1}</span>
                <span className="block">
                  {t.sloganLine2Prefix}
                  <span className="brand-gradient-text">
                    {t.sloganLine2Accent}
                  </span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-relaxed"
            >
              {t.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onSelectTab("projects")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-cyan-300"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab("about")}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-[#0B1220] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <span>{t.ctaSecondary}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Brand Emblem Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-xs dark:border-slate-800 dark:bg-[#0D1322]/90">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  STUDIO // IDENTITY
                </span>
                <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="my-5 flex items-center justify-center rounded-xl bg-slate-50/80 p-4 dark:bg-slate-900/90">
                <img
                  src="/images/aicmlab-logo.webp"
                  alt="AICMLAB Official Emblem"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold text-[#0B1220] dark:text-white">
                {t.clubNameSecondary}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                User → Creator · GenAI Studio
              </p>
            </div>
          </motion.div>
        </div>

        {/* Hairline Startup Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-12 grid grid-cols-1 divide-y divide-slate-200/90 overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D1322] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {t.metrics.map((metric, idx) => (
            <div
              key={metric.value}
              className={`p-5 sm:p-6 ${
                idx >= 2
                  ? "sm:border-t sm:border-slate-200/90 dark:sm:border-slate-800 lg:border-t-0"
                  : ""
              } ${
                idx % 2 === 1
                  ? "sm:border-l sm:border-slate-200/90 dark:sm:border-slate-800"
                  : ""
              }`}
            >
              <div
                className="text-xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {metric.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {metric.sub}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Live Systems Quick Launch Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-14"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/90 pb-4 dark:border-slate-800 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#0B1220] dark:text-white">
                {t.featuredTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t.featuredSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("projects")}
              className="group inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              <span>{t.viewAllProjects}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {liveProjects.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      LIVE
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold tracking-tight text-[#0B1220] transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-cyan-300">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                  <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                    {project.developerName}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#0B1220] transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-cyan-300">
                    <span>{t.launchShort}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
