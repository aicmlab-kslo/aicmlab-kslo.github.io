import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { SiteContent } from "@/data/content";

interface HeroSectionProps {
  t: SiteContent["hero"];
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white"
    >
      {/* Subtle architectural dot grid & soft brand ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-dot-grid [mask-image:radial-gradient(ellipse_70%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[520px] rounded-full bg-gradient-to-br from-blue-500/10 via-cyan-400/10 to-purple-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Primary Hero Typography */}
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
              </span>
              <span>{t.badge}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mt-7"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase sm:text-sm">
                {t.clubNamePrimary}
              </p>
              <h1
                className="mt-3 text-4xl font-bold tracking-tight text-[#0B1220] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed"
            >
              {t.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-[#0B1220]"
              >
                <span>{t.ctaSecondary}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Brand Emblem Card (Asymmetric Studio Touch) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-mono text-[11px] font-medium text-slate-400">
                  STUDIO // IDENTITY
                </span>
                <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              </div>
              <div className="my-5 flex items-center justify-center rounded-xl bg-slate-50/80 p-4">
                <img
                  src="/images/aicmlab-logo.webp"
                  alt="AICMLAB Official Emblem"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold text-[#0B1220]">
                {t.clubNameSecondary}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                User → Creator · GenAI Studio
              </p>
            </div>
          </motion.div>
        </div>

        {/* Hairline Startup Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-14 grid grid-cols-1 divide-y divide-slate-200/90 overflow-hidden rounded-2xl border border-slate-200/90 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {t.metrics.map((metric, idx) => (
            <div
              key={metric.value}
              className={`p-5 sm:p-6 ${
                idx >= 2 ? "sm:border-t sm:border-slate-200/90 lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-slate-200/90" : ""}`}
            >
              <div
                className="text-xl font-bold tracking-tight text-[#0B1220] sm:text-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-800">
                {metric.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-slate-500">
                {metric.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
