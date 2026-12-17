import React from 'react';
import { BRANDS } from '../data/brands';
import { AppView, BrandId, ShoeCategory } from '../types/footwear';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onSelectCategory: (category: ShoeCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectBrand,
  onSelectCategory,
}) => {
  const categories: ShoeCategory[] = ['Running', 'Training', 'Casual', 'Outdoor', 'Comfort'];

  return (
    <footer className="border-t border-[#2E2C29] bg-[#0B0B0A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-display text-2xl font-bold tracking-tight text-[#F2EDE6]">
              SOLEINDEX
            </div>
            <p className="mt-3 max-w-sm text-sm text-[#9E978E] leading-relaxed">
              Independent footwear discovery and comparison platform built for Indian runners, gym athletes, everyday walkers, and outdoor trekkers.
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#F2EDE6]">All 10 Brand Hubs</div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {BRANDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    onSelectBrand(b.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-9 py-1 text-left text-xs text-[#9E978E] hover:text-[#B07B4F] cursor-pointer"
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#F2EDE6]">Explore by Category</div>
            <div className="mt-3 flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-9 py-1 text-left text-xs text-[#9E978E] hover:text-[#B07B4F] cursor-pointer"
                >
                  {cat} Footwear
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'blog' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-1 min-h-9 py-1 text-left text-xs text-[#9E978E] hover:text-[#B07B4F] cursor-pointer"
              >
                Footwear Blog & Guides
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'compare' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-9 py-1 text-left text-xs font-medium text-[#B07B4F] hover:underline cursor-pointer"
              >
                Side-by-Side Comparison Tool
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#262422] pt-6 text-xs text-[#7A746C] sm:flex-row sm:items-center">
          <span>SoleIndex India · Sports Shoe Showcase & Comparison</span>
          <span>Prices shown in INR (₹) · Outbound links direct to official brand & partner stores</span>
        </div>
      </div>
    </footer>
  );
};
