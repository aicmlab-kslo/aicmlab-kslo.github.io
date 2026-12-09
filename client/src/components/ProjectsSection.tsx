import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileSearch,
  Heart,
  Mail,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import { SITE_LINKS, type ProjectItem, type SiteContent } from "@/data/content";

interface ProjectsSectionProps {
  t: SiteContent["projects"];
}

type ProjectFilter = "all" | "live" | "building";

const ACCENT_STYLES: Record<
  ProjectItem["accent"],
  {
    topBar: string;
    iconBox: string;
    quoteBorder: string;
    checkIcon: string;
    hoverBorder: string;
  }
> = {
  blue: {
    topBar: "from-blue-600 via-cyan-500 to-blue-400",
    iconBox:
      "bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-500/15 dark:text-cyan-300 dark:border-blue-500/30",
    quoteBorder: "border-blue-600 dark:border-cyan-400",
    checkIcon: "text-blue-600 dark:text-cyan-400",
    hoverBorder: "hover:border-blue-300/90 dark:hover:border-cyan-500/40",
  },
  teal: {
    topBar: "from-teal-600 via-emerald-500 to-cyan-400",
    iconBox:
      "bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30",
    quoteBorder: "border-teal-600 dark:border-teal-400",
    checkIcon: "text-teal-600 dark:text-teal-400",
    hoverBorder: "hover:border-teal-300/90 dark:hover:border-teal-500/40",
  },
  violet: {
    topBar: "from-violet-600 via-purple-500 to-fuchsia-500",
    iconBox:
      "bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30",
    quoteBorder: "border-violet-600 dark:border-violet-400",
    checkIcon: "text-violet-600 dark:text-violet-400",
    hoverBorder: "hover:border-violet-300/90 dark:hover:border-violet-500/40",
  },
  rose: {
    topBar: "from-rose-500 via-amber-400 to-pink-400",
    iconBox:
      "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30",
    quoteBorder: "border-rose-500 dark:border-rose-400",
    checkIcon: "text-rose-500 dark:text-rose-400",
    hoverBorder: "hover:border-rose-300/90 dark:hover:border-rose-500/40",
  },
};

function ProjectIcon({ id }: { id: string }) {
  switch (id) {
    case "artemis-realhit":
      return <Target className="h-5 w-5" />;
    case "phyverse":
      return <Atom className="h-5 w-5" />;
    case "redacted":
      return <FileSearch className="h-5 w-5" />;
    case "famnook":
      return <Heart className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const items = t?.items ?? [];
  const liveCount = items.filter((p) => p.status === "live").length;
  const buildingCount = items.filter((p) => p.status === "building").length;

  const filteredItems = items.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const filters: { id: ProjectFilter; label: string; count: number }[] = [
    { id: "all", label: t.filterAll, count: items.length },
    { id: "live", label: t.filterLive, count: liveCount },
    { id: "building", label: t.filterBuilding, count: buildingCount },
  ];

  return (
    <section
      id="projects"
      className="bg-white py-14 transition-colors duration-200 dark:bg-[#070B14] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 dark:border-slate-800 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
              {t.eyebrow}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.heading}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                      : "text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active
                        ? "text-white/75 dark:text-[#070B14]/70"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filteredItems.map((project, index) => {
            const accent = ACCENT_STYLES[project.accent];
            const isLive = project.status === "live" && Boolean(project.url);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-white shadow-xs transition-all duration-250 dark:bg-[#0D1322] ${
                  isLive
                    ? `border-slate-200 hover:shadow-md dark:border-slate-800 ${accent.hoverBorder}`
                    : "border-dashed border-slate-300 dark:border-slate-700/90"
                }`}
              >
                <div>
                  {/* Subtle Top Brand Accent Bar */}
                  <div
                    className={`h-1 w-full bg-gradient-to-r ${accent.topBar} ${
                      isLive ? "opacity-90" : "opacity-55"
                    }`}
                  />

                  {/* Card Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-6 py-3.5 dark:border-slate-800/90 dark:bg-slate-900/50">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        {project.code}
                      </span>
                      <span className="h-3 w-px bg-slate-200 dark:bg-slate-700" />
                      <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {project.category}
                      </span>
                    </div>

                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                        </span>
                        {project.statusLabel}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
                        <Clock className="h-3 w-3" />
                        {project.statusLabel}
                      </span>
                    )}
                  </div>

                  {/* Card Main Content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${accent.iconBox}`}
                      >
                        <ProjectIcon id={project.id} />
                      </div>
                      <div className="min-w-0">
                        <h2
                          className="text-xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-2xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {isLive && project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700 dark:hover:text-cyan-300"
                            >
                              <span>{project.name}</span>
                              <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-cyan-400" />
                            </a>
                          ) : (
                            project.name
                          )}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Tagline quote */}
                    <blockquote
                      className={`mt-5 border-l-2 pl-3.5 text-sm font-semibold text-[#0B1220] dark:text-slate-100 ${accent.quoteBorder}`}
                    >
                      {project.tagline}
                    </blockquote>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    {/* Optional Compact Key Numbers */}
                    {project.stats && project.stats.length > 0 && (
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {project.stats.map((st) => (
                          <div
                            key={st.label}
                            className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70"
                          >
                            <div
                              className="text-base font-bold text-[#0B1220] dark:text-white"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {st.value}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {st.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Key Highlights */}
                    <div className="mt-5">
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                        {t.highlightsLabel}
                      </div>
                      <ul className="mt-2.5 space-y-2">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-[13px]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accent.checkIcon}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Developer + Action CTA */}
                <div className="border-t border-slate-100 bg-slate-50/50 p-6 dark:border-slate-800/90 dark:bg-slate-900/40 sm:px-7">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white dark:bg-slate-800 dark:text-cyan-300">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-medium text-slate-500 uppercase dark:text-slate-400">
                        {t.developerLabel}
                      </div>
                      <div className="text-sm font-bold text-[#0B1220] dark:text-white">
                        {project.developerName}
                      </div>
                      <div className="mt-0.5 flex flex-wrap gap-x-1.5 gap-y-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {project.developerRoles.map((role, idx) => (
                          <span key={role} className="inline-flex items-center">
                            {idx > 0 && (
                              <span className="mr-1.5 text-slate-300 dark:text-slate-600">
                                ·
                              </span>
                            )}
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Launch CTA or Building Notice */}
                  <div className="mt-5">
                    {isLive && project.url ? (
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-cyan-300 sm:text-sm"
                        >
                          <span>{project.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        {project.urlDisplay && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-cyan-300"
                          >
                            <span className="truncate max-w-[200px]">
                              {project.urlDisplay}
                            </span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-slate-300 bg-white/80 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
                        <span className="font-semibold text-amber-700 dark:text-amber-300">
                          {project.ctaLabel}
                        </span>
                        <span className="mx-2 text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span>{t.buildingNotice}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Reserved Cohort Pipeline Banner */}
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-6 dark:border-slate-700/80 dark:bg-[#0D1322]/70 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-400">
                <Clock className="h-3 w-3" />
                {t.reservedBadge}
              </span>
              <h3 className="mt-2.5 text-base font-bold text-[#0B1220] dark:text-white">
                {t.reservedTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.reservedDescription}
              </p>
            </div>

            <a
              href={`mailto:${SITE_LINKS.email}`}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-blue-600 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{t.inquireCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
