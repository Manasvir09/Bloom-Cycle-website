import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  CATEGORY_MEDIA,
  HEALTH_ARTICLES,
  type ArticleCategory,
  type HealthArticle,
} from '../data/articlesData';

interface WellnessArticlesSectionProps {
  compact?: boolean;
  onBrowseAll?: () => void;
}

const CategoryImage: React.FC<{
  category: ArticleCategory;
  title: string;
  className?: string;
}> = ({ category, title, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const media = CATEGORY_MEDIA[category];

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-surface-container-low via-surface-container to-surface-variant flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <BookOpen className="w-6 h-6 text-primary mb-1" aria-hidden="true" />
        <span className="font-label text-[12px] font-bold text-on-surface-variant">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={media.imageSrc}
      alt={media.imageAlt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const WellnessArticlesSection: React.FC<WellnessArticlesSectionProps> = ({
  compact = false,
  onBrowseAll,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(null);

  const visualCategories = ARTICLE_CATEGORIES.filter(
    (c): c is { id: ArticleCategory; label: string } => c.id !== 'all'
  );

  const normalizeText = (value: string) =>
    value
      .toLowerCase()
      .replace(/[-/]+/g, ' ')
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const queryMatchesAllCategories = useMemo(() => {
    const normalizedQuery = normalizeText(trimmedQuery);
    if (!normalizedQuery) return HEALTH_ARTICLES;

    const tokens = normalizedQuery.split(' ').filter(Boolean);

    const scored = HEALTH_ARTICLES.map((article, index) => {
      const titleNorm = normalizeText(article.title);
      const categoryNorm = normalizeText(article.categoryLabel);
      const summaryNorm = normalizeText(article.summary);
      const takeawaysNorm = normalizeText(article.keyTakeaways.join(' '));
      const ratingsNorm = normalizeText(
        (article.foodRatings ?? [])
          .map((g) => `${g.tier} ${g.label} ${g.items.join(' ')} ${g.note}`)
          .join(' ')
      );
      const sectionsNorm = normalizeText(
        article.sections.map((s) => `${s.heading} ${s.body}`).join(' ')
      );

      const combined = `${titleNorm} ${categoryNorm} ${summaryNorm} ${takeawaysNorm} ${ratingsNorm} ${sectionsNorm}`;
      const matchesAllTokens = tokens.every((token) => combined.includes(token));
      if (!matchesAllTokens) return null;

      let score = 0;
      if (titleNorm.includes(normalizedQuery)) score += 100;
      if (categoryNorm.includes(normalizedQuery)) score += 50;
      if (tokens.every((t) => titleNorm.includes(t))) score += 40;
      if (tokens.every((t) => `${titleNorm} ${summaryNorm}`.includes(t))) score += 20;
      if (tokens.some((t) => titleNorm.includes(t))) score += 10;

      return { article, score, index };
    }).filter(
      (item): item is { article: HealthArticle; score: number; index: number } =>
        item !== null
    );

    scored.sort((a, b) => b.score - a.score || a.index - b.index);
    return scored.map((item) => item.article);
  }, [trimmedQuery]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'all') return queryMatchesAllCategories;
    return queryMatchesAllCategories.filter(
      (article) => article.category === selectedCategory
    );
  }, [queryMatchesAllCategories, selectedCategory]);

  const displayedArticles =
    compact && selectedCategory === 'all' && !isSearching
      ? filteredArticles.slice(0, 6)
      : filteredArticles;

  const activeIndex = activeArticle
    ? filteredArticles.findIndex((a) => a.id === activeArticle.id)
    : -1;

  return (
    <section
      aria-labelledby="wellness-articles-heading"
      className="flex flex-col gap-6"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
            Women&apos;s health library
          </span>
          <h2
            id="wellness-articles-heading"
            className="font-headline font-semibold text-[26px] leading-8 text-on-surface text-balance"
          >
            Guides for periods, food, pregnancy, menopause &amp; recovery
          </h2>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {!compact && (
            <div className="relative w-full md:w-[300px]">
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
                placeholder="Search articles..."
                aria-label="Search women's health articles"
                className="w-full min-h-[42px] rounded-full border border-outline-variant bg-surface-container-lowest pl-10 pr-10 py-2 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear article search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {compact && onBrowseAll && (
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-primary hover:underline whitespace-nowrap shrink-0"
            >
              <span>All {HEALTH_ARTICLES.length} articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Visual Category Showcase Grid (hidden while actively searching so results appear immediately) */}
      {!isSearching && (
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
          role="tablist"
          aria-label="Browse by health category"
        >
          {visualCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            const media = CATEGORY_MEDIA[cat.id];
            const count = HEALTH_ARTICLES.filter(
              (a) => a.category === cat.id
            ).length;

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
                className={`group text-left rounded-[20px] overflow-hidden border transition-all duration-150 flex flex-col bg-surface-container-lowest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'border-primary ring-2 ring-primary'
                    : 'border-outline-variant hover:border-primary/60'
                }`}
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-low">
                  <CategoryImage
                    category={cat.id}
                    title={cat.label}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2 left-3 right-3 font-mono text-[11px] font-medium text-white/95">
                    {count} guides
                  </span>
                </div>
                <div className="p-3 flex flex-col gap-0.5">
                  <span className="font-title font-bold text-[13px] leading-4 text-on-surface">
                    {cat.label}
                  </span>
                  <span className="font-body text-[11px] leading-4 text-on-surface-variant line-clamp-1">
                    {media.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Search / Category Filter Status Bar */}
      {(isSearching || selectedCategory !== 'all') && (
        <div className="flex flex-col gap-3 rounded-[16px] bg-surface-container-low border border-outline-variant px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-body text-[14px] text-on-surface-variant">
              Showing{' '}
              <strong className="text-on-surface">
                {filteredArticles.length}
              </strong>{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
              {isSearching ? (
                <>
                  {' '}
                  matching <strong className="text-on-surface">&ldquo;{trimmedQuery}&rdquo;</strong>
                </>
              ) : null}
              {selectedCategory !== 'all' ? (
                <>
                  {' '}
                  in{' '}
                  <strong className="text-on-surface">
                    {ARTICLE_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                  </strong>
                </>
              ) : null}
            </span>
            <div className="flex items-center gap-3">
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="font-label text-[13px] font-bold text-primary hover:underline"
                >
                  Clear search
                </button>
              )}
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="font-label text-[13px] font-bold text-primary hover:underline"
                >
                  Show all topics
                </button>
              )}
            </div>
          </div>

          {isSearching && (
            <div className="flex flex-wrap items-center gap-2">
              {ARTICLE_CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? queryMatchesAllCategories.length
                    : queryMatchesAllCategories.filter((a) => a.category === cat.id)
                        .length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-[10px] border px-3 py-1.5 font-label text-[12px] font-bold transition-colors ${
                      active
                        ? 'border-primary bg-secondary-container text-on-secondary-container'
                        : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary/60 hover:text-on-surface'
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Articles Grid */}
      {displayedArticles.length === 0 ? (
        <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 text-center flex flex-col items-center gap-3">
          <BookOpen
            className="w-7 h-7 text-on-surface-variant"
            aria-hidden="true"
          />
          <p className="font-body text-[15px] text-on-surface-variant">
            {isSearching &&
            selectedCategory !== 'all' &&
            queryMatchesAllCategories.length > 0
              ? `No matches in ${
                  ARTICLE_CATEGORIES.find((c) => c.id === selectedCategory)?.label
                } for "${trimmedQuery}", but ${
                  queryMatchesAllCategories.length
                } ${
                  queryMatchesAllCategories.length === 1 ? 'article' : 'articles'
                } matched across other topics.`
              : 'No articles matched your search. Try another keyword (such as cramps, iron, PCOS, pregnancy, menopause, or UTI) or clear the filter.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {isSearching &&
              selectedCategory !== 'all' &&
              queryMatchesAllCategories.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-[13px] font-bold hover:bg-primary-container transition-colors"
                >
                  Show all {queryMatchesAllCategories.length} matches
                </button>
              )}
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="rounded-full bg-secondary-container text-on-secondary-container px-5 py-2 font-label text-[13px] font-bold hover:bg-surface-variant transition-colors"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedArticles.map((article) => (
            <article
              key={article.id}
              className="rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:bg-surface-container-low/40"
            >
              <div>
                <div className="w-full aspect-[4/3] overflow-hidden bg-surface-container-low border-b border-outline-variant">
                  <CategoryImage
                    category={article.category}
                    title={article.categoryLabel}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 pb-4 flex flex-col gap-2">
                  {/* Unboxed clean metadata with typographic separator */}
                  <div className="flex items-center gap-2 font-label text-[12px] font-bold text-primary">
                    <span>{article.categoryLabel}</span>
                    <span aria-hidden="true" className="text-on-surface-variant">
                      ·
                    </span>
                    <span className="font-mono font-medium text-on-surface-variant">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-headline font-semibold text-[22px] leading-7 text-on-surface text-balance">
                    {article.title}
                  </h3>

                  <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-6 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {compact &&
        selectedCategory === 'all' &&
        !searchQuery.trim() &&
        HEALTH_ARTICLES.length > 6 &&
        onBrowseAll && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2.5 font-label text-[14px] font-bold hover:bg-surface-container-low transition-colors"
            >
              <BookOpen className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Explore all {HEALTH_ARTICLES.length} health guides</span>
            </button>
          </div>
        )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/45 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <article className="w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant flex flex-col">
            <div className="relative w-full h-52 sm:h-60 shrink-0 overflow-hidden bg-surface-container-low">
              <CategoryImage
                category={activeArticle.category}
                title={activeArticle.categoryLabel}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:bg-surface-container-lowest shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 flex flex-col gap-1">
                <div className="flex items-center gap-2 font-label text-[12px] font-bold text-on-primary-container">
                  <span>{activeArticle.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-medium">
                    {activeArticle.readTime}
                  </span>
                </div>
                <h2
                  id="article-reader-title"
                  className="font-headline font-semibold text-[26px] sm:text-[32px] leading-[1.15] text-white text-balance"
                >
                  {activeArticle.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-6">
              <p className="font-body text-[16px] leading-6 text-on-surface text-pretty">
                {activeArticle.summary}
              </p>

              {/* Key Takeaways */}
              <div className="rounded-[16px] bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                  Key takeaways
                </span>
                <ul className="flex flex-col gap-1.5 list-disc pl-5 font-body text-[14px] leading-5 text-on-surface">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Best-to-Worst Food Rating Guide */}
              {activeArticle.foodRatings && activeArticle.foodRatings.length > 0 && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-title font-bold text-[17px] leading-6 text-on-surface">
                      Food rating: Best to worst
                    </h3>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      Ranked 1 (Best) → 4 (Worst)
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {activeArticle.foodRatings.map((group, idx) => {
                      const tierStyle =
                        group.tier === 'Best'
                          ? 'bg-tertiary-container/50 border-tertiary/25 text-on-tertiary-container'
                          : group.tier === 'Good'
                          ? 'bg-secondary-container/45 border-secondary/25 text-on-secondary-container'
                          : group.tier === 'Limit'
                          ? 'bg-surface-container-low border-outline-variant text-on-surface'
                          : 'bg-error-container/55 border-error/25 text-on-error-container';

                      const tierHeadingStyle =
                        group.tier === 'Best'
                          ? 'text-tertiary'
                          : group.tier === 'Good'
                          ? 'text-primary'
                          : group.tier === 'Limit'
                          ? 'text-on-surface-variant'
                          : 'text-error';

                      return (
                        <div
                          key={group.tier}
                          className={`rounded-[16px] border p-4 flex flex-col gap-2 ${tierStyle}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-label text-[12px] font-bold tracking-[0.3px] uppercase ${tierHeadingStyle}`}
                            >
                              #{idx + 1} · {group.tier}
                            </span>
                            <span className="font-title font-bold text-[14px] text-on-surface">
                              {group.label}
                            </span>
                          </div>
                          <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-[14px] leading-5 text-on-surface">
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <p className="font-body text-[13px] leading-5 text-on-surface-variant pt-1 border-t border-outline-variant/60">
                            {group.note}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Article Sections */}
              <div className="flex flex-col gap-5">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading} className="flex flex-col gap-1.5">
                    <h3 className="font-title font-bold text-[17px] leading-6 text-on-surface">
                      {sec.heading}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-on-surface-variant text-pretty">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <span className="font-body text-[12px] text-on-surface-variant">
                  Educational resource only — consult a qualified clinician for personal medical care.
                </span>
                <div className="flex items-center gap-2">
                  {activeIndex > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveArticle(filteredArticles[activeIndex - 1])
                      }
                      className="rounded-full border border-outline-variant px-4 py-1.5 font-label text-[13px] font-bold text-on-surface hover:bg-surface-container-low"
                    >
                      Previous
                    </button>
                  )}
                  {activeIndex >= 0 &&
                    activeIndex < filteredArticles.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveArticle(filteredArticles[activeIndex + 1])
                        }
                        className="rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[13px] font-bold hover:bg-surface-variant"
                      >
                        Next guide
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
