import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Layers, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, ShoeCategory, ShoeSKU } from '../types/footwear';
import { formatInr } from '../utils/format';
import { ShoeCard } from './ShoeCard';
import { ShoeMedia } from './ShoeMedia';

interface BrandLandingPageProps {
  brandId: BrandId;
  onSelectBrand: (brandId: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  compareIds: string[];
  onToggleCompare: (shoeId: string) => void;
  onNavigateCompare: () => void;
}

export const BrandLandingPage: React.FC<BrandLandingPageProps> = ({
  brandId,
  onSelectBrand,
  onInspectShoe,
  compareIds,
  onToggleCompare,
  onNavigateCompare,
}) => {
  const brand = BRAND_MAP[brandId];
  const brandShoes = useMemo(() => SHOES.filter((s) => s.brandId === brandId), [brandId]);

  const [categoryFilter, setCategoryFilter] = useState<ShoeCategory | 'All'>('All');
  const [angleView, setAngleView] = useState<'lateral' | 'profile-zoom' | 'sole-focus'>('lateral');
  const [budgetCap, setBudgetCap] = useState<'all' | 'under-1500' | '1500-2200' | '2200-plus'>('all');
  const [gaitMode, setGaitMode] = useState<'all' | 'stability' | 'neutral' | 'trail'>('all');
  const [workoutMode, setWorkoutMode] = useState<'all' | 'strength' | 'running' | 'casual'>('all');

  const filteredShoes = useMemo(() => {
    let list = [...brandShoes];

    if (categoryFilter !== 'All') {
      list = list.filter((s) => s.category === categoryFilter);
    }

    if (brand.layoutMode === 'value-slider' || brand.layoutMode === 'value-catalog') {
      if (budgetCap === 'under-1500') list = list.filter((s) => s.priceInr < 1500);
      if (budgetCap === '1500-2200')
        list = list.filter((s) => s.priceInr >= 1500 && s.priceInr <= 2200);
      if (budgetCap === '2200-plus') list = list.filter((s) => s.priceInr > 2200);
    }

    if (brand.layoutMode === 'technical-gait') {
      if (gaitMode === 'stability')
        list = list.filter(
          (s) => s.id.includes('kayano') || s.category === 'Training'
        );
      if (gaitMode === 'neutral')
        list = list.filter(
          (s) => s.category === 'Running' || s.category === 'Comfort'
        );
      if (gaitMode === 'trail') list = list.filter((s) => s.category === 'Outdoor');
    }

    if (brand.layoutMode === 'functional-workout') {
      if (workoutMode === 'strength') list = list.filter((s) => s.category === 'Training');
      if (workoutMode === 'running')
        list = list.filter((s) => s.category === 'Running' || s.category === 'Comfort');
      if (workoutMode === 'casual')
        list = list.filter((s) => s.category === 'Casual' || s.category === 'Outdoor');
    }

    return list;
  }, [brandShoes, categoryFilter, brand.layoutMode, budgetCap, gaitMode, workoutMode]);

  const brandCategories = useMemo(() => {
    const cats = Array.from(new Set(brandShoes.map((s) => s.category)));
    return ['All', ...cats] as (ShoeCategory | 'All')[];
  }, [brandShoes]);

  const handleSwitchBrand = (nextId: BrandId) => {
    setCategoryFilter('All');
    setBudgetCap('all');
    setGaitMode('all');
    setWorkoutMode('all');
    setAngleView('lateral');
    onSelectBrand(nextId);
  };

  return (
    <main className="bg-[#0B0B0A]">
      {/* Quick 10-Brand Switcher Strip */}
      <div className="border-b border-[#2E2C29] bg-[#111110]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
          <span className="text-xs font-medium text-[#7A746C] whitespace-nowrap shrink-0 mr-1">
            All 10 Brands:
          </span>
          {BRANDS.map((b) => {
            const active = b.id === brand.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => handleSwitchBrand(b.id)}
                className={`min-h-10 sm:min-h-8 rounded px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B07B4F] text-[#0B0B0A] font-semibold'
                    : 'text-[#9E978E] hover:bg-[#1E1D1B] hover:text-[#F2EDE6]'
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Hero Section — Tailored to PRD Brand Direction inside Black-Grey-Brown Theme */}
      <section
        className="border-b border-[#2E2C29]"
        style={{ backgroundColor: brand.surfaceTint }}
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
                  <span className="font-semibold text-[#B07B4F]">{brand.positioningTier}</span>
                  <span aria-hidden="true">·</span>
                  <span>{brand.origin}</span>
                  <span aria-hidden="true">·</span>
                  <span>Est. {brand.founded}</span>
                </div>

                <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-[#F2EDE6] sm:text-6xl [text-wrap:balance]">
                  {brand.name}
                </h1>
                <p className="mt-2 font-display text-2xl font-semibold text-[#D6B08E] [text-wrap:balance]">
                  {brand.tagline}
                </p>

                <p className="mt-4 max-w-xl text-base text-[#C8C0B6] leading-relaxed">
                  {brand.designDirection}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#2E2C29] py-4 sm:grid-cols-3">
                  <div>
                    <div className="text-xs text-[#9E978E]">India Price Range</div>
                    <div className="mt-1 font-mono-tabular text-sm font-semibold text-[#F2EDE6]">
                      {formatInr(brand.priceRangeInr[0])} – {formatInr(brand.priceRangeInr[1])}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#9E978E]">Target Demographic</div>
                    <div className="mt-1 text-sm font-semibold text-[#F2EDE6]">
                      {brand.audienceAge}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-xs text-[#9E978E]">Core Architecture</div>
                    <div className="mt-1 text-sm font-semibold text-[#F2EDE6] truncate">
                      {brand.flagshipTech}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`/go/${brand.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#B07B4F] px-5 py-2.5 text-sm font-semibold text-[#0B0B0A] whitespace-nowrap transition-colors hover:bg-[#C68E5E]"
                >
                  <span>Shop {brand.name} Official India</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onNavigateCompare}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2E2C29] bg-[#1A1918] px-4 py-2.5 text-sm font-medium text-[#F2EDE6] whitespace-nowrap hover:border-[#B07B4F] cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#B07B4F]" />
                  <span>Compare vs. Rivals</span>
                </button>
              </div>
            </div>

            {/* Hero Visual Frame */}
            <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-[#2E2C29] lg:col-span-6">
              <ShoeMedia
                src={brand.heroImage}
                alt={brand.heroImageAlt}
                angleMode={brand.layoutMode === 'studio-grid-360' ? angleView : 'lateral'}
                fallbackTitle={`${brand.name} Flagship`}
                className="h-full w-full lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/85 via-transparent to-transparent"
              />

              {/* Adidas 3-Angle Interactive Studio Inspector */}
              {brand.layoutMode === 'studio-grid-360' && (
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2E2C29] bg-[#121211]/90 p-2 backdrop-blur-sm">
                  <span className="px-2 text-xs font-medium text-[#C8C0B6]">
                    3-Angle Silhouette Viewer
                  </span>
                  <div className="flex items-center gap-1">
                    {(['lateral', 'profile-zoom', 'sole-focus'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAngleView(mode)}
                        className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                          angleView === mode
                            ? 'bg-[#B07B4F] text-[#0B0B0A]'
                            : 'text-[#9E978E] hover:text-[#F2EDE6]'
                        }`}
                      >
                        {mode === 'lateral'
                          ? 'Lateral'
                          : mode === 'profile-zoom'
                            ? 'Knit Upper'
                            : 'Continental Tread'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {brand.layoutMode !== 'studio-grid-360' && (
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#D6D0C8]">
                  <span>{brand.signatureInteractiveLabel}</span>
                  <span className="font-mono-tabular text-[#D6B08E]">
                    {brandShoes.length} Verified India SKUs
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* "Who It's For" Audience Callout + Brand Signature Interactive Panel */}
      <section className="border-b border-[#2E2C29] bg-[#10100F] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Who It's For */}
            <div className="rounded-xl border border-[#2E2C29] bg-[#151413] p-6 lg:col-span-5">
              <div className="text-xs font-medium text-[#B07B4F]">Who It&apos;s For</div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F2EDE6]">
                {brand.segment}
              </h2>
              <p className="mt-3 text-sm text-[#C8C0B6] leading-relaxed">
                {brand.whoItsFor}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#262422] pt-4">
                {brand.keyStrengths.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs text-[#D6D0C8]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B07B4F]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand-Specific Interactive Module per PRD Section 5 */}
            <div className="rounded-xl border border-[#2E2C29] bg-[#151413] p-6 lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#B07B4F]">
                    {brand.signatureInteractiveLabel}
                  </span>
                  <Layers className="h-4 w-4 text-[#9E978E]" />
                </div>

                {/* Technical Gait Matrix for Asics */}
                {brand.layoutMode === 'technical-gait' && (
                  <div className="mt-3 space-y-4">
                    <h3 className="font-display text-2xl font-bold text-[#F2EDE6]">
                      Calibrate by Pronation & Terrain Impact
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      {[
                        { id: 'all', title: 'All Specs', meta: '8 Models' },
                        { id: 'stability', title: 'Overpronation', meta: '4D Guidance' },
                        { id: 'neutral', title: 'Neutral Road', meta: 'PureGEL + FF' },
                        { id: 'trail', title: 'Mountain Trail', meta: 'ASICSGRIP' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGaitMode(item.id as typeof gaitMode)}
                          className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            gaitMode === item.id
                              ? 'border-[#B07B4F] bg-[#241A12]'
                              : 'border-[#2E2C29] bg-[#1B1A18] hover:border-[#5E574F]'
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#F2EDE6]">{item.title}</div>
                          <div className="mt-1 font-mono-tabular text-[11px] text-[#9E978E]">
                            {item.meta}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Value Band Slider for Campus / Sparx */}
                {(brand.layoutMode === 'value-slider' ||
                  brand.layoutMode === 'value-catalog') && (
                  <div className="mt-3 space-y-4">
                    <h3 className="font-display text-2xl font-bold text-[#F2EDE6]">
                      Filter by Value Budget Band (INR)
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      {[
                        { id: 'all', title: 'Full Catalog', meta: 'All Prices' },
                        { id: 'under-1500', title: 'Under ₹1,500', meta: 'Daily Value' },
                        { id: '1500-2200', title: '₹1,500–₹2,200', meta: 'Air / Phylon' },
                        { id: '2200-plus', title: 'Above ₹2,200', meta: 'Trek & Pro' },
                      ].map((band) => (
                        <button
                          key={band.id}
                          type="button"
                          onClick={() => setBudgetCap(band.id as typeof budgetCap)}
                          className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            budgetCap === band.id
                              ? 'border-[#B07B4F] bg-[#241A12]'
                              : 'border-[#2E2C29] bg-[#1B1A18] hover:border-[#5E574F]'
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#F2EDE6]">{band.title}</div>
                          <div className="mt-1 font-mono-tabular text-[11px] text-[#9E978E]">
                            {band.meta}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Functional Workout Nav for Reebok */}
                {brand.layoutMode === 'functional-workout' && (
                  <div className="mt-3 space-y-4">
                    <h3 className="font-display text-2xl font-bold text-[#F2EDE6]">
                      Select Your Training Discipline
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-4">
                      {[
                        { id: 'all', title: 'All Disciplines', meta: '8 Models' },
                        { id: 'strength', title: 'CrossFit & Lift', meta: 'Nano / Lifter' },
                        { id: 'running', title: 'Road & Cardio', meta: 'Floatride' },
                        { id: 'casual', title: 'Court & Trail', meta: 'Club C / Trail' },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setWorkoutMode(mode.id as typeof workoutMode)}
                          className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            workoutMode === mode.id
                              ? 'border-[#B07B4F] bg-[#241A12]'
                              : 'border-[#2E2C29] bg-[#1B1A18] hover:border-[#5E574F]'
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#F2EDE6]">{mode.title}</div>
                          <div className="mt-1 font-mono-tabular text-[11px] text-[#9E978E]">
                            {mode.meta}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Comfort / Terrain / Editorial / Athlete Spec Matrix for Remaining Brands */}
                {brand.layoutMode !== 'technical-gait' &&
                  brand.layoutMode !== 'value-slider' &&
                  brand.layoutMode !== 'value-catalog' &&
                  brand.layoutMode !== 'functional-workout' && (
                    <div className="mt-3 space-y-4">
                      <h3 className="font-display text-2xl font-bold text-[#F2EDE6]">
                        {brand.layoutMode === 'comfort-callout'
                          ? 'Podiatrist Comfort & Step-In Architecture'
                          : brand.layoutMode === 'terrain-story'
                            ? 'Indian Terrain & Monsoon Grip Engineering'
                            : brand.layoutMode === 'sleek-lookbook'
                              ? 'Gym-to-Street Monochrome Lookbook Specs'
                              : `${brand.name} Performance & Material Breakdown`}
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-lg border border-[#2E2C29] bg-[#1B1A18] p-3.5">
                          <div className="text-xs text-[#9E978E]">Primary Use</div>
                          <div className="mt-1 text-sm font-semibold text-[#F2EDE6]">
                            {brand.primaryCategories.join(' / ')}
                          </div>
                        </div>
                        <div className="rounded-lg border border-[#2E2C29] bg-[#1B1A18] p-3.5">
                          <div className="text-xs text-[#9E978E]">Avg. Weight Range</div>
                          <div className="mt-1 font-mono-tabular text-sm font-semibold text-[#F2EDE6]">
                            {Math.min(...brandShoes.map((s) => s.weightGrams))}–
                            {Math.max(...brandShoes.map((s) => s.weightGrams))} g
                          </div>
                        </div>
                        <div className="rounded-lg border border-[#2E2C29] bg-[#1B1A18] p-3.5">
                          <div className="text-xs text-[#9E978E]">Avg. Heel Drop</div>
                          <div className="mt-1 font-mono-tabular text-sm font-semibold text-[#F2EDE6]">
                            {Math.min(...brandShoes.map((s) => s.heelDropMm))}–
                            {Math.max(...brandShoes.map((s) => s.heelDropMm))} mm
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#262422] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <span className="text-xs text-[#9E978E]">
                  Filter {brand.name} catalog by category:
                </span>
                <div className="flex flex-nowrap overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 gap-1.5">
                  {brandCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`min-h-10 sm:min-h-8 rounded-md px-3.5 sm:px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-[#B07B4F] text-[#0B0B0A]'
                          : 'bg-[#1D1C1A] text-[#C8C0B6] hover:text-[#F2EDE6]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8-SKU Product Grid */}
      <section className="border-b border-[#2E2C29] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-[#B07B4F]">
                Complete {brand.name} Lineup
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#F2EDE6]">
                {filteredShoes.length} {brand.name} Models Available in India
              </h2>
            </div>

            {filteredShoes.length < brandShoes.length && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  setBudgetCap('all');
                  setGaitMode('all');
                  setWorkoutMode('all');
                }}
                className="text-xs font-medium text-[#B07B4F] hover:underline cursor-pointer"
              >
                Reset Brand Filters ({brandShoes.length} total)
              </button>
            )}
          </div>

          {filteredShoes.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#2E2C29] bg-[#141413] p-10 text-center">
              <p className="text-sm text-[#C8C0B6]">
                No {brand.name} models match this exact filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  setBudgetCap('all');
                  setGaitMode('all');
                  setWorkoutMode('all');
                }}
                className="mt-4 rounded-md bg-[#B07B4F] px-4 py-2 text-xs font-semibold text-[#0B0B0A] cursor-pointer"
              >
                Show All {brandShoes.length} {brand.name} Models
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredShoes.map((shoe) => (
                <ShoeCard
                  key={shoe.id}
                  shoe={shoe}
                  angleMode={brand.layoutMode === 'studio-grid-360' ? angleView : 'lateral'}
                  isCompared={compareIds.includes(shoe.id)}
                  canAddMore={compareIds.length < 3}
                  onToggleCompare={onToggleCompare}
                  onInspectShoe={onInspectShoe}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Story / Purpose & Partner Retailers */}
      <section className="bg-[#111110] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-medium text-[#B07B4F]">Brand Story & Purpose</div>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F2EDE6]">
                Why {brand.name} Matters in India
              </h2>
              <p className="mt-4 text-base text-[#C8C0B6] leading-relaxed">
                {brand.brandStory}
              </p>
            </div>

            <div className="rounded-xl border border-[#2E2C29] bg-[#161514] p-6 lg:col-span-5">
              <div className="text-xs font-medium text-[#9E978E]">
                Verified Purchase Channels (D2C + Partner Fallback)
              </div>
              <div className="mt-4 space-y-2.5">
                {brand.partnerRetailers.map((retailer) => (
                  <a
                    key={retailer.name}
                    href={retailer.isOfficialD2C ? `/go/${brand.id}` : retailer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-11 items-center justify-between rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                      retailer.isOfficialD2C
                        ? 'bg-[#B07B4F] text-[#0B0B0A] font-semibold hover:bg-[#C68E5E]'
                        : 'border border-[#2E2C29] bg-[#1D1C1A] text-[#F2EDE6] hover:border-[#B07B4F]'
                    }`}
                  >
                    <span>{retailer.name}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <span>{retailer.isOfficialD2C ? 'Official D2C' : 'Retail Partner'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={onNavigateCompare}
                className="mt-4 inline-flex w-full min-h-10 items-center justify-center gap-1.5 text-xs font-medium text-[#B07B4F] hover:underline cursor-pointer"
              >
                <span>Compare {brand.name} specs in the Comparison Tool</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
