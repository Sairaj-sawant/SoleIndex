import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { ARTICLE_MAP, BLOG_ARTICLES } from '../data/articles';
import { BRAND_MAP } from '../data/brands';
import { SHOE_MAP } from '../data/shoes';
import { BlogArticle, BrandId, ShoeSKU } from '../types/footwear';
import { ShoeCard } from './ShoeCard';
import { ShoeMedia } from './ShoeMedia';

interface HomeBlogPreviewProps {
  onOpenArticle: (articleId: string) => void;
  onOpenBlogIndex: () => void;
}

export const HomeBlogPreview: React.FC<HomeBlogPreviewProps> = ({
  onOpenArticle,
  onOpenBlogIndex,
}) => {
  return (
    <section className="border-b border-[#2E2C29] bg-[#0F0F0E] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium text-[#B07B4F]">
              SoleIndex Journal · Deep Dives & Buyer Guides
            </div>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2EDE6]">
              Footwear Science, Value Tests & Terrain Field Notes
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBlogIndex}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#B07B4F] hover:text-[#D6B08E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Full Blog</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#2E2C29] bg-[#151413] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4A453F]"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article.id)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1A1918] text-left cursor-pointer"
              >
                <ShoeMedia
                  src={article.heroImage}
                  alt={article.heroImageAlt}
                  fallbackTitle={article.title}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#151413]/90 to-transparent"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
                    <span className="font-medium text-[#B07B4F]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-[#F2EDE6] [text-wrap:balance]">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="text-left hover:text-[#B07B4F] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm text-[#C8C0B6] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#262422] pt-3.5">
                  <span className="text-xs text-[#9E978E] truncate">
                    By {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2EDE6] hover:text-[#B07B4F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

interface BlogPageProps {
  selectedArticleId?: string;
  onSelectArticle: (articleId?: string) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  compareIds: string[];
  onToggleCompare: (shoeId: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  selectedArticleId,
  onSelectArticle,
  onSelectBrand,
  onInspectShoe,
  compareIds,
  onToggleCompare,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<
    BlogArticle['category'] | 'All'
  >('All');

  const activeArticle = selectedArticleId ? ARTICLE_MAP[selectedArticleId] : undefined;

  const filteredArticles = useMemo(() => {
    if (categoryFilter === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === categoryFilter);
  }, [categoryFilter]);

  if (activeArticle) {
    const relatedShoes = activeArticle.relatedShoeIds
      .map((id) => SHOE_MAP[id])
      .filter(Boolean);

    const otherArticles = BLOG_ARTICLES.filter((a) => a.id !== activeArticle.id);

    return (
      <main className="bg-[#0B0B0A]">
        {/* Top Sub-bar: Back & Quick Article Switcher */}
        <div className="border-b border-[#2E2C29] bg-[#111110]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => {
                onSelectArticle(undefined);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-[#C8C0B6] hover:text-[#B07B4F] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Journal Articles</span>
            </button>

            <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:pb-0">
              {BLOG_ARTICLES.map((art, index) => {
                const isCurrent = art.id === activeArticle.id;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onSelectArticle(art.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`min-h-10 sm:min-h-8 rounded px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#B07B4F] text-[#0B0B0A] font-semibold'
                        : 'text-[#9E978E] hover:bg-[#1E1D1B] hover:text-[#F2EDE6]'
                    }`}
                  >
                    0{index + 1}. {art.category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Article Header & Hero Visual */}
        <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <header className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
              <span className="font-semibold text-[#B07B4F]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06] [text-wrap:balance]">
              {activeArticle.title}
            </h1>

            <p className="mt-4 text-lg text-[#C8C0B6] leading-relaxed">
              {activeArticle.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#2E2C29] py-4 text-xs text-[#9E978E]">
              <div>
                <span className="font-semibold text-[#F2EDE6]">{activeArticle.author}</span>
                <span aria-hidden="true"> · </span>
                <span>{activeArticle.authorRole}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#D6B08E]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{activeArticle.sections.length} Chapters</span>
              </div>
            </div>
          </header>

          {/* Hero Photograph */}
          <div className="mt-8 overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413]">
            <div className="aspect-[16/9] w-full">
              <ShoeMedia
                src={activeArticle.heroImage}
                alt={activeArticle.heroImageAlt}
                fallbackTitle={activeArticle.title}
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Key Takeaways + Chapter Index */}
          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            <div className="rounded-xl border border-[#2E2C29] bg-[#141413] p-6">
              <div className="text-xs font-semibold text-[#B07B4F]">Key Takeaways</div>
              <ul className="mt-3 space-y-2.5">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#D6D0C8] leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B07B4F]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <nav
              aria-label="Article chapters"
              className="rounded-xl border border-[#2E2C29] bg-[#111110] p-5"
            >
              <div className="text-xs font-medium text-[#9E978E]">In This Guide</div>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {activeArticle.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex min-h-9 items-center text-xs font-medium text-[#C8C0B6] hover:text-[#B07B4F] transition-colors"
                  >
                    {sec.heading}
                  </a>
                ))}
              </div>
            </nav>
          </div>

          {/* Long-Form Body Sections */}
          <div className="mx-auto mt-10 max-w-3xl space-y-12">
            {activeArticle.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2EDE6] sm:text-3xl [text-wrap:balance]">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base text-[#D6D0C8] leading-[1.75]"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {section.callout && (
                  <div className="mt-6 rounded-xl border border-[#4A3828] bg-[#1A1410] p-5">
                    <div className="text-xs font-semibold text-[#D6B08E]">
                      {section.callout.title}
                    </div>
                    <p className="mt-1.5 text-sm text-[#E6DFD6] leading-relaxed">
                      {section.callout.body}
                    </p>
                  </div>
                )}

                {section.table && (
                  <div className="mt-6 overflow-x-auto rounded-xl border border-[#2E2C29] bg-[#141413]">
                    <div className="border-b border-[#2E2C29] px-4 py-3 text-xs font-semibold text-[#D6B08E]">
                      {section.table.caption}
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#2E2C29] bg-[#181715] text-[#9E978E]">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3 font-medium whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx > 0 ? 'border-t border-[#262422]' : ''}
                          >
                            {row.cells.map((cell, cIdx) => {
                              const isNumeric =
                                cell.includes('₹') ||
                                cell.includes('km') ||
                                cell.includes('mm') ||
                                cell.includes('g');
                              return (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#F2EDE6] whitespace-nowrap'
                                      : 'text-[#C8C0B6]'
                                  } ${isNumeric ? 'font-mono-tabular' : ''}`}
                                >
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Referenced Brands & Shoes */}
          <div className="mt-14 border-t border-[#2E2C29] pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#B07B4F]">
                  Featured in This Article
                </div>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#F2EDE6]">
                  Explore Mentioned Brands & Shoes
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeArticle.relatedBrandIds.map((bId) => {
                  const brand = BRAND_MAP[bId];
                  if (!brand) return null;
                  return (
                    <button
                      key={bId}
                      type="button"
                      onClick={() => onSelectBrand(bId)}
                      className="min-h-9 rounded-md border border-[#2E2C29] bg-[#161514] px-3.5 py-1.5 text-xs font-medium text-[#F2EDE6] hover:border-[#B07B4F] cursor-pointer"
                    >
                      {brand.name} Hub
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedShoes.map((shoe) => (
                <ShoeCard
                  key={shoe.id}
                  shoe={shoe}
                  isCompared={compareIds.includes(shoe.id)}
                  canAddMore={compareIds.length < 3}
                  onToggleCompare={onToggleCompare}
                  onInspectShoe={onInspectShoe}
                  onSelectBrand={onSelectBrand}
                />
              ))}
            </div>
          </div>

          {/* Continue Reading */}
          <div className="mt-14 border-t border-[#2E2C29] pt-10">
            <h2 className="font-display text-2xl font-bold text-[#F2EDE6]">
              More from the SoleIndex Journal
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {otherArticles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => {
                    onSelectArticle(art.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col justify-between rounded-xl border border-[#2E2C29] bg-[#141413] p-5 text-left transition-colors hover:border-[#B07B4F] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9E978E]">
                      <span className="text-[#B07B4F] font-medium">{art.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.readTime}</span>
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold text-[#F2EDE6]">
                      {art.title}
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-[#C8C0B6]">{art.excerpt}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B07B4F]">
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </article>
      </main>
    );
  }

  // Blog Directory Index View
  const categories: (BlogArticle['category'] | 'All')[] = [
    'All',
    'Running Science',
    'Strength & Training',
    'Comfort & Outdoor',
  ];

  const leadArticle = filteredArticles[0];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#2E2C29] pb-8">
        <div className="text-xs font-medium text-[#B07B4F]">
          SoleIndex Editorial Blog · 3 Long-Form Field Guides
        </div>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl [text-wrap:balance]">
          Footwear Research, Mileage Math & Buying Guides for India
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#C8C0B6] leading-relaxed">
          In-depth technical breakdowns comparing India’s top 10 sports shoe brands across road foam longevity, gym lifting stability, arch support, and monsoon trail durability.
        </p>

        <div className="mt-6 flex flex-nowrap overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 gap-2">
          {categories.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-11 sm:min-h-10 rounded-md border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#B07B4F] bg-[#B07B4F] text-[#0B0B0A] font-semibold'
                    : 'border-[#2E2C29] bg-[#141413] text-[#C8C0B6] hover:border-[#5E574F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Lead Article */}
      {leadArticle && (
        <section className="mt-8">
          <article className="grid items-stretch overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413] lg:grid-cols-12">
            <button
              type="button"
              onClick={() => {
                onSelectArticle(leadArticle.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative min-h-[260px] lg:col-span-6 cursor-pointer"
            >
              <ShoeMedia
                src={leadArticle.heroImage}
                alt={leadArticle.heroImageAlt}
                fallbackTitle={leadArticle.title}
                className="h-full w-full lg:absolute lg:inset-0"
              />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
                  <span className="font-semibold text-[#B07B4F]">{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedDate}</span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F2EDE6] sm:text-4xl [text-wrap:balance]">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(leadArticle.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left hover:text-[#B07B4F] transition-colors cursor-pointer"
                  >
                    {leadArticle.title}
                  </button>
                </h2>

                <p className="mt-3 text-sm text-[#C8C0B6] leading-relaxed">
                  {leadArticle.subtitle}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#262422] pt-4 text-xs text-[#D6D0C8]">
                  {leadArticle.keyTakeaways.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B07B4F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#262422] pt-4">
                <span className="text-xs text-[#9E978E]">
                  By {leadArticle.author}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(leadArticle.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#B07B4F] px-4 py-2 text-xs font-semibold text-[#0B0B0A] whitespace-nowrap hover:bg-[#C68E5E] cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* All Filtered Articles Grid */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#2E2C29] bg-[#151413] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4A453F]"
          >
            <button
              type="button"
              onClick={() => {
                onSelectArticle(article.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1A1918] cursor-pointer"
            >
              <ShoeMedia
                src={article.heroImage}
                alt={article.heroImageAlt}
                fallbackTitle={article.title}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
                  <span className="font-medium text-[#B07B4F]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-[#F2EDE6] [text-wrap:balance]">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left hover:text-[#B07B4F] transition-colors cursor-pointer"
                  >
                    {article.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm text-[#C8C0B6] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#262422] pt-3.5">
                <span className="text-xs text-[#9E978E]">{article.author}</span>
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(article.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2EDE6] hover:text-[#B07B4F] cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};
