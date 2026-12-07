import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, ShieldAlert, Wind, X } from 'lucide-react';
import { YogasanaIcon } from './YogasanaIcon';
import {
  YOGA_CATEGORIES,
  YOGA_POSTURES,
  type YogaCategory,
  type YogaPosture,
} from '../data/yogasanaData';

const PostureSketchImage: React.FC<{
  src: string;
  alt: string;
  title: string;
  className?: string;
}> = ({ src, alt, title, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center text-on-surface-variant ${className}`}
      >
        <YogasanaIcon className="w-7 h-7 text-primary mb-2" />
        <span className="font-headline font-semibold text-[18px] text-on-surface">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const YogasanaView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | YogaCategory>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activePosture, setActivePosture] = useState<YogaPosture | null>(null);

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const normalizeText = (value: string) =>
    value
      .toLowerCase()
      .replace(/[-–/]+/g, ' ')
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const matchingPostures = useMemo(() => {
    const normalized = normalizeText(trimmedQuery);
    const byCategory =
      selectedCategory === 'all'
        ? YOGA_POSTURES
        : YOGA_POSTURES.filter((p) => p.category === selectedCategory);

    if (!normalized) return byCategory;

    const tokens = normalized.split(' ').filter(Boolean);
    return byCategory.filter((pose) => {
      const combined = normalizeText(
        [
          pose.englishName,
          pose.sanskritName,
          pose.categoryLabel,
          pose.focusTag,
          pose.timing,
          pose.summary,
          pose.benefits.join(' '),
          pose.steps.join(' '),
          pose.breathCue,
          pose.caution,
        ].join(' ')
      );
      return tokens.every((t) => combined.includes(t));
    });
  }, [selectedCategory, trimmedQuery]);

  const groupedSections = useMemo(() => {
    const targetCategories =
      selectedCategory === 'all'
        ? YOGA_CATEGORIES
        : YOGA_CATEGORIES.filter((c) => c.id === selectedCategory);

    return targetCategories
      .map((meta) => ({
        meta,
        postures: matchingPostures.filter((p) => p.category === meta.id),
      }))
      .filter((group) => group.postures.length > 0);
  }, [matchingPostures, selectedCategory]);

  const activeIndex = activePosture
    ? matchingPostures.findIndex((p) => p.id === activePosture.id)
    : -1;

  useEffect(() => {
    if (!activePosture) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePosture(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePosture]);

  return (
    <section
      aria-labelledby="yogasana-heading"
      className="flex flex-col gap-6"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
            Mindful movement &amp; restorative care
          </span>
          <h2
            id="yogasana-heading"
            className="font-headline font-semibold text-[26px] sm:text-[30px] leading-9 text-on-surface text-balance"
          >
            Yogasana for pregnancy, recovery, cycle balance &amp; menopause
          </h2>
          <p className="font-body text-[14px] leading-5 text-on-surface-variant max-w-2xl text-pretty">
            Gentle postures organized by life stage and cycle rhythm, illustrated as clean line-sketched references with breath cues and safety notes.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-[300px] shrink-0">
          <Search
            className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) {
                setSearchQuery('');
              }
            }}
            placeholder="Search postures, Sanskrit names..."
            aria-label="Search yoga postures"
            className="w-full min-h-[42px] rounded-full border border-outline-variant bg-surface-container-lowest pl-10 pr-10 py-2 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear posture search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Segregated Stage Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter yoga postures by stage"
        className="flex flex-wrap items-center gap-2 border-b border-outline-variant pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-4 py-2 font-label text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
            selectedCategory === 'all'
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:border-primary/60 hover:text-on-surface'
          }`}
        >
          All stages ({YOGA_POSTURES.length})
        </button>

        {YOGA_CATEGORIES.map((cat) => {
          const count = YOGA_POSTURES.filter(
            (p) => p.category === cat.id
          ).length;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                setSelectedCategory((prev) =>
                  prev === cat.id ? 'all' : cat.id
                )
              }
              className={`rounded-full px-4 py-2 font-label text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:border-primary/60 hover:text-on-surface'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Empty Search State */}
      {groupedSections.length === 0 ? (
        <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 text-center flex flex-col items-center gap-3">
          <YogasanaIcon className="w-7 h-7 text-on-surface-variant" />
          <p className="font-body text-[15px] text-on-surface-variant">
            No postures matched &ldquo;{trimmedQuery}&rdquo;. Try searching for a pose name, Sanskrit term, or stage such as butterfly, bridge, bolster, menopause, or cramps.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="rounded-full bg-secondary-container text-on-secondary-container px-5 py-2 font-label text-[13px] font-bold hover:bg-surface-variant transition-colors"
          >
            Reset posture filters
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {groupedSections.map(({ meta, postures }) => (
            <section
              key={meta.id}
              aria-labelledby={`yoga-stage-${meta.id}`}
              className="flex flex-col gap-5"
            >
              {/* Stage Header & Safety Note */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-outline-variant/70">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 font-mono text-[12px] font-medium text-primary tabular-nums">
                    <span>{meta.order}</span>
                    <span aria-hidden="true" className="text-on-surface-variant">
                      ·
                    </span>
                    <span className="font-label font-bold">
                      {postures.length}{' '}
                      {postures.length === 1 ? 'posture' : 'postures'}
                    </span>
                  </div>
                  <h3
                    id={`yoga-stage-${meta.id}`}
                    className="font-headline font-semibold text-[24px] leading-8 text-on-surface text-balance"
                  >
                    {meta.label}
                  </h3>
                  <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                    {meta.subtitle}
                  </p>
                </div>

                <p className="font-body text-[13px] leading-5 text-on-surface-variant rounded-[16px] bg-surface-container-low border border-outline-variant px-4 py-3 lg:max-w-[520px] text-pretty">
                  {meta.guidanceNote}
                </p>
              </div>

              {/* Posture Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {postures.map((pose) => (
                  <article
                    key={pose.id}
                    className="group rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-primary/50"
                  >
                    <div>
                      {/* Transparent-background sketched drawing showcase */}
                      <button
                        type="button"
                        onClick={() => setActivePosture(pose)}
                        aria-label={`View steps for ${pose.englishName} (${pose.sanskritName})`}
                        className="w-full aspect-[16/11] bg-surface-container-low/65 border-b border-outline-variant flex items-center justify-center p-4 overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
                      >
                        <PostureSketchImage
                          src={pose.imageSrc}
                          alt={pose.imageAlt}
                          title={pose.englishName}
                          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-6 pb-4 flex flex-col gap-2">
                        {/* Clean unboxed metadata with typographic separator */}
                        <div className="flex flex-wrap items-center gap-1.5 font-label text-[12px] font-bold text-primary">
                          <span>{pose.sanskritName}</span>
                          <span
                            aria-hidden="true"
                            className="text-on-surface-variant"
                          >
                            ·
                          </span>
                          <span className="font-mono font-medium text-on-surface-variant tabular-nums">
                            {pose.timing}
                          </span>
                        </div>

                        <h4 className="font-headline font-semibold text-[22px] leading-7 text-on-surface text-balance">
                          {pose.englishName}
                        </h4>

                        <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
                          {pose.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                      <span className="font-body text-[12px] text-on-surface-variant truncate">
                        {pose.focusTag}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePosture(pose)}
                        className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded whitespace-nowrap shrink-0"
                      >
                        <span>Step-by-step</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Search footer hint when filtering */}
      {isSearching && groupedSections.length > 0 && (
        <div className="flex items-center justify-between pt-2 border-t border-outline-variant text-[13px] font-body text-on-surface-variant">
          <span>
            Showing <strong className="text-on-surface tabular-nums">{matchingPostures.length}</strong>{' '}
            {matchingPostures.length === 1 ? 'posture' : 'postures'} matching &ldquo;{trimmedQuery}&rdquo;
          </span>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="font-label font-bold text-primary hover:underline"
          >
            Clear search
          </button>
        </div>
      )}

      {/* Posture Detail Modal */}
      {activePosture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/45 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="yogasana-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePosture(null);
          }}
        >
          <article className="w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant flex flex-col">
            {/* Sketched Drawing Showcase */}
            <div className="relative w-full h-56 sm:h-64 shrink-0 bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-6">
              <PostureSketchImage
                src={activePosture.imageSrc}
                alt={activePosture.imageAlt}
                title={activePosture.englishName}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                aria-label="Close posture guide"
                onClick={() => setActivePosture(null)}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              <header className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2 font-label text-[12px] font-bold text-primary">
                  <span>{activePosture.categoryLabel}</span>
                  <span aria-hidden="true" className="text-on-surface-variant">
                    ·
                  </span>
                  <span>{activePosture.sanskritName}</span>
                  <span aria-hidden="true" className="text-on-surface-variant">
                    ·
                  </span>
                  <span className="font-mono font-medium text-on-surface-variant tabular-nums">
                    {activePosture.timing}
                  </span>
                </div>
                <h2
                  id="yogasana-modal-title"
                  className="font-headline font-semibold text-[28px] sm:text-[32px] leading-[1.15] text-on-surface text-balance"
                >
                  {activePosture.englishName}
                </h2>
                <p className="font-body text-[15px] leading-6 text-on-surface-variant text-pretty pt-1">
                  {activePosture.summary}
                </p>
              </header>

              {/* Benefits */}
              <div className="rounded-[16px] bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                  Why it helps in this stage
                </span>
                <ul className="flex flex-col gap-1.5 list-disc pl-5 font-body text-[14px] leading-5 text-on-surface">
                  {activePosture.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>

              {/* Step-by-step alignment */}
              <div className="flex flex-col gap-3">
                <h3 className="font-title font-bold text-[17px] leading-6 text-on-surface">
                  Step-by-step practice
                </h3>
                <ol className="flex flex-col gap-2.5">
                  {activePosture.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 font-body text-[15px] leading-6 text-on-surface-variant"
                    >
                      <span className="font-mono text-[12px] font-bold text-primary pt-1 shrink-0 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-pretty">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Breath Cue & Safety Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[16px] bg-surface-container-lowest border border-outline-variant p-4 flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 font-label text-[12px] font-bold text-primary">
                    <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Breath cue</span>
                  </div>
                  <p className="font-body text-[13px] leading-5 text-on-surface-variant text-pretty">
                    {activePosture.breathCue}
                  </p>
                </div>

                <div className="rounded-[16px] bg-surface-container-lowest border border-outline-variant p-4 flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 font-label text-[12px] font-bold text-blood-red">
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Safety &amp; modifications</span>
                  </div>
                  <p className="font-body text-[13px] leading-5 text-on-surface-variant text-pretty">
                    {activePosture.caution}
                  </p>
                </div>
              </div>

              <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <span className="font-body text-[12px] text-on-surface-variant">
                  Move within comfort and stop if you feel sharp pain, dizziness, or shortness of breath.
                </span>
                <div className="flex items-center gap-2">
                  {activeIndex > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActivePosture(matchingPostures[activeIndex - 1])
                      }
                      className="rounded-full border border-outline-variant px-4 py-1.5 font-label text-[13px] font-bold text-on-surface hover:bg-surface-container-low"
                    >
                      Previous
                    </button>
                  )}
                  {activeIndex >= 0 &&
                    activeIndex < matchingPostures.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActivePosture(matchingPostures[activeIndex + 1])
                        }
                        className="rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[13px] font-bold hover:bg-surface-variant"
                      >
                        Next posture
                      </button>
                    )}
                </div>
              </footer>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
