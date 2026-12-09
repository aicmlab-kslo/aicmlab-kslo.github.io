import { useState } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Lightbulb, Repeat } from "lucide-react";
import type { SiteContent } from "@/data/content";

interface PhilosophySectionProps {
  t: SiteContent["philosophy"];
}

const PRINCIPLE_ICONS = [Lightbulb, HeartHandshake, Repeat];

export function PhilosophySection({ t }: PhilosophySectionProps) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="philosophy"
      className="bg-white py-14 transition-colors duration-200 dark:bg-[#070B14] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
            {t.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.heading}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        {/* Founder Litmus Test Manifesto Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0D1322]"
        >
          <div className="brand-gradient-line h-1 w-full" />
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
              {t.litmusLabel}
            </p>
            <blockquote
              className="mt-4 text-xl font-bold leading-snug tracking-tight text-[#0B1220] dark:text-white sm:text-3xl sm:leading-snug"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.litmusQuestion}
            </blockquote>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.litmusNote}
            </p>
          </div>
        </motion.div>

        {/* Three Core Philosophy Pillars */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.pillars.map((pillar, idx) => {
            const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1322]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-[#0B1220] dark:bg-slate-800/90 dark:text-cyan-300">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0B1220] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive End-to-End 6-Stage Product Lifecycle */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1322] sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-5 dark:border-slate-800 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-bold text-[#0B1220] dark:text-white">
                {t.lifecycleTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t.lifecycleSubtitle}
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
              STAGE 0{activeStage + 1} / 0{t.lifecycleStages.length}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {t.lifecycleStages.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`group rounded-xl border p-3.5 text-left transition-all ${
                    isActive
                      ? "border-blue-600 bg-blue-50/60 shadow-2xs dark:border-cyan-400/70 dark:bg-cyan-500/10"
                      : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-900"
                  }`}
                >
                  <div
                    className={`font-mono text-xs font-semibold ${
                      isActive
                        ? "text-blue-700 dark:text-cyan-300"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {stage.step}
                  </div>
                  <div
                    className={`mt-1.5 text-sm font-semibold ${
                      isActive
                        ? "text-[#0B1220] dark:text-white"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {stage.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B1220] font-mono text-xs font-semibold text-white dark:bg-cyan-400 dark:text-[#070B14]">
                {t.lifecycleStages[activeStage]?.step}
              </span>
              <span className="text-sm font-bold text-[#0B1220] dark:text-white">
                {t.lifecycleStages[activeStage]?.label}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-right">
              {t.lifecycleStages[activeStage]?.shortDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
