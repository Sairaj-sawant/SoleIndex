import React from 'react';
import { Check, Plus } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { ShoeSKU } from '../types/footwear';
import { formatInr, getDiscountPercent } from '../utils/format';
import { ShoeMedia } from './ShoeMedia';

interface ShoeCardProps {
  shoe: ShoeSKU;
  isCompared: boolean;
  canAddMore: boolean;
  onToggleCompare: (shoeId: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onSelectBrand?: (brandId: ShoeSKU['brandId']) => void;
  angleMode?: 'lateral' | 'profile-zoom' | 'sole-focus';
  showMrpSavings?: boolean;
}

export const ShoeCard: React.FC<ShoeCardProps> = ({
  shoe,
  isCompared,
  canAddMore,
  onToggleCompare,
  onInspectShoe,
  onSelectBrand,
  angleMode = 'lateral',
  showMrpSavings = true,
}) => {
  const brand = BRAND_MAP[shoe.brandId];
  const discount = getDiscountPercent(shoe.priceInr, shoe.mrpInr);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#2E2C29] bg-[#151413] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4A453F]">
      {/* Image Stage: 65-70% visual presence */}
      <button
        type="button"
        onClick={() => onInspectShoe(shoe)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1A1918] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B07B4F]"
      >
        <ShoeMedia
          src={shoe.image}
          alt={shoe.imageAlt}
          angleMode={angleMode}
          fallbackTitle={`${brand?.name ?? ''} ${shoe.name}`}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#151413]/90 to-transparent"
        />
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
          {shoe.colorSwatches.map((hex, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border border-white/20"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        {showMrpSavings && discount > 0 && (
          <span className="absolute bottom-3 right-4 text-xs font-medium text-[#D6B08E] tabular-nums">
            {discount}% off MRP
          </span>
        )}
      </button>

      {/* Card Body: Uniform field order */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Clean unboxed metadata */}
          <div className="flex items-center gap-2 text-xs text-[#9E978E]">
            {onSelectBrand ? (
              <button
                type="button"
                onClick={() => onSelectBrand(shoe.brandId)}
                className="font-medium text-[#C8C0B6] hover:text-[#B07B4F] cursor-pointer"
              >
                {brand?.name}
              </button>
            ) : (
              <span className="font-medium text-[#C8C0B6]">{brand?.name}</span>
            )}
            <span aria-hidden="true">·</span>
            <span>{shoe.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{shoe.weightGrams}g</span>
          </div>

          <h3 className="mt-1.5 text-base font-semibold text-[#F2EDE6] leading-snug">
            <button
              type="button"
              onClick={() => onInspectShoe(shoe)}
              className="text-left hover:text-[#B07B4F] transition-colors cursor-pointer"
            >
              {shoe.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm text-[#9E978E] leading-relaxed">
            {shoe.summary}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#272523] pt-3.5">
          <div className="flex items-baseline gap-2">
            <span className="font-mono-tabular text-[15px] font-medium text-[#F2EDE6]">
              {formatInr(shoe.priceInr)}
            </span>
            {shoe.mrpInr > shoe.priceInr && (
              <span className="font-mono-tabular text-xs text-[#7A746C] line-through">
                {formatInr(shoe.mrpInr)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!isCompared && !canAddMore}
              onClick={() => onToggleCompare(shoe.id)}
              title={
                !isCompared && !canAddMore
                  ? 'Maximum 3 shoes in comparison tray'
                  : isCompared
                    ? 'Remove from compare'
                    : 'Add to compare'
              }
              className={`inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isCompared
                  ? 'border-[#B07B4F] bg-[#2D2016] text-[#F2EDE6]'
                  : 'border-[#2E2C29] bg-[#1C1B19] text-[#D6D0C8] hover:border-[#8C5E3C]'
              }`}
            >
              {isCompared ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B07B4F]" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Compare</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onInspectShoe(shoe)}
              className="min-h-11 sm:min-h-9 rounded-md bg-[#232220] px-3 py-1.5 text-xs font-medium text-[#F2EDE6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#B07B4F] hover:text-[#0B0B0A] cursor-pointer"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
