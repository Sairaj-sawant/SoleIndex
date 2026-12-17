import React from 'react';
import { ArrowRight, Compass, Home, Layers, SlidersHorizontal } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { AppView, BrandId, ShoeSKU } from '../types/footwear';
import { PredictiveSearchBar } from './PredictiveSearchBar';

interface NotFoundPageProps {
  requestedPath?: string;
  onNavigate: (view: AppView) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  requestedPath,
  onNavigate,
  onSelectBrand,
  onInspectShoe,
}) => {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-xl border border-[#2E2C29] bg-[#141413] p-6 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978E]">
          <span className="font-mono-tabular font-semibold text-[#B07B4F]">HTTP 404</span>
          <span aria-hidden="true">·</span>
          <span>Route Not Found</span>
          {requestedPath && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-[#C8C0B6] break-all">
                {requestedPath}
              </span>
            </>
          )}
        </div>

        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-[#F2EDE6] sm:text-6xl [text-wrap:balance]">
          We Couldn&apos;t Find That Shoe or Page
        </h1>

        <p className="mt-3 max-w-2xl text-base text-[#C8C0B6] leading-relaxed">
          The URL you opened doesn&apos;t match any active brand hub, footwear category, or journal guide. Search our 10-brand catalog below or jump back into a verified section.
        </p>

        {/* Predictive Search Recovery */}
        <div className="mt-7 max-w-xl">
          <PredictiveSearchBar
            onSelectBrand={onSelectBrand}
            onSelectShoe={onInspectShoe}
            placeholder="Search Nike, Asics, Woodland, running, or a model..."
          />
        </div>

        {/* Primary Recovery Actions */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="flex min-h-12 items-center justify-between rounded-lg bg-[#B07B4F] px-4 py-3 text-left text-sm font-semibold text-[#0B0B0A] transition-colors hover:bg-[#C68E5E] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Home className="h-4 w-4 shrink-0" />
              <span>Discover Home</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'brands' })}
            className="flex min-h-12 items-center justify-between rounded-lg border border-[#2E2C29] bg-[#1A1918] px-4 py-3 text-left text-sm font-medium text-[#F2EDE6] transition-colors hover:border-[#B07B4F] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Compass className="h-4 w-4 shrink-0 text-[#B07B4F]" />
              <span>All 10 Brands</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9E978E]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'compare' })}
            className="flex min-h-12 items-center justify-between rounded-lg border border-[#2E2C29] bg-[#1A1918] px-4 py-3 text-left text-sm font-medium text-[#F2EDE6] transition-colors hover:border-[#B07B4F] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#B07B4F]" />
              <span>Compare Shoes</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9E978E]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'blog' })}
            className="flex min-h-12 items-center justify-between rounded-lg border border-[#2E2C29] bg-[#1A1918] px-4 py-3 text-left text-sm font-medium text-[#F2EDE6] transition-colors hover:border-[#B07B4F] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-4 w-4 shrink-0 text-[#B07B4F]" />
              <span>Read Blog Guides</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9E978E]" />
          </button>
        </div>

        {/* Quick 10-Brand Jump Links */}
        <div className="mt-8 border-t border-[#262422] pt-6">
          <div className="text-xs font-medium text-[#9E978E]">Jump Directly to a Brand Hub</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectBrand(brand.id)}
                className="min-h-10 rounded-md border border-[#2E2C29] bg-[#181715] px-3.5 py-2 text-xs font-medium text-[#D6D0C8] transition-colors hover:border-[#B07B4F] hover:text-[#F2EDE6] cursor-pointer"
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
