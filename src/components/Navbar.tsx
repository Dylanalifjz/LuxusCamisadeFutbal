import React from 'react';
import { ShoppingBag, Search, ReceiptText, Sparkles, Cookie, MapPin, HelpCircle, User, Globe } from 'lucide-react';
import { LuxusBrandCrown, LuxusCrestLogo } from './BrandLogosHeader';
import { translations } from '../utils/translations';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  activeTab: 'home' | 'catalog' | 'orders' | 'bulk';
  setActiveTab: (tab: 'home' | 'catalog' | 'orders' | 'bulk') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  pendingOrdersCount: number;
  genderFilter: string;
  setGenderFilter: (gender: string) => void;
  selectedBrand: string;
  setSelectedBrand: (brand: string) => void;
  onOpenCookieFilter: () => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  onScrollToBranches: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  onOpenCart,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  pendingOrdersCount,
  genderFilter,
  setGenderFilter,
  selectedBrand,
  setSelectedBrand,
  onOpenCookieFilter,
  language,
  setLanguage,
  onScrollToBranches,
}) => {
  const t = (key: keyof typeof translations['id']) => {
    return translations[language][key] || translations['id'][key];
  };

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-colors">
      
      {/* Top Utility Bar */}
      <div className="bg-[#fcfbf9] border-b border-gray-100 text-gray-700 text-[11px] py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LuxusBrandCrown className="w-5 h-4 text-[#c5a880]" />
            <span className="hidden sm:inline border-l border-gray-200 pl-3 text-gray-500 font-extrabold tracking-wider font-serif">
              LUXUS CAMISA DE FÚTBOL - PREMIUM JERSEY STORE
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-semibold">
            {/* Find store branch link */}
            <button 
              onClick={onScrollToBranches}
              className="hover:text-black cursor-pointer flex items-center gap-1 font-bold bg-transparent border-none text-gray-700 shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0f3e29]" /> 
              <span className="hidden sm:inline">{t('findStore')}</span>
            </button>
            
            <span className="text-gray-300">|</span>

            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="hover:text-[#0f3e29] cursor-pointer flex items-center gap-1 font-black text-black bg-emerald-50/70 border border-emerald-200 px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] shrink-0"
              title="Ganti Bahasa / Switch Language"
            >
              <Globe className="w-3 h-3 text-[#0f3e29]" />
              <span>{language === 'id' ? 'EN 🇬🇧' : 'ID 🇮🇩'}</span>
            </button>

            <span className="hidden md:inline text-gray-300">|</span>

            <button onClick={onOpenCookieFilter} className="hidden md:flex hover:text-amber-600 cursor-pointer items-center gap-1 font-bold text-amber-700 bg-transparent border-none shrink-0">
              <Cookie className="w-3.5 h-3.5 text-amber-600 animate-pulse" /> 
              <span>Filter Cookies</span>
            </button>

            <span className="hidden lg:inline text-gray-300">|</span>
            <span className="hidden lg:inline hover:text-black cursor-pointer flex items-center gap-1 shrink-0">
              <HelpCircle className="w-3.5 h-3.5 text-gray-500" /> {t('help')}
            </span>
            <span className="text-gray-300">|</span>
            <span className="hover:text-[#0f3e29] cursor-pointer flex items-center gap-1 font-bold text-black shrink-0">
              <User className="w-3.5 h-3.5 text-[#0f3e29]" /> 
              <span className="hidden sm:inline">{t('login')}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-4 shrink-0">
            <div 
              onClick={() => {
                setActiveTab('home');
                setGenderFilter('ALL');
                setSelectedBrand('ALL');
              }} 
              className="flex items-center gap-2 cursor-pointer group"
            >
              <LuxusCrestLogo className="w-14 h-10 text-[#0f3e29] group-hover:text-gray-700 transition-colors" />
              <div className="border-l border-gray-200 pl-3">
                <span className="text-sm font-black tracking-[0.2em] text-[#0f3e29] uppercase font-serif group-hover:text-gray-800 transition-colors block">
                  LUXUS CAMISA
                </span>
                <span className="text-[10px] font-bold tracking-[0.15em] text-[#8c7450] uppercase block">
                  DE FÚTBOL
                </span>
              </div>
            </div>
          </div>

          {/* Center Tabs */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            
            {/* Shop All Tab */}
            <button
              onClick={() => {
                setActiveTab('catalog');
                setGenderFilter('ALL');
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'catalog' && genderFilter === 'ALL'
                  ? 'bg-black text-white shadow'
                  : 'text-gray-700 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t('shopAll')}
            </button>

            {/* Dewasa and Kids Quick Filters */}
            {['Dewasa', 'Kids'].map((g) => (
              <button
                key={g}
                onClick={() => {
                  setActiveTab('catalog');
                  setGenderFilter(g);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'catalog' && genderFilter === g
                    ? 'bg-black text-white shadow'
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                {g === 'Dewasa' ? (language === 'id' ? 'Dewasa' : 'Adult') : 
                 (language === 'id' ? 'Anak' : 'Kids')}
              </button>
            ))}

          </nav>

          {/* Right Controls & Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Search Input Bar */}
            {activeTab === 'catalog' && (
              <div className="hidden lg:flex relative max-w-[120px] xl:max-w-[200px]">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'id' ? 'Cari...' : 'Search...'}
                  className="w-full bg-gray-100 text-[11px] text-black placeholder-gray-400 pl-7 pr-2 py-1.5 rounded-full border border-transparent focus:outline-none focus:bg-gray-200 focus:border-gray-300 transition-all"
                />
              </div>
            )}

            {/* Bulk Orders */}
            <button
              onClick={() => setActiveTab('bulk')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-extrabold transition-all border cursor-pointer ${
                activeTab === 'bulk'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
              title="Pembelian Grosir / Borongan"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="hidden xl:inline">{language === 'id' ? 'Grosir' : 'Bulk'}</span>
            </button>

            {/* Orders Tab */}
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-extrabold transition-all border cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                  : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <ReceiptText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span className="hidden xl:inline">{language === 'id' ? 'Pesanan' : 'Orders'}</span>
              {pendingOrdersCount > 0 && (
                <span className="bg-amber-400 text-black text-[10px] px-1.5 py-0.2 rounded-full font-black">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 bg-gray-100 hover:bg-gray-200 text-black rounded-full border border-gray-200 transition-all flex items-center justify-center h-8.5 w-8.5 cursor-pointer"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-4 h-4 text-black" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </button>

          </div>

        </div>

        {/* Mobile Submenu Row */}
        <div className="flex md:hidden items-center justify-start py-2 border-t border-gray-100 overflow-x-auto gap-1 text-xs">
          <button
            onClick={() => {
              setActiveTab('catalog');
              setGenderFilter('ALL');
            }}
            className={`px-3 py-1 rounded-full whitespace-nowrap text-[11px] font-bold cursor-pointer ${
              activeTab === 'catalog' && genderFilter === 'ALL' ? 'bg-black text-white' : 'text-gray-600 bg-gray-100'
            }`}
          >
            {t('shopAll')}
          </button>
          {[
            { id: 'Dewasa', label: language === 'id' ? 'Dewasa (Adult)' : 'Adult' },
            { id: 'Kids', label: language === 'id' ? 'Anak (Kids)' : 'Kids' },
          ].map((g) => (
            <button
              key={g.id}
              onClick={() => {
                setActiveTab('catalog');
                setGenderFilter(g.id);
              }}
              className={`px-3 py-1 rounded-full whitespace-nowrap text-[11px] font-bold cursor-pointer ${
                activeTab === 'catalog' && genderFilter === g.id ? 'bg-black text-white' : 'text-gray-600 bg-gray-100'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
