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
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column: Origin + Milestones */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase">
                {t.eyebrow}
              </p>
              <h2
                className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl sm:leading-[1.15]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.lead}
              </p>

              {/* Origin & School Card */}
              <div className="mt-7 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {t.heritageLabel}
                  </span>
                  <Building2 className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {t.heritageText}
                </p>
                <div className="mt-4 border-t border-slate-200/80 pt-3.5">
                  <div className="text-[11px] font-medium text-slate-500">
                    {t.schoolLabel}
                  </div>
                  <a
                    href={SITE_LINKS.schoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#0B1220] transition-colors hover:text-blue-700"
                  >
                    <span>{t.schoolValue}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Milestones Timeline */}
              <div className="mt-8">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  {t.milestonesTitle}
                </h3>
                <ol className="mt-4 space-y-4 border-l border-slate-200 pl-5">
                  {t.milestones.map((item) => {
                    const isUpcoming = item.status === "upcoming";
                    return (
                      <li key={item.title} className="relative">
                        <span
                          className={`absolute -left-[25px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-white ${
                            isUpcoming
                              ? "bg-gradient-to-r from-blue-600 to-purple-600"
                              : "bg-emerald-500"
                          }`}
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-medium text-slate-500">
                            {item.period}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                              isUpcoming
                                ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                                : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                            }`}
                          >
                            {!isUpcoming && (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {item.statusLabel}
                          </span>
                        </div>
                        <h4 className="mt-1 text-sm font-semibold text-[#0B1220]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {t.pillarsTitle}
              </h3>
              <span className="font-mono text-xs text-slate-400">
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
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-blue-300/90 hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/70 group-hover:text-blue-700">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                          {pillar.tag}
                        </span>
                      </div>

                      <div className="mt-5">
                        <span className="font-mono text-xs font-semibold text-blue-600">
                          {pillar.index}
                        </span>
                        <h4 className="mt-1 text-lg font-bold tracking-tight text-[#0B1220]">
                          {pillar.title}
                        </h4>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                          {pillar.subtitle}
                        </p>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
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
