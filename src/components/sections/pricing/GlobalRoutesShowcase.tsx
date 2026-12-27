import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Clock, Compass, MapPin, Sparkles, X } from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import Media from "@/components/kit/Media";
import useMenuDialog from "@/components/kit/useMenuDialog";
import {
  GLOBAL_ROUTES,
  REGIONS,
  TOTAL_CONCEPTS_COUNT,
  type DestinationRoute,
  type MediaKind,
  type RegionId,
  type TourConcept,
} from "@/data/globalRoutes";

type GlobalRoutesShowcaseProps = {
  onSelectInquiry: (destinationLabel: string) => void;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];
const INITIAL_VISIBLE = 6;

function mediaBadgeLabel(kind: MediaKind): string {
  return kind === "ai-illustration" ? "AI Illustration · Concept" : "Illustrative Concept";
}

function shortDuration(duration: string): string {
  return duration.split("·")[0]?.trim() || duration;
}

export default function GlobalRoutesShowcase({ onSelectInquiry }: GlobalRoutesShowcaseProps) {
  const reduce = useReducedMotion();
  const [activeRegion, setActiveRegion] = useState<RegionId>("all");
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>("all");
  const [expandedAll, setExpandedAll] = useState(false);
  const [detailRouteId, setDetailRouteId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const regionCounts = useMemo(() => {
    const counts: Record<RegionId, number> = {
      all: GLOBAL_ROUTES.length,
      asia: 0,
      caribbean: 0,
      "central-america-mexico": 0,
      europe: 0,
      "north-africa": 0,
    };
    for (const route of GLOBAL_ROUTES) {
      counts[route.region] += 1;
    }
    return counts;
  }, []);

  const destinationOptions = useMemo(() => {
    return [...GLOBAL_ROUTES].sort((a, b) => a.country.localeCompare(b.country));
  }, []);

  const activeRegionLabel = useMemo(() => {
    return REGIONS.find((r) => r.id === activeRegion)?.label ?? "All Regions";
  }, [activeRegion]);

  const filteredRoutes = useMemo(() => {
    return GLOBAL_ROUTES.filter((route) => {
      if (activeRegion !== "all" && route.region !== activeRegion) return false;
      if (selectedDestinationId !== "all" && route.id !== selectedDestinationId) return false;
      return true;
    });
  }, [activeRegion, selectedDestinationId]);

  const isFiltering = activeRegion !== "all" || selectedDestinationId !== "all";
  const visibleRoutes = isFiltering || expandedAll ? filteredRoutes : filteredRoutes.slice(0, INITIAL_VISIBLE);
  const remainingCount = Math.max(0, filteredRoutes.length - visibleRoutes.length);
  const destinationSelectValue =
    selectedDestinationId !== "all"
      ? selectedDestinationId
      : activeRegion !== "all"
        ? "__region__"
        : expandedAll
          ? "all"
          : "";

  const detailIndex = useMemo(
    () => (detailRouteId ? GLOBAL_ROUTES.findIndex((r) => r.id === detailRouteId) : -1),
    [detailRouteId],
  );
  const detailRoute: DestinationRoute | null = detailIndex >= 0 ? GLOBAL_ROUTES[detailIndex] : null;

  useMenuDialog(Boolean(detailRoute), modalRef, () => setDetailRouteId(null));

  const handleRegionChange = (region: RegionId) => {
    setActiveRegion(region);
    setSelectedDestinationId("all");
    if (region === "all") {
      setExpandedAll(true);
    }
  };

  const handleDestinationChange = (value: string) => {
    if (value === "all") {
      setActiveRegion("all");
      setSelectedDestinationId("all");
      setExpandedAll(true);
      return;
    }
    if (!value || value === "__region__") return;
    setActiveRegion("all");
    setSelectedDestinationId(value);
  };

  const handleResetFilters = () => {
    setActiveRegion("all");
    setSelectedDestinationId("all");
    setExpandedAll(false);
  };

  const handleInquire = (route: DestinationRoute, concept?: TourConcept) => {
    const label = concept
      ? `${route.country} (${route.hubs}) — ${concept.title}`
      : `${route.country} — ${route.hubs}`;
    setDetailRouteId(null);
    onSelectInquiry(label);
  };

  const stepDetail = (delta: number) => {
    if (detailIndex < 0) return;
    const next = (detailIndex + delta + GLOBAL_ROUTES.length) % GLOBAL_ROUTES.length;
    setDetailRouteId(GLOBAL_ROUTES[next].id);
    if (modalRef.current) {
      const scroller = modalRef.current.querySelector<HTMLElement>("[data-route-scroller]");
      scroller?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section
      aria-label="Global Routes"
      className="relative z-10 -mt-16 text-secondary-foreground"
    >
      <div className="relative z-10 bg-secondary py-[var(--section-space)] [clip-path:polygon(4rem_0,calc(100%-4rem)_0,100%_4rem,100%_100%,0_100%,0_4rem)]">
        <div className="mx-auto w-[var(--container)]">
          <EraTitle text="Global Routes" script="explore" rule className="max-w-[4.05em]" />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mx-auto mt-6 flex max-w-[46rem] flex-col items-center gap-4 text-center"
          >
            <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-secondary-foreground">
              A prospective international partnership portfolio spanning 18 destinations and{" "}
              {TOTAL_CONCEPTS_COUNT} illustrative tour concepts designed for independent local operators.
            </p>
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
              <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                Prospective concepts subject to supplier qualification · Illustrations and photography do not represent active tours
              </span>
            </p>
          </motion.div>

          <dl className="mx-auto mt-10 grid max-w-[54rem] grid-cols-2 border-y border-secondary-foreground/20 py-5 text-center sm:grid-cols-4">
            <div className="flex flex-col gap-1 border-r border-secondary-foreground/15 px-3 py-1 sm:py-0">
              <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">Destinations</dt>
              <dd className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none tabular-nums">
                {GLOBAL_ROUTES.length}
              </dd>
            </div>
            <div className="flex flex-col gap-1 px-3 py-1 sm:border-r sm:border-secondary-foreground/15 sm:py-0">
              <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">Regions</dt>
              <dd className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none tabular-nums">
                {REGIONS.length - 1}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-r border-t border-secondary-foreground/15 px-3 pt-4 pb-1 sm:border-t-0 sm:py-0">
              <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">Tour Concepts</dt>
              <dd className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none tabular-nums">
                {TOTAL_CONCEPTS_COUNT}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-secondary-foreground/15 px-3 pt-4 pb-1 sm:border-t-0 sm:py-0">
              <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">Status</dt>
              <dd className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.15]">
                Prospective
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-6 border-b border-secondary-foreground/20 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Filter by Region
              </p>
              <div
                role="tablist"
                aria-label="Filter destinations by region"
                className="flex flex-wrap gap-2"
              >
                {REGIONS.map((region) => {
                  const active = activeRegion === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleRegionChange(region.id)}
                      className={`inline-flex min-h-[2.35rem] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-secondary-foreground/30 bg-transparent text-secondary-foreground hover:border-secondary-foreground"
                      }`}
                    >
                      <span>{region.label}</span>
                      <span className="tabular-nums opacity-70">{regionCounts[region.id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-5">
              <label className="flex min-w-[15rem] flex-col gap-1.5">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Jump to Destination
                </span>
                <select
                  value={destinationSelectValue}
                  onChange={(e) => handleDestinationChange(e.target.value)}
                  className="cursor-pointer border-0 border-b border-secondary-foreground/40 bg-transparent py-2 pr-6 text-[length:var(--text-small)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                >
                  {destinationSelectValue === "" && (
                    <option value="" disabled hidden className="bg-secondary text-secondary-foreground">
                      Choose a destination ({destinationOptions.length})
                    </option>
                  )}
                  {destinationSelectValue === "__region__" && (
                    <option value="__region__" disabled hidden className="bg-secondary text-secondary-foreground">
                      {activeRegionLabel} ({regionCounts[activeRegion]})
                    </option>
                  )}
                  <option value="all" className="bg-secondary text-secondary-foreground">
                    All destinations ({destinationOptions.length})
                  </option>
                  {destinationOptions.map((route) => (
                    <option
                      key={route.id}
                      value={route.id}
                      className="bg-secondary text-secondary-foreground"
                    >
                      {route.country} — {route.hubs}
                    </option>
                  ))}
                </select>
              </label>

              {isFiltering && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn-link self-start sm:mb-2 sm:self-end"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground"
          >
            <p className="tabular-nums">
              Showing {visibleRoutes.length} of {filteredRoutes.length} destination
              {filteredRoutes.length === 1 ? "" : "s"}
            </p>
            <p>Select any destination to view its full illustrative tour concepts</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleRoutes.map((route, i) => (
                <motion.article
                  key={route.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EASE, delay: Math.min(i, 5) * 0.04 }}
                  className="group flex h-full flex-col border border-secondary-foreground/20 bg-background/55 text-foreground transition-colors duration-500 hover:border-secondary-foreground/55"
                >
                  <button
                    type="button"
                    onClick={() => setDetailRouteId(route.id)}
                    aria-label={`View ${route.country} illustrative tour concepts`}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-muted text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground"
                  >
                    <Media
                      src={route.coverImageSrc}
                      alt={route.coverImageAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 border border-foreground/15 bg-background/90 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-foreground backdrop-blur-[2px]">
                      {mediaBadgeLabel(route.coverMediaKind)}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      <span>{route.regionLabel}</span>
                      <span className="tabular-nums">{route.concepts.length} concepts</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailRouteId(route.id)}
                      className="mt-3 cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] text-foreground transition-opacity duration-300 group-hover:opacity-75">
                        {route.country}
                      </h3>
                    </button>

                    <p className="mt-1.5 flex items-center gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      <span>{route.hubs}</span>
                    </p>

                    <p className="mt-3 text-[length:var(--text-small)] leading-[1.55] text-foreground/85">
                      {route.summary}
                    </p>

                    <ul className="mt-5 flex flex-col divide-y divide-foreground/12 border-t border-foreground/15">
                      {route.concepts.map((concept) => (
                        <li key={concept.id}>
                          <button
                            type="button"
                            onClick={() => setDetailRouteId(route.id)}
                            className="flex w-full cursor-pointer items-start justify-between gap-3 py-2.5 text-left transition-colors duration-200 hover:text-primary"
                          >
                            <span className="text-[0.8125rem] leading-[1.35]">{concept.title}</span>
                            <span className="shrink-0 whitespace-nowrap pt-0.5 text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground tabular-nums">
                              {shortDuration(concept.duration)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-foreground/15 pt-5">
                      <button
                        type="button"
                        onClick={() => setDetailRouteId(route.id)}
                        className="btn-link cursor-pointer"
                      >
                        View Concepts
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInquire(route)}
                        className="btn-secondary min-h-[2.35rem] border-foreground/35 px-4 text-[0.6875rem]"
                      >
                        Explore Partnership
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {!isFiltering && filteredRoutes.length > INITIAL_VISIBLE && (
            <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center gap-3 text-center">
              <button
                type="button"
                onClick={() => setExpandedAll((v) => !v)}
                className="btn-secondary border-secondary-foreground/40"
              >
                {expandedAll
                  ? "Show Featured 6 Destinations"
                  : `Explore All ${filteredRoutes.length} Destinations (${remainingCount} More)`}
              </button>
              <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">
                {expandedAll
                  ? "Showing the complete prospective portfolio across 5 regions"
                  : "Browse by region above or expand to explore the full 18-destination portfolio"}
              </p>
            </div>
          )}

          {isFiltering && filteredRoutes.length === 0 && (
            <div className="mt-12 flex flex-col items-center gap-4 border border-secondary-foreground/20 py-14 text-center">
              <Compass className="size-8 text-muted-foreground" aria-hidden="true" />
              <p className="text-[length:var(--text-body)] text-secondary-foreground">
                No destinations match the selected filter.
              </p>
              <button type="button" onClick={handleResetFilters} className="btn-secondary">
                Show All 18 Destinations
              </button>
            </div>
          )}

          <p className="mx-auto mt-10 max-w-[48rem] text-center text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
            All destinations and tour experiences presented here are prospective concepts for trade
            partnership exploration. LocalPassport does not offer consumer bookings, confirmed
            pricing, or active operated departures on this site; every itinerary requires independent
            supplier qualification and mutual agreement.
          </p>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {detailRoute && (
              <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="route-detail-title">
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setDetailRouteId(null)}
                  className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
                />

                <motion.div
                  ref={modalRef}
                  initial={reduce ? { opacity: 0 } : { x: "100%" }}
                  animate={reduce ? { opacity: 1 } : { x: "0%" }}
                  exit={reduce ? { opacity: 0 } : { x: "100%" }}
                  transition={{ duration: 0.55, ease: [0.75, 0, 0.25, 1] }}
                  className="relative z-10 flex h-full w-full max-w-[56rem] flex-col border-l border-foreground/20 bg-background text-foreground"
                >
                  <div className="flex shrink-0 items-start justify-between gap-4 border-b border-foreground/15 px-[var(--gutter)] py-5">
                    <div className="min-w-0">
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {detailRoute.regionLabel} · {detailRoute.concepts.length} Illustrative Concepts
                      </p>
                      <h2
                        id="route-detail-title"
                        className="mt-1.5 text-[length:var(--text-h2)] uppercase leading-[0.95] text-foreground"
                      >
                        {detailRoute.country}
                      </h2>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                        <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{detailRoute.hubs}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailRouteId(null)}
                      aria-label="Close destination concepts"
                      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/30 text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div
                    data-route-scroller=""
                    data-lenis-prevent=""
                    className="flex-1 overflow-y-auto px-[var(--gutter)] py-8"
                  >
                    <p className="max-w-[44rem] text-[length:var(--text-body)] leading-[1.6] text-foreground/90">
                      {detailRoute.summary}
                    </p>

                    <div className="mt-5 flex items-start gap-3 border border-foreground/20 bg-secondary/60 px-4 py-3 text-[0.8125rem] leading-[1.5] text-foreground/85">
                      <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <p>
                        Prospective concept showcase — imagery clearly marks AI illustrations versus
                        illustrative destination photography. Indicative durations are conceptual only
                        and subject to independent supplier qualification.
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-10">
                      {detailRoute.concepts.map((concept, idx) => (
                        <article
                          key={concept.id}
                          className="grid grid-cols-1 gap-5 border-t border-foreground/15 pt-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-start"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                            <Media
                              src={concept.imageSrc}
                              alt={concept.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="size-full object-cover"
                            />
                            <span className="absolute left-3 top-3 border border-foreground/15 bg-background/90 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-foreground backdrop-blur-[2px]">
                              {mediaBadgeLabel(concept.mediaKind)}
                            </span>
                          </div>

                          <div className="flex flex-col">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                              <span className="tabular-nums">0{idx + 1}</span>
                              <span aria-hidden="true">·</span>
                              <span>{concept.category}</span>
                            </div>

                            <h3 className="mt-2.5 text-[length:var(--text-h3)] uppercase leading-[1.05] text-foreground">
                              {concept.title}
                            </h3>

                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[length:var(--text-small)] text-muted-foreground">
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                                {concept.hub}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                                {concept.duration} (indicative)
                              </span>
                            </div>

                            <p className="mt-3 text-[length:var(--text-small)] leading-[1.6] text-foreground/85">
                              {concept.description}
                            </p>

                            <div className="mt-5">
                              <button
                                type="button"
                                onClick={() => handleInquire(detailRoute, concept)}
                                className="btn-link cursor-pointer"
                              >
                                Inquire about this concept
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-foreground/15 bg-background px-[var(--gutter)] py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepDetail(-1)}
                        aria-label="Previous destination"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-foreground/30 text-foreground transition-colors duration-300 hover:border-foreground"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                      </button>
                      <span className="px-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                        {detailIndex + 1} / {GLOBAL_ROUTES.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepDetail(1)}
                        aria-label="Next destination"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-foreground/30 text-foreground transition-colors duration-300 hover:border-foreground"
                      >
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleInquire(detailRoute)}
                      className="btn-primary"
                    >
                      Inquire Now
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
