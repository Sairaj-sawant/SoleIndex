import React, { useMemo, useState } from 'react';
import { BRANDS } from '../data/brands';
import { SHOES } from '../data/shoes';
import {
  BrandId,
  CushioningType,
  QuickFilterEntry,
  ShoeCategory,
  ShoeSKU,
} from '../types/footwear';
import { ShoeCard } from './ShoeCard';

interface CategoriesViewProps {
  initialCategory?: ShoeCategory;
  initialQuickFilter?: QuickFilterEntry;
  onSelectBrand: (brandId: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  compareIds: string[];
  onToggleCompare: (shoeId: string) => void;
}

type PriceBand = 'all' | 'under-2000' | '2000-6000' | '6000-12000' | '12000-plus';
type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'weight-asc';

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  initialCategory,
  initialQuickFilter,
  onSelectBrand,
  onInspectShoe,
  compareIds,
  onToggleCompare,
}) => {
  const [category, setCategory] = useState<ShoeCategory | 'All'>(
    initialCategory ??
      (initialQuickFilter === 'By Comfort'
        ? 'Comfort'
        : initialQuickFilter === 'By Style'
          ? 'Casual'
          : 'All')
  );
  const [brandFilter, setBrandFilter] = useState<BrandId | 'all'>('all');
  const [priceBand, setPriceBand] = useState<PriceBand>(
    initialQuickFilter === 'By Budget' ? 'under-2000' : 'all'
  );
  const [cushioning, setCushioning] = useState<CushioningType | 'all'>('all');
  const [ukSize, setUkSize] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOrder>('featured');

  const categories: (ShoeCategory | 'All')[] = [
    'All',
    'Running',
    'Training',
    'Casual',
    'Outdoor',
    'Comfort',
  ];

  const cushioningOptions: (CushioningType | 'all')[] = [
    'all',
    'Nitrogen / Carbon Foam',
    'Gel & Impact Foam',
    'Dual-Density Training',
    'Memory & Arch Comfort',
    'EVA Value Cushion',
    'Rugged Trail Lug',
  ];

  const filteredShoes = useMemo(() => {
    let list = [...SHOES];

    if (category !== 'All') list = list.filter((s) => s.category === category);
    if (brandFilter !== 'all') list = list.filter((s) => s.brandId === brandFilter);
    if (cushioning !== 'all') list = list.filter((s) => s.cushioningType === cushioning);
    if (ukSize !== 'all') list = list.filter((s) => s.sizesUk.includes(ukSize));

    if (priceBand === 'under-2000') list = list.filter((s) => s.priceInr < 2000);
    if (priceBand === '2000-6000')
      list = list.filter((s) => s.priceInr >= 2000 && s.priceInr <= 6000);
    if (priceBand === '6000-12000')
      list = list.filter((s) => s.priceInr > 6000 && s.priceInr <= 12000);
    if (priceBand === '12000-plus') list = list.filter((s) => s.priceInr > 12000);

    if (sortBy === 'price-asc') list.sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') list.sort((a, b) => b.priceInr - a.priceInr);
    if (sortBy === 'weight-asc') list.sort((a, b) => a.weightGrams - b.weightGrams);

    return list;
  }, [category, brandFilter, cushioning, ukSize, priceBand, sortBy]);

  const resetAll = () => {
    setCategory('All');
    setBrandFilter('all');
    setPriceBand('all');
    setCushioning('all');
    setUkSize('all');
    setSortBy('featured');
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#2E2C29] pb-8">
        <div className="text-xs font-medium text-[#B07B4F]">
          Full 80-Model India Footwear Catalog
        </div>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl">
          Filter by Category, Cushioning & INR Budget
        </h1>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-nowrap overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-11 sm:min-h-10 rounded-md border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === cat
                  ? 'border-[#B07B4F] bg-[#B07B4F] text-[#0B0B0A] font-semibold'
                  : 'border-[#2E2C29] bg-[#141413] text-[#C8C0B6] hover:border-[#5E574F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Multi-Dimensional Filter Controls */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block">
            <span className="text-xs text-[#9E978E]">Brand</span>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value as BrandId | 'all')}
              className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#141413] px-3 text-sm sm:text-xs text-[#F2EDE6] focus:border-[#B07B4F] focus:outline-none"
            >
              <option value="all">All 10 Brands</option>
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs text-[#9E978E]">Price Range (INR)</span>
            <select
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value as PriceBand)}
              className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#141413] px-3 text-sm sm:text-xs text-[#F2EDE6] focus:border-[#B07B4F] focus:outline-none"
            >
              <option value="all">Any Budget</option>
              <option value="under-2000">Under ₹2,000</option>
              <option value="2000-6000">₹2,000 – ₹6,000</option>
              <option value="6000-12000">₹6,000 – ₹12,000</option>
              <option value="12000-plus">₹12,000+</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs text-[#9E978E]">Cushioning System</span>
            <select
              value={cushioning}
              onChange={(e) => setCushioning(e.target.value as CushioningType | 'all')}
              className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#141413] px-3 text-sm sm:text-xs text-[#F2EDE6] focus:border-[#B07B4F] focus:outline-none"
            >
              {cushioningOptions.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Cushioning' : c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs text-[#9E978E]">UK Size Availability</span>
            <select
              value={ukSize}
              onChange={(e) =>
                setUkSize(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#141413] px-3 text-sm sm:text-xs text-[#F2EDE6] focus:border-[#B07B4F] focus:outline-none"
            >
              <option value="all">All Sizes (UK 6–12)</option>
              {[6, 7, 8, 9, 10, 11, 12].map((sz) => (
                <option key={sz} value={sz}>
                  UK {sz}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs text-[#9E978E]">Sort Order</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOrder)}
              className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#141413] px-3 text-sm sm:text-xs text-[#F2EDE6] focus:border-[#B07B4F] focus:outline-none"
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="weight-asc">Weight: Lightest First</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between">
        <p className="font-mono-tabular text-xs text-[#9E978E]">
          Showing {filteredShoes.length} of {SHOES.length} models
        </p>
        {(category !== 'All' ||
          brandFilter !== 'all' ||
          priceBand !== 'all' ||
          cushioning !== 'all' ||
          ukSize !== 'all') && (
          <button
            type="button"
            onClick={resetAll}
            className="text-xs font-medium text-[#B07B4F] hover:underline cursor-pointer"
          >
            Clear All Filters
          </button>
        )}
      </div>

      {filteredShoes.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#2E2C29] bg-[#141413] p-12 text-center">
          <p className="text-base font-medium text-[#F2EDE6]">
            No shoes match all selected filters.
          </p>
          <p className="mt-1 text-sm text-[#9E978E]">
            Widen the price range or reset cushioning filters to explore more options.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-md bg-[#B07B4F] px-5 py-2.5 text-xs font-semibold text-[#0B0B0A] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredShoes.map((shoe) => (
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
      )}
    </main>
  );
};
