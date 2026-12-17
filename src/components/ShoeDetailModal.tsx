import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Plus, X } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { BrandId, ShoeSKU } from '../types/footwear';
import { formatInr, getDiscountPercent } from '../utils/format';
import { ShoeMedia } from './ShoeMedia';

interface ShoeDetailModalProps {
  shoe: ShoeSKU | null;
  onClose: () => void;
  isCompared: boolean;
  canAddMore: boolean;
  onToggleCompare: (shoeId: string) => void;
  onNavigateBrand: (brandId: BrandId) => void;
}

export const ShoeDetailModal: React.FC<ShoeDetailModalProps> = ({
  shoe,
  onClose,
  isCompared,
  canAddMore,
  onToggleCompare,
  onNavigateBrand,
}) => {
  const [selectedUkSize, setSelectedUkSize] = useState<number>(8);
  const [angleMode, setAngleMode] = useState<'lateral' | 'profile-zoom' | 'sole-focus'>('lateral');

  useEffect(() => {
    if (shoe) {
      setSelectedUkSize(shoe.sizesUk.includes(8) ? 8 : shoe.sizesUk[0]);
      setAngleMode('lateral');
    }
  }, [shoe]);

  useEffect(() => {
    if (!shoe) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [shoe, onClose]);

  if (!shoe) return null;

  const brand = BRAND_MAP[shoe.brandId];
  const discount = getDiscountPercent(shoe.priceInr, shoe.mrpInr);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${brand?.name} ${shoe.name} specifications`}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-xl border border-[#2E2C29] bg-[#121211] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-[#2E2C29] bg-[#1A1918]/90 text-[#F2EDE6] hover:border-[#B07B4F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid lg:grid-cols-12">
          {/* Sticky Studio Visual Left */}
          <div className="lg:col-span-6 bg-[#171615] p-5 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#2E2C29]">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#2E2C29]">
              <ShoeMedia
                src={shoe.image}
                alt={shoe.imageAlt}
                angleMode={angleMode}
                fallbackTitle={shoe.name}
                className="h-full w-full"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 rounded-md bg-[#1F1E1C] p-1">
                {(['lateral', 'profile-zoom', 'sole-focus'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAngleMode(mode)}
                    className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      angleMode === mode
                        ? 'bg-[#B07B4F] text-[#0B0B0A]'
                        : 'text-[#9E978E] hover:text-[#F2EDE6]'
                    }`}
                  >
                    {mode === 'lateral'
                      ? 'Side Profile'
                      : mode === 'profile-zoom'
                        ? 'Upper Mesh'
                        : 'Sole Tread'}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#9E978E]">{shoe.colorway}</span>
            </div>
          </div>

          {/* Contiguous Purchase & Spec Module Right */}
          <div className="lg:col-span-6 p-5 pb-8 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-10 text-xs text-[#9E978E]">
                <button
                  type="button"
                  onClick={() => {
                    onNavigateBrand(shoe.brandId);
                    onClose();
                  }}
                  className="font-semibold text-[#B07B4F] hover:underline cursor-pointer"
                >
                  {brand?.name}
                </button>
                <span aria-hidden="true">·</span>
                <span>{shoe.category}</span>
                <span aria-hidden="true">·</span>
                <span>Best for {shoe.bestFor}</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2EDE6]">
                {shoe.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-mono-tabular text-2xl font-medium text-[#F2EDE6]">
                  {formatInr(shoe.priceInr)}
                </span>
                {shoe.mrpInr > shoe.priceInr && (
                  <>
                    <span className="font-mono-tabular text-sm text-[#7A746C] line-through">
                      {formatInr(shoe.mrpInr)}
                    </span>
                    <span className="text-xs font-medium text-[#D6B08E] tabular-nums">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 text-sm text-[#C8C0B6] leading-relaxed">
                {shoe.summary}
              </p>

              {/* Spec Matrix */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#2E2C29] py-4">
                <div>
                  <div className="text-xs text-[#9E978E]">Cushioning</div>
                  <div className="mt-0.5 text-sm font-medium text-[#F2EDE6]">
                    {shoe.cushioningName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9E978E]">Weight / Drop</div>
                  <div className="mt-0.5 font-mono-tabular text-sm font-medium text-[#F2EDE6]">
                    {shoe.weightGrams} g · {shoe.heelDropMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9E978E]">Upper Material</div>
                  <div className="mt-0.5 text-sm font-medium text-[#F2EDE6]">
                    {shoe.upperMaterial}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9E978E]">Outsole Compound</div>
                  <div className="mt-0.5 text-sm font-medium text-[#F2EDE6]">
                    {shoe.outsoleTech}
                  </div>
                </div>
              </div>

              {/* UK Size Availability */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#C8C0B6]">Select India / UK Size</span>
                  <span className="font-mono-tabular text-[#9E978E]">
                    UK {selectedUkSize} selected
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[6, 7, 8, 9, 10, 11, 12].map((size) => {
                    const available = shoe.sizesUk.includes(size);
                    const active = selectedUkSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedUkSize(size)}
                        className={`min-h-11 min-w-[50px] rounded-md border px-3 font-mono-tabular text-xs font-medium transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                          active
                            ? 'border-[#B07B4F] bg-[#B07B4F] text-[#0B0B0A]'
                            : 'border-[#2E2C29] bg-[#1A1918] text-[#F2EDE6] hover:border-[#8C5E3C]'
                        }`}
                      >
                        UK {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Outbound Purchase Channels & Compare Action */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                {shoe.retailers.map((retailer) => (
                  <a
                    key={retailer.name}
                    href={retailer.isOfficialD2C ? `/go/${shoe.brandId}` : retailer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      retailer.isOfficialD2C
                        ? 'bg-[#B07B4F] text-[#0B0B0A] hover:bg-[#C68E5E]'
                        : 'border border-[#2E2C29] bg-[#1C1B19] text-[#F2EDE6] hover:border-[#B07B4F]'
                    }`}
                  >
                    <span>Buy on {retailer.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!isCompared && !canAddMore}
                  onClick={() => onToggleCompare(shoe.id)}
                  className={`inline-flex min-h-11 sm:min-h-10 items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 ${
                    isCompared
                      ? 'border-[#B07B4F] bg-[#2D2016] text-[#F2EDE6]'
                      : 'border-[#2E2C29] bg-[#171615] text-[#C8C0B6] hover:border-[#8C5E3C]'
                  }`}
                >
                  {isCompared ? <Check className="h-4 w-4 text-[#B07B4F]" /> : <Plus className="h-4 w-4" />}
                  <span>{isCompared ? 'Added to Compare Tray' : 'Add to Side-by-Side Compare'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateBrand(shoe.brandId);
                    onClose();
                  }}
                  className="min-h-10 text-xs font-medium text-[#9E978E] hover:text-[#F2EDE6] underline underline-offset-4 cursor-pointer"
                >
                  Visit {brand?.name} Hub
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Mobile Sticky Bottom Bar (Single Primary Action) */}
        {shoe.retailers[0] && (
          <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t border-[#2E2C29] bg-[#121211]/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
            <div className="min-w-0">
              <div className="truncate text-xs text-[#9E978E]">UK {selectedUkSize}</div>
              <div className="font-mono-tabular text-base font-semibold text-[#F2EDE6]">
                {formatInr(shoe.priceInr)}
              </div>
            </div>
            <a
              href={shoe.retailers[0].isOfficialD2C ? `/go/${shoe.brandId}` : shoe.retailers[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[#B07B4F] px-4 py-2 text-xs font-semibold text-[#0B0B0A] whitespace-nowrap shrink-0"
            >
              <span>Buy on {shoe.retailers[0].name}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
