import React, { useState } from 'react';
import { Filter, ChevronDown, ChevronUp, Check, ShieldCheck, Cookie, X } from 'lucide-react';
import { JerseyBrand, JerseyGender } from '../types';

interface NikeCategorySidebarProps {
  totalCount: number;
  genderFilter: string;
  setGenderFilter: (g: string) => void;
  selectedBrand: string;
  setSelectedBrand: (b: string) => void;
  confederationFilter: string;
  setConfederationFilter: (c: string) => void;
  selectedSizeFilter: string;
  setSelectedSizeFilter: (s: string) => void;
  activeSubCategory: string;
  setActiveSubCategory: (sc: string) => void;
  onOpenCookieFilter: () => void;
}

export const NikeCategorySidebar: React.FC<NikeCategorySidebarProps> = ({
  totalCount,
  genderFilter,
  setGenderFilter,
  selectedBrand,
  setSelectedBrand,
  confederationFilter,
  setConfederationFilter,
  selectedSizeFilter,
  setSelectedSizeFilter,
  activeSubCategory,
  setActiveSubCategory,
  onOpenCookieFilter,
}) => {
  const [isBrandOpen, setIsBrandOpen] = useState(true);
  const [isGenderOpen, setIsGenderOpen] = useState(true);
  const [isSizeOpen, setIsSizeOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const subCategories = [
    { id: 'short-sleeve', label: 'Short Sleeve Shirts' },
    { id: 'long-sleeve', label: 'Long Sleeve Shirts' },
  ];

  // Count active filters to display as a badge on mobile
  let activeFilterCount = 0;
  if (genderFilter !== 'ALL') activeFilterCount++;
  if (selectedBrand !== 'ALL') activeFilterCount++;
  if (selectedSizeFilter !== 'ALL') activeFilterCount++;
  if (activeSubCategory !== 'ALL') activeFilterCount++;

  const handleResetFilters = () => {
    setGenderFilter('ALL');
    setSelectedBrand('ALL');
    setSelectedSizeFilter('ALL');
    setActiveSubCategory('ALL');
  };

  // Shared Filters JSX (so we can reuse them between Desktop sidebar and Mobile drawer)
  const renderFilterAccordions = () => (
    <div className="space-y-6">
      {/* Gender Filter Accordion */}
      <div className="border-b border-gray-200 pb-5">
        <button
          onClick={() => setIsGenderOpen(!isGenderOpen)}
          className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-black mb-3 cursor-pointer"
        >
          <span>Kategori Gender</span>
          {isGenderOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
        </button>

        {isGenderOpen && (
          <div className="space-y-2">
            {[
              { id: 'ALL', label: 'Semua Kategori' },
              { id: 'Dewasa', label: 'Dewasa (Adult)' },
              { id: 'Kids', label: 'Anak-Anak (Kids)' },
            ].map((g) => (
              <label
                key={g.id}
                onClick={() => setGenderFilter(g.id)}
                className="flex items-center gap-2.5 text-xs text-gray-700 hover:text-black cursor-pointer select-none py-1"
              >
                <input
                  type="radio"
                  name="genderFilter"
                  checked={genderFilter === g.id}
                  onChange={() => setGenderFilter(g.id)}
                  className="w-4 h-4 accent-black cursor-pointer"
                />
                <span className={genderFilter === g.id ? 'font-bold text-black' : ''}>{g.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter Accordion */}
      <div className="border-b border-gray-200 pb-5">
        <button
          onClick={() => setIsBrandOpen(!isBrandOpen)}
          className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#0f3e29] mb-3 cursor-pointer"
        >
          <span>Koleksi Desain Premium</span>
          {isBrandOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
        </button>

        {isBrandOpen && (
          <div className="space-y-2">
            {[
              { id: 'ALL', label: 'Semua Koleksi Desain' },
              { id: 'Nike', label: 'Swoosh Premium Series' },
              { id: 'Adidas', label: 'Three-Stripes Elite Series' },
              { id: 'Puma', label: 'UltraWeave Athletic Series' },
              { id: 'Jordan', label: 'Crossover Special Edition' },
            ].map((b) => (
              <label
                key={b.id}
                onClick={() => setSelectedBrand(b.id)}
                className="flex items-center gap-2.5 text-xs text-gray-700 hover:text-black cursor-pointer select-none py-1"
              >
                <input
                  type="radio"
                  name="brandFilter"
                  checked={selectedBrand === b.id}
                  onChange={() => setSelectedBrand(b.id)}
                  className="w-4 h-4 accent-[#0f3e29] cursor-pointer"
                />
                <span className={selectedBrand === b.id ? 'font-bold text-[#0f3e29]' : ''}>{b.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Size Filter Accordion */}
      <div className="border-b border-gray-200 pb-5">
        <button
          onClick={() => setIsSizeOpen(!isSizeOpen)}
          className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-black mb-3 cursor-pointer"
        >
          <span>Ukuran / Size</span>
          {isSizeOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
        </button>

        {isSizeOpen && (
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {['ALL', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'Kids XS', 'Kids S', 'Kids M', 'Kids L'].map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSizeFilter(sz)}
                className={`py-1.5 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                  selectedSizeFilter === sz
                    ? 'bg-black text-white border-black shadow'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                }`}
              >
                {sz === 'ALL' ? 'Semua' : sz}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick Cookie Preferences Trigger */}
      <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 text-xs space-y-2.5">
        <div className="flex items-center gap-2 text-amber-800 font-extrabold">
          <Cookie className="w-4 h-4 text-amber-600" />
          <span>Filter Cookie Aktif</span>
        </div>
        <p className="text-[11px] text-amber-900/80 leading-relaxed">
          Pengaturan cookie menyimpan preferensi ukuran & filter jersey Anda secara otomatis demi kemudahan akses berikutnya.
        </p>
        <button
          onClick={() => {
            onOpenCookieFilter();
            setIsMobileDrawerOpen(false);
          }}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded-xl text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Atur Filter Privasi
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. DESKTOP SIDEBAR VIEW (Visible on lg and larger screens) */}
      <aside className="hidden lg:block w-64 shrink-0 pr-6 space-y-8 text-black bg-white">
        {/* Category Header Title */}
        <div>
          <h2 className="text-xl font-extrabold text-black tracking-tight leading-tight uppercase">
            {genderFilter === 'Dewasa' ? "Koleksi Dewasa" : genderFilter === 'Kids' ? "Koleksi Anak" : "Jersey Antar Negara"}{' '}
            <span className="text-gray-400 font-normal">({totalCount})</span>
          </h2>
        </div>

        {/* Vertical Subcategory Links */}
        <div className="space-y-1 text-sm font-semibold border-b border-gray-200 pb-6 max-h-48 overflow-y-auto nike-scrollbar pr-1.5">
          {subCategories.map((sc) => {
            const isActive = activeSubCategory === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => setActiveSubCategory(isActive ? 'ALL' : sc.id)}
                className={`w-full text-left py-1 px-1.5 rounded-lg transition-colors flex items-center justify-between text-[13px] cursor-pointer ${
                  isActive
                    ? 'text-black font-black underline underline-offset-4 decoration-black bg-gray-100'
                    : 'text-gray-600 hover:text-black hover:bg-gray-50'
                }`}
              >
                <span>{sc.label}</span>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Render Accordion Filters */}
        {renderFilterAccordions()}
      </aside>

      {/* 2. COMPACT MOBILE TOOLBAR VIEW (Visible below lg) */}
      <div className="lg:hidden w-full space-y-3 bg-white pb-3 border-b border-gray-100 mb-2">
        {/* Row 1: Title and Filter Toggle Trigger Button */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-black uppercase tracking-tight">
              {genderFilter === 'Dewasa' ? "Koleksi Dewasa" : genderFilter === 'Kids' ? "Koleksi Anak" : "Jersey Antar Negara"}
              <span className="text-gray-400 font-normal text-xs ml-1.5">({totalCount})</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {activeFilterCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-black text-gray-500 hover:text-black uppercase tracking-wider px-2 py-1 rounded-md bg-gray-100"
              >
                Reset ({activeFilterCount})
              </button>
            )}
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-xs font-black text-black hover:bg-gray-50 shadow-xs cursor-pointer"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="bg-black text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: Sleek, Swipeable/Scrollable Horizontal Pills for Subcategories */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 nike-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6">
          <button
            onClick={() => setActiveSubCategory('ALL')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
              activeSubCategory === 'ALL'
                ? 'bg-black text-white border-black shadow-xs'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
            }`}
          >
            Semua Jersey
          </button>
          {subCategories.map((sc) => {
            const isActive = activeSubCategory === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => setActiveSubCategory(isActive ? 'ALL' : sc.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-black text-white border-black shadow-xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. MOBILE FILTER BOTTOM-SHEET / DRAWER OVERLAY */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fadeIn">
          {/* Backdrop Click Dismiss */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsMobileDrawerOpen(false)} />
          
          {/* Bottom Sheet Drawer content panel */}
          <div className="relative w-full max-w-lg bg-white rounded-t-3xl border-t border-gray-100 flex flex-col z-50 max-h-[85vh] animate-slideUp">
            
            {/* Header bar */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-black" />
                <h3 className="text-sm font-black text-black uppercase tracking-wider">Filter & Saring</h3>
              </div>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Filters Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 nike-scrollbar">
              {/* Category Options specifically inside Mobile Filter as well */}
              <div className="border-b border-gray-200 pb-5">
                <span className="text-xs font-black uppercase tracking-wider text-black mb-3 block">Sub-Kategori Jersey</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveSubCategory('ALL')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      activeSubCategory === 'ALL'
                        ? 'bg-black text-white border-black shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200'
                    }`}
                  >
                    Semua Jersey
                  </button>
                  {subCategories.map((sc) => {
                    const isActive = activeSubCategory === sc.id;
                    return (
                      <button
                        key={sc.id}
                        onClick={() => setActiveSubCategory(isActive ? 'ALL' : sc.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-black text-white border-black shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {renderFilterAccordions()}
            </div>

            {/* Footer buttons bar */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3 shrink-0 rounded-b-none">
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex-1 py-3 rounded-full text-xs font-black uppercase tracking-widest border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer transition-all"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(false)}
                className="flex-1 py-3 rounded-full text-xs font-black uppercase tracking-widest bg-black text-white hover:bg-neutral-800 cursor-pointer transition-all"
              >
                Terapkan
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
