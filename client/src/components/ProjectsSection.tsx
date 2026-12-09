import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  Target,
  UserCheck,
} from "lucide-react";
import { SITE_LINKS, type SiteContent } from "@/data/content";

interface ProjectsSectionProps {
  t: SiteContent["projects"];
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase">
              {t.eyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.heading}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              {t.subheading}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{t.liveCountLabel}</span>
          </div>
        </div>

        {/* Flagship Live Project Card(s) */}
        <div className="mt-10 space-y-8">
          {t.liveProjects.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:border-blue-300/90 hover:shadow-md"
            >
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-3.5 sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {project.code}
                  </span>
                  <span className="h-3.5 w-px bg-slate-200" />
                  <span className="font-mono text-xs font-medium text-blue-700">
                    {t.flagshipBadge}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    </span>
                    {project.statusLabel}
                  </span>
                </div>
              </div>

              {/* Card Body: Asymmetric 12-Col Split */}
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                {/* Left 7 cols: Project Copy, Features, Developer & CTA */}
                <div className="lg:col-span-7">
                  <h3
                    className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-blue-700"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
                    </a>
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-500">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-relaxed">
                    {project.summary}
                  </p>

                  <blockquote className="mt-4 border-l-2 border-blue-600 pl-4 text-sm font-medium text-[#0B1220] sm:text-[15px]">
                    {project.quote}
                  </blockquote>

                  {/* Feature Tags */}
                  <div className="mt-6">
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      {t.featuresLabel}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Developer Credit */}
                  <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white">
                        <UserCheck className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-medium text-slate-500">
                          {t.developerLabel}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-[#0B1220]">
                          {project.developerName}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-600">
                          {project.developerRoles.map((role, i) => (
                            <span key={role} className="inline-flex items-center">
                              {i > 0 && (
                                <span className="mr-2 text-slate-300">·</span>
                              )}
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Launch Link Action */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700"
                    >
                      <span>{project.urlDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right 5 cols: Interactive Authentic Product Telemetry Preview */}
                <div className="lg:col-span-5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all duration-300 hover:border-blue-300 hover:bg-slate-50/90 sm:p-5"
                    aria-label={`${project.name} — ${project.ctaLabel}`}
                  >
                    {/* Mini App Window Chrome */}
                    <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="ml-1.5 font-mono text-[11px] font-medium text-slate-600">
                          {project.preview.headerLabel}
                        </span>
                      </div>
                      <span className="rounded bg-blue-600/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                        {project.preview.liveTag}
                      </span>
                    </div>

                    {/* Simulated Clean Telemetry Interface */}
                    <div className="mt-4 space-y-3">
                      {/* Camera & Shot Metric Row */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                          <div className="flex items-center justify-between text-slate-400">
                            <Camera className="h-4 w-4 text-blue-600" />
                            <span className="font-mono text-[10px] text-emerald-600">
                              LIVE
                            </span>
                          </div>
                          <div className="mt-3 text-xs font-semibold text-[#0B1220]">
                            {project.features[0]}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                            60fps · Local Rec
                          </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                          <div className="flex items-center justify-between text-slate-400">
                            <Target className="h-4 w-4 text-purple-600" />
                            <span className="font-mono text-[10px] text-slate-400">
                              REALHIT
                            </span>
                          </div>
                          <div className="mt-2.5 flex items-baseline gap-1">
                            <span
                              className="text-2xl font-bold text-[#0B1220]"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              18
                            </span>
                            <span className="text-[11px] font-medium text-slate-500">
                              {project.preview.metricUnit}
                            </span>
                          </div>
                          <div className="font-mono text-[10px] text-slate-400">
                            {project.preview.metricLabel}
                          </div>
                        </div>
                      </div>

                      {/* 3-Joint Range Verification Panel */}
                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#0B1220]">
                            {project.preview.jointsLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            {project.preview.jointsStatus}
                          </span>
                        </div>

                        <div className="mt-3 space-y-2">
                          {project.preview.joints.map((joint) => (
                            <div
                              key={joint.name}
                              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
                            >
                              <span className="font-medium text-slate-700">
                                {joint.name}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-semibold text-[#0B1220]">
                                  {joint.angle}
                                </span>
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                          {project.preview.ruleCaption}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Reserved Pipeline Slots for Upcoming 2026 Member Projects */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[#0B1220]">
                {t.pipelineTitle}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                {t.pipelineSubtitle}
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400">
              COHORT 2026 · PIPELINE
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.upcomingSlots.map((slot, idx) => (
              <motion.div
                key={slot.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-6 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      {slot.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      <Clock className="h-3 w-3 text-blue-600" />
                      {slot.statusLabel}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] font-medium text-blue-700">
                    {slot.batch}
                  </p>
                  <h4 className="mt-1 text-base font-bold text-[#0B1220]">
                    {slot.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {slot.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3.5 font-mono text-[11px] text-slate-500">
                  {slot.target}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Minimalist Collaboration CTA Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-slate-700">
              {t.inquireText}
            </p>
            <a
              href={`mailto:${SITE_LINKS.email}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:border-blue-600 hover:text-blue-700"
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
