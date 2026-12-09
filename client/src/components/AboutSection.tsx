import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Mic,
  Newspaper,
  PlayCircle,
  Presentation,
  Rocket,
  Trophy,
  Users,
} from "lucide-react";
import { SITE_LINKS, type HeritageAward, type SiteContent } from "@/data/content";

interface AboutSectionProps {
  t: SiteContent["about"];
}

const PILLAR_ICONS = [Compass, Users, Rocket, Layers];

function renderAwardBadgeIcon(kind?: HeritageAward["kind"]) {
  switch (kind) {
    case "trophy":
      return <Trophy className="h-3.5 w-3.5 text-amber-400" />;
    case "award":
      return <Award className="h-3.5 w-3.5 text-cyan-300" />;
    case "seminar":
      return <Mic className="h-3.5 w-3.5 text-violet-300" />;
    default:
      return <Presentation className="h-3.5 w-3.5 text-emerald-300" />;
  }
}

export function AboutSection({ t }: AboutSectionProps) {
  const awards = t.heritageAwards ?? [];
  const media = t.mediaCoverage ?? [];
  const cohorts = t.rosterCohorts ?? [];
  const [selectedCohortIdx, setSelectedCohortIdx] = useState(0);
  const activeCohort = cohorts[selectedCohortIdx] ?? cohorts[0];

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(awards.length > 1);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncCarouselState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 24; // gap-6 = 24px
      const idx = Math.min(
        awards.length - 1,
        Math.max(0, Math.round(el.scrollLeft / cardStep))
      );
      setActiveIndex(idx);
    }
  }, [awards.length]);

  useEffect(() => {
    syncCarouselState();
    window.addEventListener("resize", syncCarouselState);
    return () => window.removeEventListener("resize", syncCarouselState);
  }, [syncCarouselState]);

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="about"
      className="bg-white py-16 transition-colors duration-200 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:space-y-24 sm:px-6 lg:px-8">
        {/* Block 1: Left (Intro + Club Background) | Right (Refined Compact Vertical Milestones) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Title, Lead & Club Background Card */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
              {t.eyebrow}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl sm:leading-[1.16]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.lead}
            </p>

            {/* Club Background Card */}
            <div className="mt-7 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-6 dark:border-slate-800 dark:bg-[#0D1322]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {t.heritageLabel}
                </span>
                <Building2 className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
                {t.heritageText}
              </p>
              <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {t.schoolLabel}
                    </div>
                    <a
                      href={SITE_LINKS.schoolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#0B1220] transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-300 sm:whitespace-nowrap"
                    >
                      <span>{t.schoolValue}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {t.advisorLabel}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0B1220] dark:text-white sm:whitespace-nowrap">
                      {t.advisorValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact, Delicate Vertical Milestones Timeline */}
          <div className="lg:col-span-5 lg:pt-8">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0D1322]/60 sm:p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {t.milestonesTitle}
                </h2>
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                  2026
                </span>
              </div>

              <ol className="mt-5 space-y-6 border-l border-slate-200 pl-5 dark:border-slate-800">
                {t.milestones.map((item) => {
                  const isUpcoming = item.status === "upcoming";
                  return (
                    <li key={item.title} className="relative">
                      <span
                        className={`absolute -left-[25px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-white dark:ring-[#0D1322] ${
                          isUpcoming
                            ? "bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400"
                            : "bg-emerald-500"
                        }`}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            isUpcoming
                              ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-cyan-300 dark:ring-blue-500/30"
                              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30"
                          }`}
                        >
                          {!isUpcoming && <CheckCircle2 className="h-3 w-3" />}
                          {item.statusLabel}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold text-[#0B1220] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* Block 2: Startup Operating Pillars (Spacious Dedicated Section Below) */}
        <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-blue-700 uppercase dark:text-cyan-400">
                OPERATING MODEL // 01 — 04
              </p>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.pillarsTitle}
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {t.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/40 p-7 transition-all duration-200 hover:border-blue-300/90 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#0D1322]/85 dark:hover:border-cyan-500/40 dark:hover:bg-[#0D1322]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/70 group-hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-cyan-500/40 dark:group-hover:bg-cyan-500/10 dark:group-hover:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-400">
                        {pillar.tag}
                      </span>
                    </div>

                    <div className="mt-6">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                        {pillar.index}
                      </span>
                      <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0B1220] dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-slate-400 dark:text-slate-500">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Block 2.5: Interactive Member Roster (2026-2027 / 2025-2026 / 2024-2025) */}
        {activeCohort && (
          <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
                  {t.rosterEyebrow}
                </p>
                <h2
                  className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {t.rosterTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.rosterSubtitle}
                </p>
              </div>

              {/* Cohort Year Switcher */}
              <div
                role="tablist"
                aria-label="Member roster cohorts"
                className="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
              >
                {cohorts.map((cohort, idx) => {
                  const active = idx === selectedCohortIdx;
                  return (
                    <button
                      key={cohort.year}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCohortIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#0B1220] text-white shadow-xs dark:bg-white dark:text-[#070B14]"
                          : "text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      {cohort.year}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Editorial Roster Card */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 transition-colors dark:border-slate-800 dark:bg-[#0D1322] sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Cohort Identity Column */}
                <div className="flex flex-col justify-between lg:col-span-4 lg:border-r lg:border-slate-200/90 lg:pr-8 dark:lg:border-slate-800">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-cyan-300 dark:ring-blue-500/30">
                      {activeCohort.badge}
                    </span>
                    <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {activeCohort.clubName}
                    </p>
                    <h3
                      className="mt-1.5 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {t.rosterHeadingInCard}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-1 font-mono text-xs font-semibold text-[#0B1220] dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                      {activeCohort.year}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {activeCohort.countLabel}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {t.advisorLabel}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0B1220] dark:text-white">
                      {t.advisorValue}
                    </div>
                  </div>
                </div>

                {/* Right Roster Members Grid */}
                <div className="lg:col-span-8 lg:pl-2">
                  {(() => {
                    const leaders = activeCohort.members.filter(
                      (m) => m.isLeader
                    );
                    const regular = activeCohort.members.filter(
                      (m) => !m.isLeader
                    );
                    return (
                      <div className="space-y-5">
                        {leaders.length > 0 && (
                          <div
                            className={`grid gap-3 ${
                              leaders.length === 2
                                ? "sm:grid-cols-2"
                                : "sm:grid-cols-3"
                            }`}
                          >
                            {leaders.map((m) => (
                              <div
                                key={`${m.className}-${m.name}`}
                                className="flex flex-col gap-1.5 rounded-xl border border-blue-200/90 bg-white px-4 py-3 shadow-2xs dark:border-cyan-500/30 dark:bg-slate-900/90"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                                    {m.className}
                                  </span>
                                  {m.role && (
                                    <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                                      {m.role}
                                    </span>
                                  )}
                                </div>
                                <div className="whitespace-nowrap text-sm font-bold text-[#0B1220] dark:text-white">
                                  {m.name}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                          {regular.map((m) => (
                            <div
                              key={`${m.className}-${m.name}`}
                              className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-white/80 dark:hover:bg-slate-800/50"
                            >
                              <span className="w-6 shrink-0 font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                                {m.className}
                              </span>
                              <span className="whitespace-nowrap text-sm font-medium text-[#0B1220] dark:text-slate-100">
                                {m.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Block 3: Predecessor Club Achievements — Single-Row Horizontal Carousel */}
        {awards.length > 0 && (
          <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
                  {t.heritageAwardsEyebrow}
                </p>
                <h2
                  className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {t.heritageAwardsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {t.heritageAwardsSubtitle}
                </p>
              </div>

              {/* Arrow Controls */}
              <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-auto">
                <span className="mr-1 font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(awards.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => scrollCarousel("prev")}
                  disabled={!canPrev}
                  aria-label="Previous item"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1220] shadow-xs transition-all hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-700 dark:bg-[#0D1322] dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel("next")}
                  disabled={!canNext}
                  aria-label="Next item"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1220] shadow-xs transition-all hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-700 dark:bg-[#0D1322] dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Single-Row Scrollable Track */}
            <div className="relative mt-8">
              <div
                ref={trackRef}
                onScroll={syncCarouselState}
                className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {awards.map((award) => (
                  <article
                    key={award.title}
                    className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-250 hover:border-blue-300/90 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                      <img
                        src={award.image}
                        alt={award.imageAlt}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${award.imagePosition ?? "object-center"}`}
                      />
                      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B1220]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                        {renderAwardBadgeIcon(award.kind)}
                        <span>{award.badge}</span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <span className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                        {award.year}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-[#0B1220] dark:text-white">
                        {award.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                        {award.caption}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Clickable Indicator Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {awards.map((award, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={award.title}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        isActive
                          ? "w-6 bg-blue-600 dark:bg-cyan-400"
                          : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Block 4: Press & Media Coverage */}
        {media.length > 0 && (
          <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-2xl">
                  {t.mediaTitle}
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  {t.mediaSubtitle}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                PRESS &amp; INTERVIEWS
              </span>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {media.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#0D1322]/80 dark:hover:border-cyan-500/40 dark:hover:bg-[#0D1322]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-400">
                        {item.type === "video" ? (
                          <PlayCircle className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <Newspaper className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span className="truncate">{item.outlet}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-bold leading-snug text-[#0B1220] transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-cyan-300">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1 border-t border-slate-200/70 pt-3.5 font-mono text-xs font-semibold text-[#0B1220] transition-colors group-hover:text-blue-700 dark:border-slate-800 dark:text-white dark:group-hover:text-cyan-300">
                    <span>{item.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
