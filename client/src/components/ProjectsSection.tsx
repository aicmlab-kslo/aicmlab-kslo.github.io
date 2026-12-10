import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileSearch,
  Heart,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import type { ProjectItem, SiteContent } from "@/data/content";

interface ProjectsSectionProps {
  t: SiteContent["projects"];
}

type ProjectFilter = "all" | "live" | "building";

const ACCENT_STYLES: Record<
  ProjectItem["accent"],
  {
    accentStrip: string;
    iconBox: string;
    quoteBorder: string;
    checkIcon: string;
    hoverBorder: string;
    expandedBorder: string;
  }
> = {
  blue: {
    accentStrip: "from-blue-600 via-cyan-500 to-blue-400",
    iconBox:
      "bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-500/15 dark:text-cyan-300 dark:border-blue-500/30",
    quoteBorder: "border-blue-600 dark:border-cyan-400",
    checkIcon: "text-blue-600 dark:text-cyan-400",
    hoverBorder: "hover:border-blue-300/90 dark:hover:border-cyan-500/40",
    expandedBorder: "border-blue-300 dark:border-cyan-500/50",
  },
  teal: {
    accentStrip: "from-teal-600 via-emerald-500 to-cyan-400",
    iconBox:
      "bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30",
    quoteBorder: "border-teal-600 dark:border-teal-400",
    checkIcon: "text-teal-600 dark:text-teal-400",
    hoverBorder: "hover:border-teal-300/90 dark:hover:border-teal-500/40",
    expandedBorder: "border-teal-300 dark:border-teal-500/50",
  },
  violet: {
    accentStrip: "from-violet-600 via-purple-500 to-fuchsia-500",
    iconBox:
      "bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30",
    quoteBorder: "border-violet-600 dark:border-violet-400",
    checkIcon: "text-violet-600 dark:text-violet-400",
    hoverBorder: "hover:border-violet-300/90 dark:hover:border-violet-500/40",
    expandedBorder: "border-violet-300 dark:border-violet-500/50",
  },
  rose: {
    accentStrip: "from-rose-500 via-amber-400 to-pink-400",
    iconBox:
      "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30",
    quoteBorder: "border-rose-500 dark:border-rose-400",
    checkIcon: "text-rose-500 dark:text-rose-400",
    hoverBorder: "hover:border-rose-300/90 dark:hover:border-rose-500/40",
    expandedBorder: "border-rose-300 dark:border-rose-500/50",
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
  // Default: all cards collapsed for a clean, uncluttered overview
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const items = t?.items ?? [];
  const liveCount = items.filter((p) => p.status === "live").length;
  const buildingCount = items.filter((p) => p.status === "building").length;

  const filteredItems = items.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const allExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => Boolean(expandedIds[item.id]));

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredItems.forEach((item) => {
        next[item.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const filters: { id: ProjectFilter; label: string; count: number }[] = [
    { id: "all", label: t.filterAll, count: items.length },
    { id: "live", label: t.filterLive, count: liveCount },
    { id: "building", label: t.filterBuilding, count: buildingCount },
  ];

  return (
    <section
      id="projects"
      className="bg-white py-16 transition-colors duration-200 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        {/* Filter Bar + Expand/Collapse All */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800">
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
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

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0B1220] dark:border-slate-800 dark:bg-[#0D1322] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
          >
            <span>{allExpanded ? t.collapseAll : t.expandAll}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                allExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Collapsible Project List (Starts Collapsed, Expands Smoothly on Click) */}
        <div className="mt-8 space-y-4">
          {filteredItems.map((project, index) => {
            const accent = ACCENT_STYLES[project.accent];
            const isLive = project.status === "live" && Boolean(project.url);
            const isExpanded = Boolean(expandedIds[project.id]);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-250 dark:bg-[#0D1322] ${
                  isExpanded
                    ? `${accent.expandedBorder} shadow-md`
                    : isLive
                      ? `border-slate-200/90 shadow-xs hover:shadow-sm dark:border-slate-800 ${accent.hoverBorder}`
                      : "border-dashed border-slate-300 dark:border-slate-700/90"
                }`}
              >
                {/* Top Subtle Accent Bar */}
                <div
                  className={`h-1 w-full bg-gradient-to-r ${accent.accentStrip} ${
                    isExpanded ? "opacity-100" : isLive ? "opacity-75" : "opacity-45"
                  }`}
                />

                {/* Collapsed Summary Header (Always Visible, Clickable to Expand) */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => toggleProject(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleProject(project.id);
                    }
                  }}
                  className="group flex cursor-pointer flex-col gap-4 p-5 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-900/40 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${accent.iconBox}`}
                    >
                      <ProjectIcon id={project.id} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                          {project.code}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {project.category}
                        </span>

                        {isLive ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                            </span>
                            {project.statusLabel}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
                            <Clock className="h-3 w-3" />
                            {project.statusLabel}
                          </span>
                        )}

                        {project.partner && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 py-0.5 pr-2.5 pl-1 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-200/90 dark:bg-indigo-500/15 dark:text-indigo-200 dark:ring-indigo-400/30">
                            <img
                              src={project.partner.logo}
                              alt={project.partner.name}
                              className="h-4 w-4 rounded-full object-cover"
                            />
                            <span>{project.partner.badge}</span>
                          </span>
                        )}
                      </div>

                      <h2
                        className="mt-1.5 text-lg font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {project.name}
                      </h2>

                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {project.subtitle}
                      </p>

                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {project.developerName}
                      </p>
                    </div>
                  </div>

                  {/* Right Quick Controls */}
                  <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-center">
                    {isLive && project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1220] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-cyan-300"
                      >
                        <span>{t.launchShort}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isExpanded
                          ? "border-slate-300 bg-slate-100 text-[#0B1220] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          : "border-slate-200 bg-white text-slate-600 group-hover:border-slate-300 group-hover:text-[#0B1220] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-slate-600 dark:group-hover:text-white"
                      }`}
                    >
                      <span>
                        {isExpanded ? t.collapseDetails : t.expandDetails}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>
                </div>

                {/* Expandable Details Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 bg-slate-50/45 p-6 dark:border-slate-800/90 dark:bg-slate-900/35 sm:p-7">
                        <div className="grid gap-8 lg:grid-cols-12">
                          {/* Left 7 cols: Quote + Summary + Highlights */}
                          <div className="lg:col-span-7">
                            <blockquote
                              className={`border-l-2 pl-4 text-sm font-semibold text-[#0B1220] dark:text-slate-100 sm:text-base ${accent.quoteBorder}`}
                            >
                              {project.tagline}
                            </blockquote>

                            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                              {project.summary}
                            </p>

                            <div className="mt-6">
                              <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                                {t.highlightsLabel}
                              </div>
                              <ul className="mt-3 space-y-2.5">
                                {project.highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                                  >
                                    <CheckCircle2
                                      className={`mt-1 h-4 w-4 shrink-0 ${accent.checkIcon}`}
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Right 5 cols: Stats + Developer + Full Launch CTA */}
                          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                            <div className="space-y-4">
                              {project.stats && project.stats.length > 0 && (
                                <div className="grid grid-cols-2 gap-3">
                                  {project.stats.map((st) => (
                                    <div
                                      key={st.label}
                                      className="rounded-xl border border-slate-200/80 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#0D1322]"
                                    >
                                      <div
                                        className="text-base font-bold text-[#0B1220] dark:text-white"
                                        style={{
                                          fontFamily: "var(--font-display)",
                                        }}
                                      >
                                        {st.value}
                                      </div>
                                      <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                                        {st.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Developer Info Card */}
                              <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1322]">
                                <div className="flex items-start gap-3">
                                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white dark:bg-slate-800 dark:text-cyan-300">
                                    <UserCheck className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-mono text-[10px] font-medium text-slate-500 uppercase dark:text-slate-400">
                                      {t.developerLabel}
                                    </div>
                                    <div className="mt-0.5 text-sm font-bold text-[#0B1220] dark:text-white">
                                      {project.developerName}
                                    </div>
                                    <div className="mt-1 flex flex-wrap gap-x-1.5 gap-y-0.5 text-xs text-slate-600 dark:text-slate-300">
                                      {project.developerRoles.map(
                                        (role, idx) => (
                                          <span
                                            key={role}
                                            className="inline-flex items-center"
                                          >
                                            {idx > 0 && (
                                              <span className="mr-1.5 text-slate-300 dark:text-slate-600">
                                                ·
                                              </span>
                                            )}
                                            {role}
                                          </span>
                                        )
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Joint Club Collaboration Card (e.g. Science Club) */}
                              {project.partner && (
                                <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/45 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/25">
                                  <div className="flex items-start gap-3.5">
                                    <img
                                      src={project.partner.logo}
                                      alt={project.partner.name}
                                      className="h-12 w-12 shrink-0 rounded-full object-cover shadow-xs ring-2 ring-white dark:ring-slate-800"
                                    />
                                    <div className="min-w-0">
                                      <div className="font-mono text-[10px] font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                                        {project.partner.label}
                                      </div>
                                      <div className="mt-0.5 text-sm font-bold text-[#0B1220] dark:text-white">
                                        {project.partner.name}
                                      </div>
                                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                        {project.partner.note}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Launch CTA or Building Notice */}
                            <div>
                              {isLive && project.url ? (
                                <div className="space-y-2">
                                  <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1220] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 dark:bg-white dark:text-[#070B14] dark:hover:bg-cyan-300"
                                  >
                                    <span>{project.ctaLabel}</span>
                                    <ArrowUpRight className="h-4 w-4" />
                                  </a>
                                  {project.urlDisplay && (
                                    <a
                                      href={project.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-cyan-300"
                                    >
                                      <span className="truncate">
                                        {project.urlDisplay}
                                      </span>
                                      <ExternalLink className="h-3 w-3 shrink-0" />
                                    </a>
                                  )}
                                </div>
                              ) : (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-[#0D1322] dark:text-slate-300">
                                  <div className="font-semibold text-amber-700 dark:text-amber-300">
                                    {project.ctaLabel}
                                  </div>
                                  <div className="mt-1">{t.buildingNotice}</div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
