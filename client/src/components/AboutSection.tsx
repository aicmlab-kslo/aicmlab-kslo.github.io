import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  Newspaper,
  PlayCircle,
  Rocket,
  Trophy,
  Users,
} from "lucide-react";
import { SITE_LINKS, type SiteContent } from "@/data/content";

interface AboutSectionProps {
  t: SiteContent["about"];
}

const PILLAR_ICONS = [Compass, Users, Rocket, Layers];

export function AboutSection({ t }: AboutSectionProps) {
  const awards = t.heritageAwards ?? [];
  const media = t.mediaCoverage ?? [];

  return (
    <section
      id="about"
      className="bg-white py-16 transition-colors duration-200 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:space-y-24 sm:px-6 lg:px-8">
        {/* Block 1: Editorial Intro & Club Background (Spacious 2-part header) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
              {t.eyebrow}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl sm:leading-[1.16]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.heading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.lead}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/75 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0D1322]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-cyan-400">
                  {t.heritageLabel}
                </span>
                <Building2 className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-[15px]">
                {t.heritageText}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.schoolLabel}
                </span>
                <a
                  href={SITE_LINKS.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B1220] transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-300"
                >
                  <span>{t.schoolValue}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Block 2: Horizontal Milestones Row */}
        <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-blue-700 uppercase dark:text-cyan-400">
                ROADMAP // 2026
              </p>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.milestonesTitle}
              </h2>
            </div>
          </div>

          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-10 left-10 hidden h-px bg-gradient-to-r from-emerald-400/60 via-blue-400/60 to-purple-400/60 md:block"
            />
            <div className="grid gap-5 md:grid-cols-3 md:gap-6">
              {t.milestones.map((item, idx) => {
                const isUpcoming = item.status === "upcoming";
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-blue-300/80 dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-3 w-3 shrink-0 rounded-full ring-4 ring-white dark:ring-[#0D1322] ${
                              isUpcoming
                                ? "bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400"
                                : "bg-emerald-500"
                            }`}
                          />
                          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {item.period}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isUpcoming
                              ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-cyan-300 dark:ring-blue-500/30"
                              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30"
                          }`}
                        >
                          {!isUpcoming && <CheckCircle2 className="h-3 w-3" />}
                          {item.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-bold text-[#0B1220] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Block 3: Startup Operating Pillars (Spacious Dedicated Section Below) */}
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

        {/* Block 4: Predecessor Club Achievements (Artemis Sports Tech Club) */}
        {awards.length > 0 && (
          <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
            <div className="max-w-3xl">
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

            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {awards.map((award, idx) => (
                <motion.article
                  key={award.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-250 hover:border-blue-300/90 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                      src={award.image}
                      alt={award.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B1220]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                      {idx === 0 ? (
                        <Trophy className="h-3.5 w-3.5 text-amber-400" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-cyan-300" />
                      )}
                      <span>{award.badge}</span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                      {award.year}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#0B1220] dark:text-white">
                      {award.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {award.caption}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Block 5: Press & Media Coverage */}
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
