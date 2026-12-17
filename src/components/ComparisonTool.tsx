import React, { useMemo, useState } from 'react';
import { ExternalLink, Plus, RotateCcw, X } from 'lucide-react';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { SHOES, SHOE_MAP } from '../data/shoes';
import {
  BrandId,
  CushioningType,
  ShoeCategory,
  ShoeSKU,
} from '../types/footwear';
import { formatInr, getDiscountPercent } from '../utils/format';
import { ShoeMedia } from './ShoeMedia';

interface ComparisonToolProps {
  compareShoeIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
}

export const ComparisonTool: React.FC<ComparisonToolProps> = ({
  compareShoeIds,
  onSetCompareIds,
  onSelectBrand,
  onInspectShoe,
}) => {
  const [mode, setMode] = useState<'shoes' | 'brands'>('shoes');
  const [selectedBrandIds, setSelectedBrandIds] = useState<BrandId[]>([
    'nike',
    'asics',
    'campus',
  ]);
  const [highlightDiff, setHighlightDiff] = useState(true);

  // PRD 4.3 Filters: price range, use case, cushioning type, size availability
  const [filterUseCase, setFilterUseCase] = useState<ShoeCategory | 'All'>('All');
  const [filterMaxPrice, setFilterMaxPrice] = useState<number>(25000);
  const [filterCushioning, setFilterCushioning] = useState<CushioningType | 'All'>('All');
  const [filterSizeUk, setFilterSizeUk] = useState<number | 'All'>('All');

  const comparedShoes = useMemo(
    () => compareShoeIds.map((id) => SHOE_MAP[id]).filter(Boolean),
    [compareShoeIds]
  );

  const filteredCandidateShoes = useMemo(() => {
    return SHOES.filter((s) => {
      if (filterUseCase !== 'All' && s.category !== filterUseCase) return false;
      if (s.priceInr > filterMaxPrice) return false;
      if (filterCushioning !== 'All' && s.cushioningType !== filterCushioning) return false;
      if (filterSizeUk !== 'All' && !s.sizesUk.includes(filterSizeUk)) return false;
      return true;
    });
  }, [filterUseCase, filterMaxPrice, filterCushioning, filterSizeUk]);

  const handleReplaceShoeSlot = (slotIndex: number, newShoeId: string) => {
    if (!newShoeId) return;
    const next = [...compareShoeIds];
    if (slotIndex < next.length) {
      next[slotIndex] = newShoeId;
    } else if (next.length < 3) {
      next.push(newShoeId);
    }
    onSetCompareIds(Array.from(new Set(next)).slice(0, 3));
  };

  const handleRemoveShoe = (shoeId: string) => {
    onSetCompareIds(compareShoeIds.filter((id) => id !== shoeId));
  };

  const handleAddCandidateShoe = (shoeId: string) => {
    if (compareShoeIds.includes(shoeId)) return;
    if (compareShoeIds.length >= 3) {
      onSetCompareIds([...compareShoeIds.slice(0, 2), shoeId]);
    } else {
      onSetCompareIds([...compareShoeIds, shoeId]);
    }
  };

  const handleReplaceBrandSlot = (slotIndex: number, newBrandId: BrandId) => {
    const next = [...selectedBrandIds];
    next[slotIndex] = newBrandId;
    setSelectedBrandIds(next);
  };

  const diffClass = (values: (string | number)[]) => {
    if (!highlightDiff || values.length < 2) return '';
    const allEqual = values.every((v) => v === values[0]);
    return allEqual ? '' : 'text-[#F2EDE6] font-semibold';
  };

  const shoeSpecRows: {
    label: string;
    render: (s: ShoeSKU) => string;
    mono?: boolean;
  }[] = [
    {
      label: 'Brand',
      render: (s) => BRAND_MAP[s.brandId]?.name ?? s.brandId,
    },
    {
      label: 'Category / Use Case',
      render: (s) => s.category,
    },
    {
      label: 'Selling Price (INR)',
      render: (s) => formatInr(s.priceInr),
      mono: true,
    },
    {
      label: 'MRP & Savings',
      render: (s) => {
        const pct = getDiscountPercent(s.priceInr, s.mrpInr);
        return pct > 0
          ? `${formatInr(s.mrpInr)} (${pct}% off)`
          : `${formatInr(s.mrpInr)} (Full MRP)`;
      },
      mono: true,
    },
    {
      label: 'Cushioning Tech',
      render: (s) => s.cushioningName,
    },
    {
      label: 'Weight',
      render: (s) => `${s.weightGrams} g`,
      mono: true,
    },
    {
      label: 'Heel-to-Toe Drop',
      render: (s) => `${s.heelDropMm} mm`,
      mono: true,
    },
    {
      label: 'Upper Material',
      render: (s) => s.upperMaterial,
    },
    {
      label: 'Outsole Grip',
      render: (s) => s.outsoleTech,
    },
    {
      label: 'UK Sizes Available',
      render: (s) => `UK ${s.sizesUk[0]} – UK ${s.sizesUk[s.sizesUk.length - 1]}`,
      mono: true,
    },
    {
      label: 'Best Suited For',
      render: (s) => s.bestFor,
    },
  ];

  const brandSpecRows: {
    label: string;
    render: (id: BrandId) => string;
    mono?: boolean;
  }[] = [
    { label: 'Target Segment', render: (id) => BRAND_MAP[id].segment },
    { label: 'Market Tier', render: (id) => BRAND_MAP[id].positioningTier },
    {
      label: 'India Price Band',
      render: (id) =>
        `${formatInr(BRAND_MAP[id].priceRangeInr[0])} – ${formatInr(BRAND_MAP[id].priceRangeInr[1])}`,
      mono: true,
    },
    { label: 'Core Categories', render: (id) => BRAND_MAP[id].primaryCategories.join(', ') },
    { label: 'Signature Tech', render: (id) => BRAND_MAP[id].flagshipTech },
    { label: 'Target Age Group', render: (id) => BRAND_MAP[id].audienceAge },
    { label: 'Top Strength', render: (id) => BRAND_MAP[id].keyStrengths[0] },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-col gap-6 border-b border-[#2E2C29] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-xs font-medium text-[#B07B4F]">
            Side-by-Side Comparison Matrix
          </div>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl">
            Compare Up to 3 {mode === 'shoes' ? 'Models' : 'Brands'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#C8C0B6]">
            Evaluate real-world INR pricing, cushioning architecture, heel drop, weight, and UK size availability side-by-side before clicking through to purchase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg border border-[#2E2C29] bg-[#141413] p-1">
            <button
              type="button"
              onClick={() => setMode('shoes')}
              className={`min-h-10 sm:min-h-9 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'shoes'
                  ? 'bg-[#B07B4F] text-[#0B0B0A]'
                  : 'text-[#9E978E] hover:text-[#F2EDE6]'
              }`}
            >
              Compare Models ({comparedShoes.length}/3)
            </button>
            <button
              type="button"
              onClick={() => setMode('brands')}
              className={`min-h-10 sm:min-h-9 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'brands'
                  ? 'bg-[#B07B4F] text-[#0B0B0A]'
                  : 'text-[#9E978E] hover:text-[#F2EDE6]'
              }`}
            >
              Compare Brands (3)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setHighlightDiff((prev) => !prev)}
            className={`min-h-11 sm:min-h-10 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              highlightDiff
                ? 'border-[#B07B4F] bg-[#241A12] text-[#F2EDE6]'
                : 'border-[#2E2C29] bg-[#141413] text-[#9E978E]'
            }`}
          >
            Highlight Differences: {highlightDiff ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* ======================== SHOE COMPARISON MODE ======================== */}
      {mode === 'shoes' && (
        <>
          {/* Filter Bar to Discover & Add Models */}
          <section
            aria-label="Comparison shoe finder filters"
            className="mt-6 rounded-xl border border-[#2E2C29] bg-[#141413] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-[#F2EDE6]">
                Filter & Add Models to Compare ({filteredCandidateShoes.length} matching)
              </div>
              <button
                type="button"
                onClick={() => {
                  setFilterUseCase('All');
                  setFilterMaxPrice(25000);
                  setFilterCushioning('All');
                  setFilterSizeUk('All');
                }}
                className="inline-flex min-h-9 items-center gap-1.5 text-xs text-[#B07B4F] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block">
                <span className="text-xs text-[#9E978E]">Use Case</span>
                <select
                  value={filterUseCase}
                  onChange={(e) => setFilterUseCase(e.target.value as ShoeCategory | 'All')}
                  className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm sm:text-xs text-[#F2EDE6]"
                >
                  <option value="All">All Use Cases</option>
                  <option value="Running">Running</option>
                  <option value="Training">Training</option>
                  <option value="Casual">Casual</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Comfort">Comfort</option>
                </select>
              </label>

              <label className="block">
                <div className="flex items-center justify-between text-xs text-[#9E978E]">
                  <span>Max Price</span>
                  <span className="font-mono-tabular text-[#D6B08E]">
                    {formatInr(filterMaxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={25000}
                  step={500}
                  value={filterMaxPrice}
                  onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
                  className="mt-3.5 w-full accent-[#B07B4F] cursor-pointer"
                />
              </label>

              <label className="block">
                <span className="text-xs text-[#9E978E]">Cushioning Type</span>
                <select
                  value={filterCushioning}
                  onChange={(e) =>
                    setFilterCushioning(e.target.value as CushioningType | 'All')
                  }
                  className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm sm:text-xs text-[#F2EDE6]"
                >
                  <option value="All">All Cushioning Systems</option>
                  <option value="Nitrogen / Carbon Foam">Nitrogen / Carbon Foam</option>
                  <option value="Gel & Impact Foam">Gel & Impact Foam</option>
                  <option value="Dual-Density Training">Dual-Density Training</option>
                  <option value="Memory & Arch Comfort">Memory & Arch Comfort</option>
                  <option value="EVA Value Cushion">EVA Value Cushion</option>
                  <option value="Rugged Trail Lug">Rugged Trail Lug</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs text-[#9E978E]">UK Size Availability</span>
                <select
                  value={filterSizeUk}
                  onChange={(e) =>
                    setFilterSizeUk(
                      e.target.value === 'All' ? 'All' : Number(e.target.value)
                    )
                  }
                  className="mt-1 min-h-11 sm:min-h-10 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm sm:text-xs text-[#F2EDE6]"
                >
                  <option value="All">Any UK Size</option>
                  {[6, 7, 8, 9, 10, 11, 12].map((s) => (
                    <option key={s} value={s}>
                      UK {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Quick-Add Filtered Chips */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {filteredCandidateShoes.slice(0, 12).map((candidate) => {
                const selected = compareShoeIds.includes(candidate.id);
                const brandName = BRAND_MAP[candidate.brandId]?.name;
                return (
                  <button
                    key={candidate.id}
                    type="button"
                    onClick={() =>
                      selected
                        ? handleRemoveShoe(candidate.id)
                        : handleAddCandidateShoe(candidate.id)
                    }
                    className={`inline-flex min-h-10 sm:min-h-9 items-center gap-2 rounded-md border px-3 py-1.5 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#B07B4F] bg-[#2D2016] text-[#F2EDE6]'
                        : 'border-[#2E2C29] bg-[#191816] text-[#C8C0B6] hover:border-[#8C5E3C]'
                    }`}
                  >
                    <Plus className={`h-3 w-3 ${selected ? 'rotate-45 text-[#B07B4F]' : ''}`} />
                    <span>
                      {brandName} {candidate.name}
                    </span>
                    <span className="font-mono-tabular text-[#9E978E]">
                      {formatInr(candidate.priceInr)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* MOBILE SHOE COMPARISON STACK (No Horizontal Scroll Required) */}
          <div className="mt-6 space-y-6 md:hidden">
            <div className="grid gap-4">
              {[0, 1, 2].map((slotIdx) => {
                const shoe = comparedShoes[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className="rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                  >
                    {shoe ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#B07B4F]">
                            Slot {slotIdx + 1} · {BRAND_MAP[shoe.brandId]?.name}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${shoe.name}`}
                            onClick={() => handleRemoveShoe(shoe.id)}
                            className="flex h-10 w-10 items-center justify-center rounded text-[#9E978E] hover:bg-[#232220] hover:text-[#F2EDE6] cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onInspectShoe(shoe)}
                            className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-[#2E2C29] cursor-pointer"
                          >
                            <ShoeMedia
                              src={shoe.image}
                              alt={shoe.imageAlt}
                              fallbackTitle={shoe.name}
                              className="h-full w-full"
                            />
                          </button>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-semibold text-[#F2EDE6] truncate">
                              {shoe.name}
                            </h3>
                            <div className="mt-0.5 font-mono-tabular text-base font-semibold text-[#D6B08E]">
                              {formatInr(shoe.priceInr)}
                            </div>
                            <div className="mt-1 text-xs text-[#9E978E]">
                              {shoe.category} · {shoe.weightGrams} g
                            </div>
                          </div>
                        </div>

                        <div className="mt-3">
                          <select
                            aria-label={`Change shoe in slot ${slotIdx + 1}`}
                            value={shoe.id}
                            onChange={(e) => handleReplaceShoeSlot(slotIdx, e.target.value)}
                            className="min-h-11 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm text-[#C8C0B6]"
                          >
                            {SHOES.map((option) => (
                              <option key={option.id} value={option.id}>
                                {BRAND_MAP[option.brandId]?.name} — {option.name} ({formatInr(option.priceInr)})
                              </option>
                            ))}
                          </select>
                        </div>
                      </>
                    ) : (
                      <div className="py-3 text-center">
                        <span className="text-xs text-[#9E978E]">Empty Slot {slotIdx + 1}</span>
                        <select
                          aria-label={`Add shoe to slot ${slotIdx + 1}`}
                          value=""
                          onChange={(e) => handleReplaceShoeSlot(slotIdx, e.target.value)}
                          className="mt-2 min-h-11 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm text-[#F2EDE6]"
                        >
                          <option value="">+ Select a shoe model...</option>
                          {filteredCandidateShoes.map((option) => (
                            <option key={option.id} value={option.id}>
                              {BRAND_MAP[option.brandId]?.name} — {option.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {comparedShoes.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#F2EDE6]">
                  Side-by-Side Specs
                </h2>

                {shoeSpecRows.map((row) => {
                  const values = comparedShoes.map((s) => row.render(s));
                  return (
                    <div
                      key={row.label}
                      className="rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                    >
                      <div className="text-xs font-medium text-[#9E978E]">{row.label}</div>
                      <div className="mt-2.5 space-y-2 border-t border-[#262422] pt-2.5">
                        {comparedShoes.map((shoe, idx) => (
                          <div
                            key={`${row.label}-${shoe.id}`}
                            className="flex items-start justify-between gap-3 text-xs"
                          >
                            <span className="text-[#9E978E] shrink-0">
                              {idx + 1}. {BRAND_MAP[shoe.brandId]?.name} {shoe.name}
                            </span>
                            <span
                              className={`text-right ${
                                row.mono ? 'font-mono-tabular' : ''
                              } ${diffClass(values) || 'text-[#C8C0B6]'}`}
                            >
                              {row.render(shoe)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <div className="rounded-xl border border-[#2E2C29] bg-[#181715] p-4">
                  <div className="text-xs font-medium text-[#9E978E]">Verified Purchase Links</div>
                  <div className="mt-3 space-y-2.5">
                    {comparedShoes.map((shoe) => {
                      const primaryRetailer = shoe.retailers[0];
                      if (!primaryRetailer) return null;
                      return (
                        <a
                          key={shoe.id}
                          href={primaryRetailer.isOfficialD2C ? `/go/${shoe.brandId}` : primaryRetailer.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-11 w-full items-center justify-between rounded-md bg-[#B07B4F] px-4 py-2 text-xs font-semibold text-[#0B0B0A]"
                        >
                          <span className="truncate">
                            Buy {shoe.name} on {primaryRetailer.name}
                          </span>
                          <ExternalLink className="ml-2 h-3.5 w-3.5 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* DESKTOP 3-Column Comparison Cards & Spec Matrix */}
          <div className="mt-8 hidden overflow-x-auto md:block">
            <div className="min-w-[760px]">
              {/* Top 3 Selector Columns */}
              <div className="grid grid-cols-4 gap-4">
                <div className="flex flex-col justify-end pb-4">
                  <div className="text-xs font-medium text-[#9E978E]">Specifications</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#F2EDE6]">
                    Model Matrix
                  </div>
                </div>

                {[0, 1, 2].map((slotIdx) => {
                  const shoe = comparedShoes[slotIdx];
                  return (
                    <div
                      key={slotIdx}
                      className="flex flex-col justify-between rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                    >
                      {shoe ? (
                        <>
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-[#B07B4F]">
                                Slot {slotIdx + 1} · {BRAND_MAP[shoe.brandId]?.name}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove ${shoe.name}`}
                                onClick={() => handleRemoveShoe(shoe.id)}
                                className="flex h-7 w-7 items-center justify-center rounded text-[#9E978E] hover:bg-[#232220] hover:text-[#F2EDE6] cursor-pointer"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onInspectShoe(shoe)}
                              className="mt-2 block aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#2E2C29] cursor-pointer"
                            >
                              <ShoeMedia
                                src={shoe.image}
                                alt={shoe.imageAlt}
                                fallbackTitle={shoe.name}
                                className="h-full w-full"
                              />
                            </button>

                            <h3 className="mt-3 text-base font-semibold text-[#F2EDE6]">
                              {shoe.name}
                            </h3>
                            <div className="mt-1 font-mono-tabular text-lg font-semibold text-[#D6B08E]">
                              {formatInr(shoe.priceInr)}
                            </div>
                          </div>

                          <div className="mt-4">
                            <select
                              aria-label={`Change shoe in slot ${slotIdx + 1}`}
                              value={shoe.id}
                              onChange={(e) => handleReplaceShoeSlot(slotIdx, e.target.value)}
                              className="h-9 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-2.5 text-xs text-[#C8C0B6]"
                            >
                              {SHOES.map((option) => (
                                <option key={option.id} value={option.id}>
                                  {BRAND_MAP[option.brandId]?.name} — {option.name} ({formatInr(option.priceInr)})
                                </option>
                              ))}
                            </select>
                          </div>
                        </>
                      ) : (
                        <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
                          <span className="text-xs text-[#9E978E]">Empty Slot {slotIdx + 1}</span>
                          <select
                            aria-label={`Add shoe to slot ${slotIdx + 1}`}
                            value=""
                            onChange={(e) => handleReplaceShoeSlot(slotIdx, e.target.value)}
                            className="mt-3 h-10 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-xs text-[#F2EDE6]"
                          >
                            <option value="">+ Select a shoe model...</option>
                            {filteredCandidateShoes.map((option) => (
                              <option key={option.id} value={option.id}>
                                {BRAND_MAP[option.brandId]?.name} — {option.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Technical Spec Comparison Rows */}
              {comparedShoes.length > 0 && (
                <div className="mt-6 overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413]">
                  {shoeSpecRows.map((row, rIdx) => {
                    const values = comparedShoes.map((s) => row.render(s));
                    return (
                      <div
                        key={row.label}
                        className={`grid grid-cols-4 gap-4 px-5 py-3.5 text-sm ${
                          rIdx > 0 ? 'border-t border-[#262422]' : ''
                        }`}
                      >
                        <div className="text-xs font-medium text-[#9E978E]">{row.label}</div>
                        {[0, 1, 2].map((colIdx) => {
                          const shoe = comparedShoes[colIdx];
                          return (
                            <div
                              key={colIdx}
                              className={`text-xs ${
                                row.mono ? 'font-mono-tabular' : ''
                              } ${shoe ? diffClass(values) || 'text-[#C8C0B6]' : 'text-[#5A5752]'}`}
                            >
                              {shoe ? row.render(shoe) : '—'}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}

                  {/* Outbound Purchase CTA Row */}
                  <div className="grid grid-cols-4 gap-4 border-t border-[#2E2C29] bg-[#181715] px-5 py-4">
                    <div className="text-xs font-medium text-[#9E978E]">Purchase Link</div>
                    {[0, 1, 2].map((colIdx) => {
                      const shoe = comparedShoes[colIdx];
                      const primaryRetailer = shoe?.retailers[0];
                      return (
                        <div key={colIdx}>
                          {shoe && primaryRetailer ? (
                            <a
                              href={primaryRetailer.isOfficialD2C ? `/go/${shoe.brandId}` : primaryRetailer.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#B07B4F] px-3.5 py-2 text-xs font-semibold text-[#0B0B0A] whitespace-nowrap hover:bg-[#C68E5E]"
                            >
                              <span>Buy on {primaryRetailer.name}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span className="text-xs text-[#5A5752]">—</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* ======================== BRAND COMPARISON MODE ======================== */}
      {mode === 'brands' && (
        <>
          {/* Mobile Brand Comparison Stack */}
          <div className="mt-6 space-y-6 md:hidden">
            <div className="grid gap-4">
              {[0, 1, 2].map((slotIdx) => {
                const b = BRAND_MAP[selectedBrandIds[slotIdx]];
                return (
                  <div
                    key={slotIdx}
                    className="rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                  >
                    <div className="text-xs font-medium text-[#B07B4F]">Brand Slot {slotIdx + 1}</div>
                    <select
                      aria-label={`Select brand for column ${slotIdx + 1}`}
                      value={b.id}
                      onChange={(e) =>
                        handleReplaceBrandSlot(slotIdx, e.target.value as BrandId)
                      }
                      className="mt-1.5 min-h-11 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm font-semibold text-[#F2EDE6]"
                    >
                      {BRANDS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name} ({option.positioningTier})
                        </option>
                      ))}
                    </select>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-[#2E2C29]">
                        <ShoeMedia
                          src={b.heroImage}
                          alt={b.heroImageAlt}
                          fallbackTitle={b.name}
                          className="h-full w-full"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectBrand(b.id)}
                        className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 py-2 text-xs font-medium text-[#F2EDE6] hover:border-[#B07B4F] cursor-pointer"
                      >
                        Open {b.name} Hub
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3">
              {brandSpecRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                >
                  <div className="text-xs font-medium text-[#9E978E]">{row.label}</div>
                  <div className="mt-2.5 space-y-2 border-t border-[#262422] pt-2.5">
                    {selectedBrandIds.map((id, idx) => (
                      <div
                        key={`${row.label}-${id}-${idx}`}
                        className="flex items-start justify-between gap-3 text-xs"
                      >
                        <span className="text-[#9E978E] shrink-0">
                          {idx + 1}. {BRAND_MAP[id].name}
                        </span>
                        <span className={`text-right text-[#F2EDE6] ${row.mono ? 'font-mono-tabular' : ''}`}>
                          {row.render(id)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Brand Comparison Table */}
          <div className="mt-8 hidden overflow-x-auto md:block">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-4 gap-4">
                <div className="flex flex-col justify-end pb-4">
                  <div className="text-xs font-medium text-[#9E978E]">Brand Positioning</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#F2EDE6]">
                    Brand Matrix
                  </div>
                </div>

                {[0, 1, 2].map((slotIdx) => {
                  const b = BRAND_MAP[selectedBrandIds[slotIdx]];
                  return (
                    <div
                      key={slotIdx}
                      className="rounded-xl border border-[#2E2C29] bg-[#141413] p-4"
                    >
                      <select
                        aria-label={`Select brand for column ${slotIdx + 1}`}
                        value={b.id}
                        onChange={(e) =>
                          handleReplaceBrandSlot(slotIdx, e.target.value as BrandId)
                        }
                        className="h-10 w-full rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 text-sm font-semibold text-[#F2EDE6]"
                      >
                        {BRANDS.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.name} ({option.positioningTier})
                          </option>
                        ))}
                      </select>

                      <div className="mt-3 aspect-[4/3] overflow-hidden rounded-lg border border-[#2E2C29]">
                        <ShoeMedia
                          src={b.heroImage}
                          alt={b.heroImageAlt}
                          fallbackTitle={b.name}
                          className="h-full w-full"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectBrand(b.id)}
                        className="mt-3 inline-flex w-full min-h-9 items-center justify-center rounded-md border border-[#2E2C29] bg-[#1B1A18] px-3 py-1.5 text-xs font-medium text-[#F2EDE6] hover:border-[#B07B4F] cursor-pointer"
                      >
                        Open {b.name} Landing Page
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413]">
                {brandSpecRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-4 gap-4 px-5 py-3.5 ${
                      idx > 0 ? 'border-t border-[#262422]' : ''
                    }`}
                  >
                    <div className="text-xs font-medium text-[#9E978E]">{row.label}</div>
                    {selectedBrandIds.map((id, colIdx) => (
                      <div
                        key={`${id}-${colIdx}`}
                        className={`text-xs text-[#F2EDE6] ${
                          row.mono ? 'font-mono-tabular' : ''
                        }`}
                      >
                        {row.render(id)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
};
