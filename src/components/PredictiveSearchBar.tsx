import React, { useMemo, useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, ShoeSKU } from '../types/footwear';
import { formatInr } from '../utils/format';

interface PredictiveSearchBarProps {
  onSelectBrand: (brandId: BrandId) => void;
  onSelectShoe: (shoe: ShoeSKU) => void;
  placeholder?: string;
}

export const PredictiveSearchBar: React.FC<PredictiveSearchBarProps> = ({
  onSelectBrand,
  onSelectShoe,
  placeholder = 'Search Nike, Asics, Woodland, running, ₹2,000, Arch Fit...',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return {
        brands: BRANDS.slice(0, 4),
        shoes: SHOES.filter((s) => s.isTrending).slice(0, 5),
      };
    }

    const matchedBrands = BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(trimmed) ||
        b.segment.toLowerCase().includes(trimmed) ||
        b.flagshipTech.toLowerCase().includes(trimmed) ||
        b.primaryCategories.some((c) => c.toLowerCase().includes(trimmed))
    ).slice(0, 4);

    const matchedShoes = SHOES.filter((s) => {
      const brandName = BRAND_MAP[s.brandId]?.name.toLowerCase() ?? '';
      return (
        s.name.toLowerCase().includes(trimmed) ||
        brandName.includes(trimmed) ||
        s.category.toLowerCase().includes(trimmed) ||
        s.cushioningName.toLowerCase().includes(trimmed) ||
        s.bestFor.toLowerCase().includes(trimmed)
      );
    }).slice(0, 6);

    return { brands: matchedBrands, shoes: matchedShoes };
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex items-center rounded-lg border border-[#2E2C29] bg-[#141413] px-3.5 transition-colors focus-within:border-[#B07B4F]">
        <Search className="h-4 w-4 shrink-0 text-[#9E978E]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          aria-label="Search brands and sports shoes"
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder={placeholder}
          className="h-12 w-full bg-transparent px-3 text-sm text-[#F2EDE6] placeholder:text-[#7A746C] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="flex h-8 w-8 items-center justify-center rounded text-[#9E978E] hover:text-[#F2EDE6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Predictive search results"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-[420px] overflow-y-auto rounded-lg border border-[#2E2C29] bg-[#161514] p-3 shadow-2xl"
        >
          {results.brands.length === 0 && results.shoes.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-[#9E978E]">
              No matching brands or models for &ldquo;{query}&rdquo;. Try Nike, Asics, Campus, or Trail.
            </div>
          ) : (
            <div className="space-y-4">
              {results.brands.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-xs font-medium text-[#9E978E]">
                    {query.trim() ? 'Matching Brands' : 'Popular Brand Hubs'}
                  </div>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {results.brands.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => {
                          onSelectBrand(brand.id);
                          setIsOpen(false);
                        }}
                        className="flex min-h-11 items-center justify-between rounded-md px-2.5 py-2 text-left transition-colors hover:bg-[#232220] cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F2EDE6] truncate">
                            {brand.name}
                          </div>
                          <div className="text-xs text-[#9E978E] truncate">
                            {brand.segment} · {formatInr(brand.priceRangeInr[0])}–{formatInr(brand.priceRangeInr[1])}
                          </div>
                        </div>
                        <ArrowUpRight className="ml-2 h-4 w-4 shrink-0 text-[#B07B4F]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.shoes.length > 0 && (
                <div className="border-t border-[#2E2C29] pt-3">
                  <div className="px-2 pb-1.5 text-xs font-medium text-[#9E978E]">
                    {query.trim() ? 'Matching Models' : 'Trending Footwear'}
                  </div>
                  <div className="space-y-1">
                    {results.shoes.map((shoe) => {
                      const brand = BRAND_MAP[shoe.brandId];
                      return (
                        <button
                          key={shoe.id}
                          type="button"
                          onClick={() => {
                            onSelectShoe(shoe);
                            setIsOpen(false);
                          }}
                          className="flex min-h-12 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-[#232220] cursor-pointer"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={shoe.image}
                              alt={shoe.imageAlt}
                              referrerPolicy="no-referrer"
                              className="h-10 w-14 shrink-0 rounded object-cover bg-[#1F1E1C]"
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-[#F2EDE6] truncate">
                                {brand?.name} {shoe.name}
                              </div>
                              <div className="text-xs text-[#9E978E] truncate">
                                {shoe.category} · {shoe.cushioningName}
                              </div>
                            </div>
                          </div>
                          <div className="font-mono-tabular text-sm font-medium text-[#B07B4F] shrink-0">
                            {formatInr(shoe.priceInr)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
