import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, TargetSegment } from '../types/footwear';
import { formatInr } from '../utils/format';
import { ShoeMedia } from './ShoeMedia';

interface BrandsDirectoryPageProps {
  onSelectBrand: (brandId: BrandId) => void;
  onNavigateCompare: () => void;
}

const SEGMENTS: (TargetSegment | 'All')[] = [
  'All',
  'Performance Athletes',
  'Style-Conscious Youth',
  'Value Shoppers',
  'Comfort Seekers',
  'Outdoor & Adventure',
];

export const BrandsDirectoryPage: React.FC<BrandsDirectoryPageProps> = ({
  onSelectBrand,
  onNavigateCompare,
}) => {
  const [selectedSegment, setSelectedSegment] = useState<TargetSegment | 'All'>('All');

  const filteredBrands = useMemo(() => {
    if (selectedSegment === 'All') return BRANDS;
    return BRANDS.filter((b) => b.segment === selectedSegment);
  }, [selectedSegment]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-[#2E2C29] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-xs font-medium text-[#B07B4F]">
            India Footwear Landscape · 10 Brands
          </div>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F2EDE6] sm:text-5xl [text-wrap:balance]">
            Compare Brand Positioning & Open Dedicated Flagship Hubs
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#C8C0B6] leading-relaxed">
            From marathon super-foams and CrossFit lifting chassis to rugged Himalayan leather and sub-₹1,500 daily runners—each brand page adapts to its audience.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateCompare}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2E2C29] bg-[#161514] px-5 py-2.5 text-sm font-medium text-[#F2EDE6] whitespace-nowrap shrink-0 hover:border-[#B07B4F] cursor-pointer"
        >
          <span>Compare Up to 3 Brands Side-by-Side</span>
          <ArrowRight className="h-4 w-4 text-[#B07B4F]" />
        </button>
      </div>

      {/* Segment Filter Tabs */}
      <div className="mt-6 flex flex-nowrap overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 gap-2">
        {SEGMENTS.map((seg) => {
          const active = selectedSegment === seg;
          return (
            <button
              key={seg}
              type="button"
              onClick={() => setSelectedSegment(seg)}
              className={`min-h-11 sm:min-h-10 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'border-[#B07B4F] bg-[#B07B4F] text-[#0B0B0A]'
                  : 'border-[#2E2C29] bg-[#141413] text-[#C8C0B6] hover:border-[#5E574F]'
              }`}
            >
              {seg}
            </button>
          );
        })}
      </div>

      {/* Brand Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredBrands.map((brand) => {
          const skuCount = SHOES.filter((s) => s.brandId === brand.id).length;
          return (
            <article
              key={brand.id}
              className="grid overflow-hidden rounded-xl border border-[#2E2C29] bg-[#141413] sm:grid-cols-12"
            >
              <div className="relative min-h-[200px] sm:col-span-5">
                <ShoeMedia
                  src={brand.heroImage}
                  alt={brand.heroImageAlt}
                  fallbackTitle={brand.name}
                  className="h-full w-full sm:absolute sm:inset-0"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#9E978E]">
                    <span>{brand.positioningTier}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brand.segment}</span>
                  </div>

                  <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F2EDE6]">
                    {brand.name}
                  </h2>

                  <p className="mt-2 text-sm text-[#C8C0B6] leading-relaxed">
                    {brand.whoItsFor}
                  </p>

                  <div className="mt-4 space-y-1 text-xs text-[#9E978E]">
                    <div>
                      <span className="text-[#C8C0B6]">Flagship Tech:</span> {brand.flagshipTech}
                    </div>
                    <div className="font-mono-tabular">
                      <span className="font-sans text-[#C8C0B6]">Price Band:</span>{' '}
                      {formatInr(brand.priceRangeInr[0])} – {formatInr(brand.priceRangeInr[1])}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#262422] pt-4">
                  <span className="font-mono-tabular text-xs text-[#9E978E]">
                    {skuCount} catalog models
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectBrand(brand.id)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#232220] px-4 py-2 text-xs font-semibold text-[#F2EDE6] whitespace-nowrap transition-colors hover:bg-[#B07B4F] hover:text-[#0B0B0A] cursor-pointer"
                  >
                    <span>Open {brand.name} Hub</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};
