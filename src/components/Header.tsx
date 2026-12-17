import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../types/footwear';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  compareCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  compareCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: AppView; activePages: string[] }[] = [
    { label: 'Discover', view: { page: 'home' }, activePages: ['home'] },
    { label: 'Brands', view: { page: 'brands' }, activePages: ['brands', 'brand'] },
    { label: 'Categories', view: { page: 'categories' }, activePages: ['categories'] },
    { label: 'Blog', view: { page: 'blog' }, activePages: ['blog'] },
    { label: 'Compare', view: { page: 'compare' }, activePages: ['compare'] },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E2C29] bg-[#0B0B0A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          className="font-display text-2xl font-bold tracking-tight text-[#F2EDE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B07B4F] cursor-pointer"
        >
          SOLEINDEX
        </button>

        {/* Zone 2: 4 Single-line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = item.activePages.includes(currentView.page);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B07B4F] ${
                  isActive
                    ? 'text-[#F2EDE6]'
                    : 'text-[#9E978E] hover:text-[#F2EDE6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#B07B4F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ page: 'compare' })}
            className="min-h-11 sm:min-h-10 rounded-md bg-[#B07B4F] px-3.5 sm:px-4 py-2 text-xs font-semibold text-[#0B0B0A] transition-colors duration-150 hover:bg-[#C68E5E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EDE6] tabular-nums"
          >
            {compareCount > 0 ? `Compare (${compareCount}/3)` : 'Compare Shoes'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-[#2E2C29] text-[#F2EDE6] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#2E2C29] bg-[#121211] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = item.activePages.includes(currentView.page);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`flex min-h-11 items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#232220] text-[#F2EDE6]'
                      : 'text-[#9E978E] hover:bg-[#1A1918] hover:text-[#F2EDE6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.label === 'Compare' && compareCount > 0 && (
                    <span className="font-mono-tabular text-xs text-[#B07B4F]">
                      {compareCount}/3
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
