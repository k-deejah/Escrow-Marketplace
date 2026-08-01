import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List, X, Search, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Badge } from '../components/ui/Badge';
import { mockProducts, mockCategories } from '../data/mockData';
import { cn } from '../utils/cn';
import type { FilterOptions } from '../types';

const CONDITIONS = ['new', 'like-new', 'good', 'fair', 'poor'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>({
    category: searchParams.get('category') ?? '',
    minPrice: undefined,
    maxPrice: undefined,
    condition: '',
    sortBy: 'newest',
  });
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [localSearch, setLocalSearch] = useState(searchParams.get('q') ?? '');

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, [filters, searchQuery]);

  // Sync search param
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) { setSearchQuery(q); setLocalSearch(q); }
    const cat = searchParams.get('category');
    if (cat) setFilters(f => ({ ...f, category: cat }));
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...mockProducts];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filters.category) {
      list = list.filter(p => p.category.slug === filters.category);
    }
    if (filters.condition) {
      list = list.filter(p => p.condition === filters.condition);
    }
    if (filters.minPrice !== undefined) {
      list = list.filter(p => p.price >= (filters.minPrice ?? 0));
    }
    if (filters.maxPrice !== undefined) {
      list = list.filter(p => p.price <= (filters.maxPrice ?? Infinity));
    }

    switch (filters.sortBy) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'popular': list.sort((a, b) => b.views - a.views); break;
      default: list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return list;
  }, [searchQuery, filters]);

  const activeFilterCount = [
    filters.category, filters.condition,
    filters.minPrice !== undefined, filters.maxPrice !== undefined,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setFilters({ sortBy: 'newest' });
    setSearchQuery('');
    setLocalSearch('');
    setSearchParams({});
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-gray-900">Marketplace</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                {loading ? 'Loading…' : `${filtered.length} listings found`}
                {searchQuery && <span> for "<strong>{searchQuery}</strong>"</span>}
              </p>
            </div>
            <form onSubmit={handleSearch} className="relative max-w-sm w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
                placeholder="Search listings…"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </form>
          </div>

          {/* Category chips */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setFilters(f => ({ ...f, category: '' }))}
              className={cn(
                'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                !filters.category ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              All
            </button>
            {mockCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilters(f => ({ ...f, category: cat.slug }))}
                className={cn(
                  'flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                  filters.category === cat.slug
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                )}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters (desktop) */}
          <aside className={cn(
            'hidden lg:block w-60 flex-shrink-0 space-y-5',
          )}>
            <FilterPanel filters={filters} setFilters={setFilters} />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<SlidersHorizontal size={14} />}
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden"
                >
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge variant="hot" size="sm" className="ml-1">{activeFilterCount}</Badge>
                  )}
                </Button>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
                  >
                    <X size={12} /> Clear filters
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <div className="hidden sm:block w-44">
                  <Select
                    options={SORT_OPTIONS}
                    value={filters.sortBy}
                    onChange={e => setFilters(f => ({ ...f, sortBy: e.target.value as FilterOptions['sortBy'] }))}
                  />
                </div>
                <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setView('grid')}
                    className={cn('p-2 transition-colors', view === 'grid' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600')}
                    aria-label="Grid view"
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={cn('p-2 transition-colors', view === 'list' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600')}
                    aria-label="List view"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            {loading ? (
              <div className={cn(
                'grid gap-5',
                view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
              )}>
                {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState onClear={clearFilters} />
            ) : (
              <div className={cn(
                'grid gap-5',
                view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
              )}>
                {filtered.map(p => <ProductCard key={p.id} product={p} view={view} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900">Filters</h3>
              <button onClick={() => setFiltersOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <FilterPanel filters={filters} setFilters={setFilters} />
            <Button fullWidth className="mt-5" onClick={() => setFiltersOpen(false)}>
              Show {filtered.length} Results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Filter Panel ──────────────────────────────────── */
function FilterPanel({
  filters,
  setFilters,
}: {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
}) {
  const [priceMin, setPriceMin] = useState(filters.minPrice?.toString() ?? '');
  const [priceMax, setPriceMax] = useState(filters.maxPrice?.toString() ?? '');

  const applyPrice = () => {
    setFilters(f => ({
      ...f,
      minPrice: priceMin ? Number(priceMin) : undefined,
      maxPrice: priceMax ? Number(priceMax) : undefined,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Price */}
      <div>
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Price Range</h4>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={e => setPriceMin(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
          <span className="text-gray-400 text-xs">–</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={e => setPriceMax(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
        <button onClick={applyPrice} className="mt-2 text-xs text-primary font-semibold hover:underline">
          Apply
        </button>
      </div>

      {/* Condition */}
      <div>
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Condition</h4>
        <div className="flex flex-col gap-2">
          {['', ...CONDITIONS].map(cond => (
            <label key={cond} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="condition"
                checked={filters.condition === cond}
                onChange={() => setFilters(f => ({ ...f, condition: cond }))}
                className="accent-primary"
              />
              <span className="text-sm text-gray-700 capitalize">{cond || 'All Conditions'}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Escrow only */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="accent-primary w-4 h-4 rounded" />
          <span className="text-sm text-gray-700">Escrow Protected Only</span>
        </label>
      </div>
    </div>
  );
}

/* ─── Empty State ───────────────────────────────────── */
function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="text-center py-20">
      <div className="text-5xl mb-4">🔍</div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">No listings found</h3>
      <p className="text-gray-500 text-sm mb-5">Try adjusting your search or filters.</p>
      <Button variant="outline" onClick={onClear}>Clear All Filters</Button>
    </div>
  );
}
