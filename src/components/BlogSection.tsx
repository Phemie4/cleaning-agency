import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/agencyContent';
import { EditorialImage } from './EditorialImage';

type FilterCategory = 'All Notes' | BlogArticle['category'];

const CATEGORIES: FilterCategory[] = [
  'All Notes',
  'Home Care',
  'Office Hygiene',
  'Safe Chemistry',
];

export function BlogSection({ onNavigateBooking }: { onNavigateBooking: () => void }) {
  const [filter, setFilter] = useState<FilterCategory>('All Notes');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const visibleArticles =
    filter === 'All Notes'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    if (activeArticle) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  return (
    <section
      id="blog"
      className="py-14 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#666666] mb-3">
              Cleaning Guides &amp; Tips
            </p>
            <h2 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              Notes on{' '}
              <span className="highlight-mark">everyday</span> home care.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter journal notes"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E7E6DF] rounded-full w-fit"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111]/75 hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {visibleArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between bg-white border border-[#111111]/10 group"
            >
              <div>
                {article.image ? (
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    aspectClassName="aspect-[4/3]"
                  />
                ) : (
                  <div className="aspect-[4/3] bg-[#111111] text-white p-7 flex flex-col justify-between">
                    <span className="font-mono text-[13px] text-[#FFD91A] tabular-nums">
                      Cleaning Guide · 0{idx + 1}
                    </span>
                    <div className="font-[Manrope] font-extrabold text-[26px] leading-[1.12] tracking-[-0.025em]">
                      Plant-derived cleaners vs. harsh household bleach.
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-7">
                  {/* Unboxed zero-pill metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666] mb-3">
                    <span className="font-semibold text-[#111111]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-[Manrope] font-bold text-[20px] leading-[1.25] tracking-[-0.015em] text-[#111111]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#666666]">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111] border-b border-[#111111]/30 pb-0.5 hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <span>Read Field Note</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-[#111111]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#F0F0EB] border border-[#111111]/15 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 pb-6 border-b border-[#111111]/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#666666] mb-3">
                  <span className="font-semibold text-[#111111]">
                    {activeArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h3
                  id="article-modal-title"
                  className="font-[Manrope] font-extrabold text-[26px] sm:text-[32px] leading-[1.12] tracking-[-0.025em] text-[#111111]"
                >
                  {activeArticle.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-10 h-10 rounded-full border border-[#111111]/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="mt-6">
                <EditorialImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt || activeArticle.title}
                  aspectClassName="aspect-[16/9]"
                />
              </div>
            )}

            <div className="mt-6 space-y-5 text-[16px] leading-[1.7] text-[#111111]/85">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[14px] text-[#666666]">
                Need surface-safe maintenance for your space?
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  onNavigateBooking();
                }}
                className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-[14px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Go to Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
