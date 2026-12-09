import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  Rocket,
  Users,
} from "lucide-react";
import { SITE_LINKS, type SiteContent } from "@/data/content";

interface AboutSectionProps {
  t: SiteContent["about"];
}

const PILLAR_ICONS = [Compass, Users, Rocket, Layers];

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-white py-14 transition-colors duration-200 dark:bg-[#070B14] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column: Origin + Milestones */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
                {t.eyebrow}
              </p>
              <h2
                className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl sm:leading-[1.15]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.lead}
              </p>

              {/* Origin & School Card */}
              <div className="mt-7 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#0D1322]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {t.heritageLabel}
                  </span>
                  <Building2 className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {t.heritageText}
                </p>
                <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-slate-800">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t.schoolLabel}
                  </div>
                  <a
                    href={SITE_LINKS.schoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#0B1220] transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-300"
                  >
                    <span>{t.schoolValue}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Milestones Timeline */}
              <div className="mt-8">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {t.milestonesTitle}
                </h3>
                <ol className="mt-4 space-y-4 border-l border-slate-200 pl-5 dark:border-slate-800">
                  {t.milestones.map((item) => {
                    const isUpcoming = item.status === "upcoming";
                    return (
                      <li key={item.title} className="relative">
                        <span
                          className={`absolute -left-[25px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-white dark:ring-[#070B14] ${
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
                            {!isUpcoming && (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {item.statusLabel}
                          </span>
                        </div>
                        <h4 className="mt-1 text-sm font-semibold text-[#0B1220] dark:text-white">
                          {item.title}
                        </h4>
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

          {/* Right Column: Startup Studio 4 Operating Pillars */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {t.pillarsTitle}
              </h3>
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                01 — 04
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-blue-300/90 hover:shadow-sm dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/70 group-hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-cyan-500/40 dark:group-hover:bg-cyan-500/10 dark:group-hover:text-cyan-300">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-400">
                          {pillar.tag}
                        </span>
                      </div>

                      <div className="mt-5">
                        <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                          {pillar.index}
                        </span>
                        <h4 className="mt-1 text-lg font-bold tracking-tight text-[#0B1220] dark:text-white">
                          {pillar.title}
                        </h4>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                          {pillar.subtitle}
                        </p>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
