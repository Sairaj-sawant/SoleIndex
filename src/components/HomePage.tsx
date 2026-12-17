import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Pause, Play, SlidersHorizontal } from 'lucide-react';
import { BRANDS, BRAND_MAP, IMAGES } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, QuickFilterEntry, ShoeCategory, ShoeSKU } from '../types/footwear';
import { formatInr } from '../utils/format';
import { HomeBlogPreview } from './BlogSection';
import { PredictiveSearchBar } from './PredictiveSearchBar';
import { ShoeCard } from './ShoeCard';
import { ShoeMedia } from './ShoeMedia';

interface HomePageProps {
  onSelectBrand: (brandId: BrandId) => void;
  onNavigateBrands: () => void;
  onNavigateCategories: (category?: ShoeCategory, quickFilter?: QuickFilterEntry) => void;
  onNavigateCompare: () => void;
  onOpenBlog: (articleId?: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  compareIds: string[];
  onToggleCompare: (shoeId: string) => void;
}

const SPOTLIGHT_BRAND_IDS: BrandId[] = ['nike', 'asics', 'woodland', 'campus', 'adidas', 'skechers'];

export const HomePage: React.FC<HomePageProps> = ({
  onSelectBrand,
  onNavigateBrands,
  onNavigateCategories,
  onNavigateCompare,
  onOpenBlog,
  onInspectShoe,
  compareIds,
  onToggleCompare,
}) => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeQuickFilter, setActiveQuickFilter] = useState<QuickFilterEntry | 'All'>('All');
  const [activeCategory, setActiveCategory] = useState<ShoeCategory | 'All'>('All');
  const [carouselOffset, setCarouselOffset] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % SPOTLIGHT_BRAND_IDS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const spotlightBrand = BRAND_MAP[SPOTLIGHT_BRAND_IDS[spotlightIndex]];

  const spotlightImage =
    spotlightBrand.id === 'nike' ? IMAGES.heroAthlete : spotlightBrand.heroImage;

  const filteredFeaturedShoes = useMemo(() => {
    let list = [...SHOES];

    if (activeCategory !== 'All') {
      list = list.filter((s) => s.category === activeCategory);
    }

    if (activeQuickFilter === 'By Sport') {
      list = list.filter((s) => s.category === 'Running' || s.category === 'Training');
    } else if (activeQuickFilter === 'By Budget') {
      list = list.filter((s) => s.priceInr <= 3500).sort((a, b) => a.priceInr - b.priceInr);
    } else if (activeQuickFilter === 'By Comfort') {
      list = list.filter(
        (s) => s.category === 'Comfort' || s.cushioningType === 'Memory & Arch Comfort'
      );
    } else if (activeQuickFilter === 'By Style') {
      list = list.filter((s) => s.category === 'Casual');
    } else if (activeCategory === 'All') {
      list = list.filter((s) => s.isTrending);
    }

    return list;
  }, [activeCategory, activeQuickFilter]);

  useEffect(() => {
    setCarouselOffset(0);
  }, [activeCategory, activeQuickFilter]);

  const visibleShoes = filteredFeaturedShoes.slice(carouselOffset, carouselOffset + 6);
  const canStepBack = carouselOffset > 0;
  const canStepForward = carouselOffset + 6 < filteredFeaturedShoes.length;

  const quickEntries: {
    label: QuickFilterEntry;
    subtitle: string;
  }[] = [
    { label: 'By Sport', subtitle: 'Running & CrossFit picks' },
    { label: 'By Budget', subtitle: 'Value under ₹3,500' },
    { label: 'By Comfort', subtitle: 'Arch Fit & high-stack walk' },
    { label: 'By Style', subtitle: 'Suede & street silhouettes' },
  ];

  const categories: (ShoeCategory | 'All')[] = [
    'All',
    'Running',
    'Training',
    'Casual',
    'Outdoor',
    'Comfort',
  ];

  return (
    <main>
      {/* Section 1: Hero Banner with Rotating Brand Spotlight + Search & Quick-Filter Toolbar */}
      <section className="relative border-b border-[#2E2C29] bg-[#0B0B0A]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* Predictive Search + Quick Category Strip */}
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-xl">
              <PredictiveSearchBar
                onSelectBrand={onSelectBrand}
                onSelectShoe={onInspectShoe}
              />
            </div>

            <div
              role="tablist"
              aria-label="Category filter"
              className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 rounded-lg border border-[#2E2C29] bg-[#141413] p-1"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(cat);
                      if (cat !== 'All') setActiveQuickFilter('All');
                    }}
                    className={`min-h-10 sm:min-h-9 rounded-md px-3.5 sm:px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#B07B4F] text-[#0B0B0A]'
                        : 'text-[#9E978E] hover:text-[#F2EDE6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rotating Brand Spotlight Frame */}
          <div className="grid items-stretch overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413] lg:grid-cols-12">
            {/* Editorial Copy Left */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#9E978E]">
                  <span className="font-semibold text-[#B07B4F]">Brand Spotlight</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightBrand.positioningTier}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    {formatInr(spotlightBrand.priceRangeInr[0])} – {formatInr(spotlightBrand.priceRangeInr[1])}
                  </span>
                </div>

                <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03] [text-wrap:balance]">
                  {spotlightBrand.name}: {spotlightBrand.tagline}
                </h1>

                <p className="mt-4 max-w-xl text-base text-[#C8C0B6] leading-relaxed">
                  {spotlightBrand.whoItsFor}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectBrand(spotlightBrand.id)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#B07B4F] px-5 py-2.5 text-sm font-semibold text-[#0B0B0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C68E5E] cursor-pointer"
                  >
                    <span>Explore {spotlightBrand.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateCompare}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2E2C29] bg-[#1A1918] px-5 py-2.5 text-sm font-medium text-[#F2EDE6] whitespace-nowrap shrink-0 transition-colors hover:border-[#B07B4F] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-[#B07B4F]" />
                    <span>Compare Top 10 Brands</span>
                  </button>
                </div>
              </div>

              {/* Spotlight Controls */}
              <div className="mt-8 flex flex-col gap-3 border-t border-[#2E2C29] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex w-full items-center gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:pb-0">
                  {SPOTLIGHT_BRAND_IDS.map((id, idx) => {
                    const active = idx === spotlightIndex;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-label={`Show ${BRAND_MAP[id].name} spotlight`}
                        onClick={() => setSpotlightIndex(idx)}
                        className={`min-h-10 sm:min-h-8 rounded px-3 sm:px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2D2016] text-[#F2EDE6] border border-[#B07B4F]'
                            : 'text-[#9E978E] hover:text-[#F2EDE6]'
                        }`}
                      >
                        {BRAND_MAP[id].name}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-end gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label={isPaused ? 'Resume spotlight rotation' : 'Pause spotlight rotation'}
                    onClick={() => setIsPaused((p) => !p)}
                    className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[#2E2C29] text-[#9E978E] hover:text-[#F2EDE6] cursor-pointer"
                  >
                    {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Previous brand spotlight"
                    onClick={() =>
                      setSpotlightIndex(
                        (prev) => (prev - 1 + SPOTLIGHT_BRAND_IDS.length) % SPOTLIGHT_BRAND_IDS.length
                      )
                    }
                    className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[#2E2C29] text-[#9E978E] hover:text-[#F2EDE6] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next brand spotlight"
                    onClick={() =>
                      setSpotlightIndex((prev) => (prev + 1) % SPOTLIGHT_BRAND_IDS.length)
                    }
                    className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[#2E2C29] text-[#9E978E] hover:text-[#F2EDE6] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Media Right */}
            <div className="relative min-h-[240px] sm:min-h-[280px] lg:col-span-6 lg:min-h-[440px]">
              <ShoeMedia
                src={spotlightImage}
                alt={spotlightBrand.heroImageAlt}
                fallbackTitle={`${spotlightBrand.name} Footwear Showcase`}
                className="h-full w-full lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/85 via-[#0B0B0A]/25 to-transparent lg:bg-gradient-to-r lg:from-[#141413] lg:via-transparent lg:to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-[#C8C0B6]">Signature Architecture</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F2EDE6]">
                    {spotlightBrand.flagshipTech}
                  </div>
                </div>
                <span className="font-mono-tabular text-xs text-[#D6B08E] shrink-0">
                  {spotlightBrand.primaryCategories.join(' · ')}
                </span>
              </div>
            </div>
          </div>

          {/* 4 Quick-Filter Entry Points (By Sport / By Budget / By Comfort / By Style) */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {quickEntries.map((entry) => {
              const isSelected = activeQuickFilter === entry.label;
              return (
                <button
                  key={entry.label}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      setActiveQuickFilter('All');
                    } else {
                      setActiveQuickFilter(entry.label);
                      setActiveCategory('All');
                    }
                  }}
                  className={`flex min-h-16 flex-col items-start justify-center rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#B07B4F] bg-[#241A12]'
                      : 'border-[#2E2C29] bg-[#141413] hover:border-[#5C5349]'
                  }`}
                >
                  <span className="text-sm font-semibold text-[#F2EDE6]">{entry.label}</span>
                  <span className="mt-0.5 text-xs text-[#9E978E]">{entry.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Featured & Trending Shoes Carousel / Grid */}
      <section className="border-b border-[#2E2C29] bg-[#0F0F0E] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-medium text-[#B07B4F]">
                Curated India Footwear Index
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2EDE6]">
                {activeQuickFilter !== 'All'
                  ? `${activeQuickFilter} Selections`
                  : activeCategory !== 'All'
                    ? `${activeCategory} Lineup`
                    : 'Trending Models Across India'}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous featured shoes"
                  disabled={!canStepBack}
                  onClick={() => setCarouselOffset((prev) => Math.max(0, prev - 3))}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#2E2C29] bg-[#161514] text-[#F2EDE6] transition-colors hover:border-[#B07B4F] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next featured shoes"
                  disabled={!canStepForward}
                  onClick={() =>
                    setCarouselOffset((prev) =>
                      Math.min(filteredFeaturedShoes.length - 3, prev + 3)
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#2E2C29] bg-[#161514] text-[#F2EDE6] transition-colors hover:border-[#B07B4F] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigateCategories(
                    activeCategory === 'All' ? undefined : activeCategory,
                    activeQuickFilter === 'All' ? undefined : activeQuickFilter
                  )
                }
                className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#2E2C29] bg-[#161514] px-4 py-2 text-xs font-medium text-[#F2EDE6] whitespace-nowrap hover:border-[#B07B4F] cursor-pointer"
              >
                <span>View All ({filteredFeaturedShoes.length})</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleShoes.map((shoe) => (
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
      </section>

      {/* Section 3: Top 10 Brand Experiences Matrix */}
      <section className="border-b border-[#2E2C29] bg-[#0B0B0A] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-medium text-[#B07B4F]">
                10 Dedicated Brand Hubs
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2EDE6]">
                Every Brand Identity, Engineered Side-by-Side
              </h2>
            </div>

            <button
              type="button"
              onClick={onNavigateBrands}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#B07B4F] hover:text-[#D6B08E] cursor-pointer"
            >
              <span>Browse Brand Directory</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectBrand(brand.id)}
                className="group flex flex-col justify-between rounded-lg border border-[#2E2C29] bg-[#141413] p-4 sm:p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#B07B4F] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl sm:text-2xl font-bold text-[#F2EDE6] group-hover:text-[#B07B4F] transition-colors">
                      {brand.name}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#7A746C] group-hover:text-[#B07B4F] transition-colors" />
                  </div>
                  <div className="mt-1 text-xs text-[#9E978E]">{brand.segment}</div>
                  <p className="mt-2.5 sm:mt-3 line-clamp-2 text-xs text-[#C8C0B6] leading-relaxed">
                    {brand.tagline}
                  </p>
                </div>

                <div className="mt-4 sm:mt-5 border-t border-[#262422] pt-3">
                  <div className="font-mono-tabular text-xs font-medium text-[#F2EDE6]">
                    {formatInr(brand.priceRangeInr[0])} – {formatInr(brand.priceRangeInr[1])}
                  </div>
                  <div className="mt-1 text-[11px] text-[#9E978E] truncate">
                    {brand.primaryCategories.join(' · ')}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Footwear Blog & Buyer Guides */}
      <HomeBlogPreview
        onOpenArticle={(articleId) => onOpenBlog(articleId)}
        onOpenBlogIndex={() => onOpenBlog(undefined)}
      />
    </main>
  );
};
