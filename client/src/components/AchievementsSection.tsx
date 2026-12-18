import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Mic,
  Newspaper,
  PlayCircle,
  Presentation,
  Trophy,
  Tv,
} from "lucide-react";
import type {
  HeritageAward,
  Lang,
  MediaCoverage,
  SiteContent,
} from "@/data/content";

interface AchievementsSectionProps {
  t: SiteContent["about"];
  lang: Lang;
}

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

function getMediaVisual(item: MediaCoverage, lang: Lang) {
  if (item.type === "video" || item.url.includes("youtube")) {
    return {
      Icon: Tv,
      SubIcon: PlayCircle,
      badge: lang === "zh" ? "電視專訪節錄" : "TV Interview",
      headerBg:
        "bg-gradient-to-br from-rose-50 via-red-50/70 to-orange-50/40 dark:from-rose-500/15 dark:via-red-500/10 dark:to-slate-900/60",
      iconWrap:
        "bg-rose-600 text-white shadow-sm shadow-rose-500/20 dark:bg-rose-500 dark:text-white",
      pillClass:
        "bg-rose-100/90 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
    };
  }

  if (item.url.includes("news.gov.hk")) {
    return {
      Icon: Landmark,
      SubIcon: Newspaper,
      badge: lang === "zh" ? "政府新聞網專題" : "Gov Feature",
      headerBg:
        "bg-gradient-to-br from-emerald-50 via-teal-50/70 to-cyan-50/40 dark:from-emerald-500/15 dark:via-teal-500/10 dark:to-slate-900/60",
      iconWrap:
        "bg-emerald-600 text-white shadow-sm shadow-emerald-500/20 dark:bg-emerald-500 dark:text-[#070B14]",
      pillClass:
        "bg-emerald-100/90 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
    };
  }

  return {
    Icon: BookOpenText,
    SubIcon: Newspaper,
    badge: lang === "zh" ? "報章專欄報導" : "Press Feature",
    headerBg:
      "bg-gradient-to-br from-blue-50 via-indigo-50/70 to-sky-50/40 dark:from-blue-500/15 dark:via-indigo-500/10 dark:to-slate-900/60",
    iconWrap:
      "bg-blue-600 text-white shadow-sm shadow-blue-500/20 dark:bg-cyan-400 dark:text-[#070B14]",
    pillClass:
      "bg-blue-100/90 text-blue-700 dark:bg-cyan-500/20 dark:text-cyan-300",
  };
}

export function AchievementsSection({ t, lang }: AchievementsSectionProps) {
  const awards = t.heritageAwards ?? [];
  const media = t.mediaCoverage ?? [];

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
      const cardStep = firstCard.offsetWidth + 24;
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
      id="achievements"
      className="bg-white py-16 transition-colors duration-200 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:space-y-24 sm:px-6 lg:px-8">
        {/* Block 1: Predecessor Club Achievements — Single-Row Horizontal Carousel */}
        {awards.length > 0 && (
          <div>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
                  {t.heritageAwardsEyebrow}
                </p>
                <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
                  {t.heritageAwardsTitle}
                </h1>
                <p className="mt-3 max-w-3xl text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {t.heritageAwardsSubtitle}
                </p>
              </div>

              {/* Arrow Controls */}
              <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-auto">
                <span className="mr-1 font-mono text-xs font-medium text-slate-400 tabular-nums dark:text-slate-500">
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
                      {award.gallery && award.gallery.length > 1 ? (
                        <div className="flex h-full w-full flex-col gap-1">
                          <div className="relative min-h-0 flex-[1.5] overflow-hidden">
                            <img
                              src={award.gallery[0].src}
                              alt={award.gallery[0].alt}
                              loading="lazy"
                              className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${award.gallery[0].position ?? "object-center"}`}
                            />
                          </div>
                          <div className="flex min-h-0 flex-1 gap-1">
                            {award.gallery.slice(1, 3).map((photo) => (
                              <div
                                key={photo.src}
                                className="relative min-h-0 flex-1 overflow-hidden"
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  loading="lazy"
                                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${photo.position ?? "object-center"}`}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <img
                          src={award.image}
                          alt={award.imageAlt}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${award.imagePosition ?? "object-center"}`}
                        />
                      )}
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

        {/* Block 2: Press & Media Coverage with Distinctive Visual Outlet Icons */}
        {media.length > 0 && (
          <div className="border-t border-slate-200/80 pt-14 dark:border-slate-800">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-700 uppercase dark:text-cyan-400">
                  PRESS &amp; INTERVIEWS
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl">
                  {t.mediaTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {t.mediaSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {media.map((item) => {
                const visual = getMediaVisual(item, lang);
                const MainIcon = visual.Icon;
                const SubIcon = visual.SubIcon;

                return (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1322] dark:hover:border-cyan-500/40"
                  >
                    {/* Visual Outlet Icon Header Strip */}
                    <div
                      className={`relative flex items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-4 dark:border-slate-800/80 ${visual.headerBg}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${visual.iconWrap}`}
                        >
                          <MainIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${visual.pillClass}`}
                          >
                            <SubIcon className="h-3 w-3" />
                            <span>{visual.badge}</span>
                          </span>
                          <div className="mt-1 truncate text-xs font-bold text-[#0B1220] dark:text-white">
                            {item.outlet}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                        {item.date}
                      </span>
                    </div>

                    {/* Content Body */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="text-base font-bold leading-snug text-[#0B1220] transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-cyan-300">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3.5 font-mono text-xs font-semibold text-[#0B1220] transition-colors group-hover:text-blue-700 dark:border-slate-800/80 dark:text-white dark:group-hover:text-cyan-300">
                        <span>{item.cta}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
