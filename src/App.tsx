import { useCallback, useEffect, useState } from 'react';
import { BlogPage } from './components/BlogSection';
import { BrandLandingPage } from './components/BrandLandingPage';
import { BrandsDirectoryPage } from './components/BrandsDirectoryPage';
import { CategoriesView } from './components/CategoriesView';
import { ComparisonTool } from './components/ComparisonTool';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { NotFoundPage } from './components/NotFoundPage';
import { ShoeDetailModal } from './components/ShoeDetailModal';
import { SHOE_MAP } from './data/shoes';
import { AppView, BrandId, QuickFilterEntry, ShoeCategory, ShoeSKU } from './types/footwear';
import { parsePathToView, resolveRedirect, viewToPath } from './utils/routing';

const STORAGE_KEY = 'soleindex_compare_ids_v1';
const DEFAULT_COMPARE_IDS = ['nike-pegasus-41', 'asics-gel-kayano-31', 'campus-nitrofly'];

function resolveInitialView(): AppView {
  if (typeof window === 'undefined') {
    return { page: 'home' };
  }

  const rawPath = window.location.pathname;
  const rawSearch = window.location.search;
  const redirect = resolveRedirect(rawPath, rawSearch);

  if (redirect && !redirect.target.startsWith('http')) {
    window.history.replaceState(null, '', redirect.target);
    const [targetPath, targetQuery] = redirect.target.split('?');
    return parsePathToView(targetPath, targetQuery ? `?${targetQuery}` : '');
  }

  return parsePathToView(rawPath, rawSearch);
}

export default function App() {
  const [view, setView] = useState<AppView>(() => resolveInitialView());
  const [inspectedShoe, setInspectedShoe] = useState<ShoeSKU | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id) => typeof id === 'string' && Boolean(SHOE_MAP[id]));
          if (valid.length > 0) return valid.slice(0, 3);
        }
      }
    } catch {
      // Ignore storage read error
    }
    return DEFAULT_COMPARE_IDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage write error
    }
  }, [compareIds]);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveInitialView();
      setView(next);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToView = useCallback((nextView: AppView, replace = false) => {
    const targetPath = viewToPath(nextView);
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (targetPath !== currentFull) {
      if (replace) {
        window.history.replaceState(null, '', targetPath);
      } else {
        window.history.pushState(null, '', targetPath);
      }
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBrand = useCallback(
    (brandId: BrandId) => {
      navigateToView({ page: 'brand', brandId });
    },
    [navigateToView]
  );

  const handleNavigateCategories = useCallback(
    (initialCategory?: ShoeCategory, initialQuickFilter?: QuickFilterEntry) => {
      navigateToView({ page: 'categories', initialCategory, initialQuickFilter });
    },
    [navigateToView]
  );

  const handleOpenBlog = useCallback(
    (articleId?: string) => {
      navigateToView({ page: 'blog', articleId });
    },
    [navigateToView]
  );

  const handleToggleCompare = (shoeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(shoeId)) {
        return prev.filter((id) => id !== shoeId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, shoeId];
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0A] text-[#F2EDE6]">
      <Header
        currentView={view}
        onNavigate={navigateToView}
        compareCount={compareIds.length}
      />

      <div className="flex-1">
        {view.page === 'home' && (
          <HomePage
            onSelectBrand={handleSelectBrand}
            onNavigateBrands={() => navigateToView({ page: 'brands' })}
            onNavigateCategories={handleNavigateCategories}
            onNavigateCompare={() => navigateToView({ page: 'compare' })}
            onOpenBlog={handleOpenBlog}
            onInspectShoe={setInspectedShoe}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {view.page === 'brands' && (
          <BrandsDirectoryPage
            onSelectBrand={handleSelectBrand}
            onNavigateCompare={() => navigateToView({ page: 'compare' })}
          />
        )}

        {view.page === 'brand' && (
          <BrandLandingPage
            brandId={view.brandId}
            onSelectBrand={handleSelectBrand}
            onInspectShoe={setInspectedShoe}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onNavigateCompare={() => navigateToView({ page: 'compare' })}
          />
        )}

        {view.page === 'categories' && (
          <CategoriesView
            key={`${view.initialCategory ?? 'all'}-${view.initialQuickFilter ?? 'none'}`}
            initialCategory={view.initialCategory}
            initialQuickFilter={view.initialQuickFilter}
            onSelectBrand={handleSelectBrand}
            onInspectShoe={setInspectedShoe}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {view.page === 'blog' && (
          <BlogPage
            selectedArticleId={view.articleId}
            onSelectArticle={handleOpenBlog}
            onSelectBrand={handleSelectBrand}
            onInspectShoe={setInspectedShoe}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {view.page === 'compare' && (
          <ComparisonTool
            compareShoeIds={compareIds}
            onSetCompareIds={setCompareIds}
            onSelectBrand={handleSelectBrand}
            onInspectShoe={setInspectedShoe}
          />
        )}

        {view.page === 'not-found' && (
          <NotFoundPage
            requestedPath={view.requestedPath}
            onNavigate={navigateToView}
            onSelectBrand={handleSelectBrand}
            onInspectShoe={setInspectedShoe}
          />
        )}
      </div>

      <Footer
        onNavigate={navigateToView}
        onSelectBrand={handleSelectBrand}
        onSelectCategory={(cat) => handleNavigateCategories(cat)}
      />

      <ShoeDetailModal
        shoe={inspectedShoe}
        onClose={() => setInspectedShoe(null)}
        isCompared={inspectedShoe ? compareIds.includes(inspectedShoe.id) : false}
        canAddMore={compareIds.length < 3}
        onToggleCompare={handleToggleCompare}
        onNavigateBrand={handleSelectBrand}
      />
    </div>
  );
}
