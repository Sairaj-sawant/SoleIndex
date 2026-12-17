import type { AppView, BrandId, QuickFilterEntry, ShoeCategory } from '../types/footwear.ts';

export const VALID_BRAND_IDS: BrandId[] = [
  'nike',
  'adidas',
  'puma',
  'reebok',
  'skechers',
  'asics',
  'campus',
  'red-tape',
  'sparx',
  'woodland',
];

export const VALID_CATEGORIES: Record<string, ShoeCategory> = {
  running: 'Running',
  training: 'Training',
  casual: 'Casual',
  outdoor: 'Outdoor',
  comfort: 'Comfort',
};

export const VALID_ARTICLE_IDS = [
  'budget-eva-vs-super-foams-india',
  'indian-gym-lifting-footwear-guide',
  'comfort-casual-outdoor-india-guide',
] as const;

export const OFFICIAL_STORE_URLS: Record<BrandId, string> = {
  nike: 'https://www.nike.com/in/w/shoes-y7ok',
  adidas: 'https://www.adidas.co.in/shoes',
  puma: 'https://in.puma.com/in/en/mens/shoes',
  reebok: 'https://reebok.abfrl.in/',
  skechers: 'https://www.skechers.in/',
  asics: 'https://www.asics.co.in/',
  campus: 'https://www.campusshoes.com/',
  'red-tape': 'https://redtape.com/',
  sparx: 'https://www.relaxofootwear.com/collection/sparx',
  woodland: 'https://www.woodlandworldwide.com/',
};

const PERMANENT_301_EXACT: Record<string, string> = {
  '/home': '/',
  '/discover': '/',
  '/index': '/',
  '/index.html': '/',
  '/brand': '/brands',
  '/all-brands': '/brands',
  '/shoes': '/categories',
  '/catalog': '/categories',
  '/category': '/categories',
  '/journal': '/blog',
  '/articles': '/blog',
  '/guides': '/blog',
  '/comparison': '/compare',
  '/vs': '/compare',
  '/redtape': '/brands/red-tape',
  '/brands/redtape': '/brands/red-tape',
  '/brands/red_tape': '/brands/red-tape',
};

const TEMPORARY_302_EXACT: Record<string, string> = {
  '/spotlight': '/brands/nike',
  '/trending': '/categories',
  '/deals': '/categories?quick=By+Budget',
  '/budget': '/categories?quick=By+Budget',
  '/sale': '/categories?quick=By+Budget',
  '/comfort-picks': '/categories?quick=By+Comfort',
  '/style-picks': '/categories?quick=By+Style',
  '/sport-picks': '/categories?quick=By+Sport',
  '/monsoon-guide': '/blog/comfort-casual-outdoor-india-guide',
  '/marathon-guide': '/blog/budget-eva-vs-super-foams-india',
  '/gym-guide': '/blog/indian-gym-lifting-footwear-guide',
};

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export interface RedirectRule {
  status: 301 | 302;
  target: string;
}

export function resolveRedirect(rawPath: string, search = ''): RedirectRule | null {
  const pathOnly = rawPath.split('?')[0].split('#')[0] || '/';
  const lower = pathOnly.toLowerCase();

  // 301: Remove trailing slash on non-root URLs or normalize uppercase paths
  if ((pathOnly.length > 1 && pathOnly.endsWith('/')) || pathOnly !== lower) {
    const normalized = normalizePath(lower);
    // Check if the normalized path itself chains to another 301
    const chained = resolveRedirect(normalized, search);
    if (chained) return chained;
    return { status: 301, target: `${normalized}${search}` };
  }

  // 301: Exact legacy paths
  if (PERMANENT_301_EXACT[lower]) {
    return { status: 301, target: `${PERMANENT_301_EXACT[lower]}${search}` };
  }

  // 301: Direct brand shortcut (/nike -> /brands/nike)
  const trimmed = lower.slice(1);
  if (VALID_BRAND_IDS.includes(trimmed as BrandId)) {
    return { status: 301, target: `/brands/${trimmed}${search}` };
  }

  // 301: Singular /brand/:id -> /brands/:id
  if (lower.startsWith('/brand/')) {
    const candidate = lower.slice('/brand/'.length);
    const fixed = candidate === 'redtape' ? 'red-tape' : candidate;
    if (VALID_BRAND_IDS.includes(fixed as BrandId)) {
      return { status: 301, target: `/brands/${fixed}${search}` };
    }
  }

  // 301: Category shortcuts (/running -> /categories/running, /category/:cat -> /categories/:cat)
  if (VALID_CATEGORIES[trimmed]) {
    return { status: 301, target: `/categories/${trimmed}${search}` };
  }
  if (lower.startsWith('/category/')) {
    const catSlug = lower.slice('/category/'.length);
    if (VALID_CATEGORIES[catSlug]) {
      return { status: 301, target: `/categories/${catSlug}${search}` };
    }
  }

  // 301: /journal/:id or /articles/:id -> /blog/:id
  if (lower.startsWith('/journal/') || lower.startsWith('/articles/')) {
    const id = lower.split('/')[2];
    if (id && (VALID_ARTICLE_IDS as readonly string[]).includes(id)) {
      return { status: 301, target: `/blog/${id}${search}` };
    }
  }

  // 302: Temporary seasonal / quick-entry / outbound affiliate redirects
  if (TEMPORARY_302_EXACT[lower]) {
    return { status: 302, target: TEMPORARY_302_EXACT[lower] };
  }

  if (lower.startsWith('/go/')) {
    const brandSlug = lower.slice('/go/'.length);
    const fixed = brandSlug === 'redtape' ? 'red-tape' : brandSlug;
    if (VALID_BRAND_IDS.includes(fixed as BrandId)) {
      return { status: 302, target: OFFICIAL_STORE_URLS[fixed as BrandId] };
    }
  }

  return null;
}

export function parsePathToView(rawPath: string, search = ''): AppView {
  const path = normalizePath(rawPath.toLowerCase());
  const params = new URLSearchParams(search);

  if (path === '/') {
    return { page: 'home' };
  }
  if (path === '/brands') {
    return { page: 'brands' };
  }
  if (path.startsWith('/brands/')) {
    const brandId = path.slice('/brands/'.length);
    if (VALID_BRAND_IDS.includes(brandId as BrandId)) {
      return { page: 'brand', brandId: brandId as BrandId };
    }
    return { page: 'not-found', requestedPath: rawPath };
  }
  if (path === '/categories') {
    const quick = params.get('quick');
    const validQuick: QuickFilterEntry | undefined =
      quick === 'By Sport' ||
      quick === 'By Budget' ||
      quick === 'By Comfort' ||
      quick === 'By Style'
        ? quick
        : undefined;
    return { page: 'categories', initialQuickFilter: validQuick };
  }
  if (path.startsWith('/categories/')) {
    const catSlug = path.slice('/categories/'.length);
    const category = VALID_CATEGORIES[catSlug];
    if (category) {
      return { page: 'categories', initialCategory: category };
    }
    return { page: 'not-found', requestedPath: rawPath };
  }
  if (path === '/blog') {
    return { page: 'blog' };
  }
  if (path.startsWith('/blog/')) {
    const articleId = path.slice('/blog/'.length);
    if ((VALID_ARTICLE_IDS as readonly string[]).includes(articleId)) {
      return { page: 'blog', articleId };
    }
    return { page: 'not-found', requestedPath: rawPath };
  }
  if (path === '/compare') {
    return { page: 'compare' };
  }

  return { page: 'not-found', requestedPath: rawPath };
}

export function viewToPath(view: AppView): string {
  switch (view.page) {
    case 'home':
      return '/';
    case 'brands':
      return '/brands';
    case 'brand':
      return `/brands/${view.brandId}`;
    case 'categories': {
      if (view.initialCategory) {
        return `/categories/${view.initialCategory.toLowerCase()}`;
      }
      if (view.initialQuickFilter) {
        return `/categories?quick=${encodeURIComponent(view.initialQuickFilter)}`;
      }
      return '/categories';
    }
    case 'blog':
      return view.articleId ? `/blog/${view.articleId}` : '/blog';
    case 'compare':
      return '/compare';
    case 'not-found':
      return view.requestedPath || '/404';
  }
}
