import React, { useState } from 'react';
import { Jersey, JerseySize, CustomizationOption } from '../types';
import { formatRupiah } from '../utils/formatters';
import { translations } from '../utils/translations';
import { X, Check, ShoppingBag, Sparkles, Shirt, Plus, Minus, Info, Ruler, Eye } from 'lucide-react';

interface JerseyDetailModalProps {
  jersey: Jersey | null;
  onClose: () => void;
  language: 'id' | 'en';
  onAddToCart: (
    jersey: Jersey,
    size: JerseySize,
    unitPrice: number,
    quantity: number,
    customization?: CustomizationOption
  ) => void;
  onBuyNow: (
    jersey: Jersey,
    size: JerseySize,
    unitPrice: number,
    quantity: number,
    customization?: CustomizationOption
  ) => void;
}

// Deterministic stock levels for sizes
const getStockForSize = (jerseyId: string, isKids: boolean, size: string): number => {
  const nameSum = jerseyId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const sizeVal = size.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const hash = (nameSum + sizeVal + (isKids ? 11 : 5)) % 6;
  if (hash === 0) return 0; // Out of stock!
  return (nameSum % 8) + 2; // In stock (2 to 9)
};

export const JerseyDetailModal: React.FC<JerseyDetailModalProps> = ({
  jersey,
  onClose,
  language,
  onAddToCart,
  onBuyNow,
}) => {
  if (!jersey) return null;

  const t = (key: keyof typeof translations['id']) => {
    return translations[language][key] || translations['id'][key];
  };

  // Determine size category (Dewasa vs Anak)
  const [categoryMode, setCategoryMode] = useState<'dewasa' | 'anak'>(
    jersey.gender === 'Kids' ? 'anak' : 'dewasa'
  );

  // Available Sizes & Specific Prices mapping
  const adultSizes: { size: JerseySize; label: string; price: number }[] = [
    { size: 'XS', label: 'Chest 86cm', price: jersey.sizePrices['XS'] ?? 800000 },
    { size: 'S', label: 'Chest 92cm', price: jersey.sizePrices['S'] ?? 800000 },
    { size: 'M', label: 'Chest 98cm', price: jersey.sizePrices['M'] ?? 1000000 },
    { size: 'L', label: 'Chest 104cm', price: jersey.sizePrices['L'] ?? 1200000 },
    { size: 'XL', label: 'Chest 110cm', price: jersey.sizePrices['XL'] ?? 1300000 },
    { size: 'XXL', label: 'Chest 116cm', price: jersey.sizePrices['XXL'] ?? 1500000 },
  ];

  const kidsSizes: { size: JerseySize; label: string; price: number }[] = [
    { size: 'Kids XS', label: 'Usia 4-5 Thn (86-96cm)', price: jersey.sizePrices['Kids XS'] ?? 600000 },
    { size: 'Kids S', label: 'Usia 6-8 Thn (96-104cm)', price: jersey.sizePrices['Kids S'] ?? 700000 },
    { size: 'Kids M', label: 'Usia 9-11 Thn (104-112cm)', price: jersey.sizePrices['Kids M'] ?? 800000 },
    { size: 'Kids L', label: 'Usia 12-14 Thn - Unavailable', price: 0 }, // Out of stock / unavailable
  ];

  const currentSizes = categoryMode === 'dewasa' ? adultSizes : kidsSizes;

  // Selected size state
  const [selectedSize, setSelectedSize] = useState<JerseySize>(
    categoryMode === 'dewasa' ? 'M' : 'Kids S'
  );

  const [quantity, setQuantity] = useState<number>(1);
  const [enableCustomName, setEnableCustomName] = useState<boolean>(false);
  const [playerName, setPlayerName] = useState<string>('');
  const [playerNumber, setPlayerNumber] = useState<string>('');
  const [sleevePatch, setSleevePatch] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);

  // Dynamic Thumbnail Switcher
  const [activeThumbId, setActiveThumbId] = useState<string>('front');

  // Thumbnail configurations
  const thumbnails = [
    { id: 'front', label: 'Front View', url: jersey.imageUrl },
    { id: 'closeup', label: 'Detail Logo', url: jersey.imageUrl },
    { id: 'back', label: 'Back View', url: 'custom-back' },
    { id: 'fabric', label: 'Fabric Quality', url: 'https://images.unsplash.com/photo-1541032580310-58782fe49039?auto=format&fit=crop&q=80&w=400' },
    { id: 'on-pitch', label: 'Action Pitch', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400' },
  ];

  // Find price for selected size
  const sizeObj = currentSizes.find((s) => s.size === selectedSize) || currentSizes[0];
  const unitPriceForSize = sizeObj ? sizeObj.price : 1099000;
  
  // Customization cost calculation
  const customNameCost = enableCustomName ? 50000 : 0;
  const sleevePatchCost = sleevePatch ? 25000 : 0;
  const finalUnitPrice = unitPriceForSize + customNameCost + sleevePatchCost;
  const totalPrice = finalUnitPrice * quantity;

  // Handle switching category inside product page
  const handleCategoryChange = (mode: 'dewasa' | 'anak') => {
    setCategoryMode(mode);
    setSelectedSize(mode === 'dewasa' ? 'M' : 'Kids S');
    setQuantity(1);
  };

  const handleApplyPopularPlayer = () => {
    if (jersey.popularPlayer) {
      setEnableCustomName(true);
      setActiveThumbId('back'); // Switch thumbnail to Back View instantly
      setPlayerName(jersey.popularPlayer.name);
      setPlayerNumber(jersey.popularPlayer.number.toString());
    }
  };

  const handleCustomToggle = (checked: boolean) => {
    setEnableCustomName(checked);
    if (checked) {
      setActiveThumbId('back'); // Show the back print preview immediately
    } else {
      setActiveThumbId('front');
    }
  };

  const handleAddToCart = () => {
    if (unitPriceForSize === 0) return;
    
    const stock = getStockForSize(jersey.id, categoryMode === 'anak', selectedSize);
    if (stock === 0) return;

    const customization: CustomizationOption | undefined = enableCustomName
      ? { playerName: playerName || 'CUSTOM', playerNumber: playerNumber || '10', sleevePatch }
      : sleevePatch
      ? { sleevePatch }
      : undefined;

    onAddToCart(jersey, selectedSize, finalUnitPrice, quantity, customization);
    onClose();
  };

  const handleBuyNow = () => {
    if (unitPriceForSize === 0) return;
    
    const stock = getStockForSize(jersey.id, categoryMode === 'anak', selectedSize);
    if (stock === 0) return;

    const customization: CustomizationOption | undefined = enableCustomName
      ? { playerName: playerName || 'CUSTOM', playerNumber: playerNumber || '10', sleevePatch }
      : sleevePatch
      ? { sleevePatch }
      : undefined;

    onBuyNow(jersey, selectedSize, finalUnitPrice, quantity, customization);
    onClose();
  };

  // Get current active image URL
  const getActiveImageUrl = () => {
    const thumb = thumbnails.find(t => t.id === activeThumbId) || thumbnails[0];
    return thumb.url;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      
      {/* Outer Card Container: Full view responsive */}
      <div className="relative w-full max-w-6xl bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col text-black font-sans my-4 max-h-[94vh] overflow-hidden">
        
        {/* Header bar (Clean, modern breadcrumb look with close button) */}
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <span>Katalog</span>
            <span>/</span>
            <span className="text-gray-400">{jersey.brand}</span>
            <span>/</span>
            <span className="text-black font-black">{jersey.country}</span>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Workspace: Left (Vertical Gallery), Center (Hero Image), Right (Interactive Purchase Controls) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMN 1 & 2 combined: Dynamic Interactive Multi-Angle Gallery */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 h-fit">
            
            {/* COLUMN 1: Far Left - Small Vertical Thumbnails (Hidden on small screens, shown from sm) */}
            <div className="hidden sm:flex col-span-2 flex-col gap-2.5 max-h-[480px] overflow-y-auto pr-1 nike-scrollbar">
              {thumbnails.map((t) => {
                const isSelected = activeThumbId === t.id;
                const isBackCustom = t.id === 'back';
                
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveThumbId(t.id)}
                    className={`relative aspect-square rounded-xl overflow-hidden border bg-gray-50/50 transition-all flex items-center justify-center cursor-pointer ${
                      isSelected
                        ? 'border-black ring-1 ring-black'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {isBackCustom ? (
                      /* Minimalist back jersey thumb icon */
                      <div className="absolute inset-0 bg-neutral-900 text-white flex flex-col items-center justify-center p-1 font-mono">
                        <span className="text-[7px] uppercase font-bold text-gray-400 scale-75">BACK</span>
                        <span className="text-xs font-black">{playerNumber || '10'}</span>
                      </div>
                    ) : (
                      <img
                        src={t.url}
                        alt={t.label}
                        className={`w-full h-full object-cover ${t.id === 'closeup' ? 'scale-150 origin-center' : ''}`}
                      />
                    )}
                    
                    {/* Tiny hover icon */}
                    <div className="absolute inset-0 bg-black/5 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Eye className="w-3.5 h-3.5 text-white drop-shadow" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* COLUMN 2: Center - Large Dynamic Hero Image display */}
            <div className="col-span-12 sm:col-span-10 flex flex-col items-center justify-center bg-gray-50 rounded-2xl relative border border-gray-200 overflow-hidden min-h-[320px] sm:min-h-[480px]">
              {activeThumbId !== 'back' ? (
                /* Standard Front / Close-Up / Texture photo angles */
                <>
                  <img
                    src={getActiveImageUrl()}
                    alt={jersey.country}
                    className={`w-full h-full object-contain max-h-[480px] transition-all duration-500 ${
                      activeThumbId === 'closeup' ? 'scale-[1.8] translate-y-4' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-black/[0.015]" />
                  <span className="absolute top-4 left-4 bg-white/95 text-black border border-gray-100 text-[10px] font-black px-3 py-1 rounded-full shadow-xs uppercase tracking-wider">
                    {jersey.confederation}
                  </span>
                  {jersey.isAuthentic && (
                    <span className="absolute top-4 right-4 bg-amber-50 text-amber-800 border border-amber-100 text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-xs uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Player Issue
                    </span>
                  )}
                </>
              ) : (
                /* Immersive Back Jersey Print Customizer Live Display (Matches Nike styling exactly) */
                <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center p-6 text-white text-center transition-all animate-fadeIn">
                  <div className="absolute inset-x-8 top-12 bottom-12 border-2 border-dashed border-neutral-700 rounded-3xl flex flex-col items-center justify-center bg-neutral-950/45">
                    <div className="absolute top-0 w-28 h-6 bg-neutral-900 rounded-b-full border-b border-neutral-700" />
                    
                    {/* Player Custom Name */}
                    <div className="text-xl tracking-[0.22em] font-black uppercase text-neutral-100 drop-shadow-sm font-sans select-none px-4 text-center break-all max-w-full">
                      {playerName.trim() || 'YOUR NAME'}
                    </div>
                    
                    {/* Player Custom Number */}
                    <div className="text-9xl font-black text-white tracking-tighter leading-none my-5 drop-shadow-md select-none font-mono">
                      {playerNumber.trim() || '10'}
                    </div>

                    <div className="absolute bottom-5 flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full text-[9px] uppercase font-bold tracking-widest text-neutral-300 border border-white/5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t('customPreviewTitle')}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Mobile Indicators: Horizontal dots list */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex sm:hidden gap-1.5">
                {thumbnails.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveThumbId(t.id)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeThumbId === t.id ? 'bg-black w-4' : 'bg-gray-300'
                    }`}
                    aria-label={`Lihat ${t.label}`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* COLUMN 3: Right Side - Nike.com Styled Product Information & Customizer Options */}
          <div className="lg:col-span-5 flex flex-col gap-6 max-h-[580px] lg:max-h-none overflow-y-auto pr-1 nike-scrollbar">
            
            {/* Badge Category Tag (e.g. Sustainable Materials, styled in orange-brown) */}
            <div>
              <span className="text-[13px] font-black text-[#9e3500] uppercase tracking-wider block">
                {jersey.brand === 'Nike' ? 'Recycled Materials' : 'Elite Match Wear Spec'}
              </span>
              
              {/* Product Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight mt-1">
                Jersey Timnas {jersey.country}
              </h1>
              
              {/* Product Subtitle */}
              <p className="text-sm font-bold text-gray-500 mt-1">
                {categoryMode === 'dewasa' ? "Men's National Team Football Replica Shirt" : "Kids' National Team Full Football Kit"}
              </p>

              {/* Price Tag */}
              <div className="mt-4">
                <span className="text-xl font-black text-black font-mono">
                  {formatRupiah(finalUnitPrice)}
                </span>
                {enableCustomName && (
                  <span className="text-xs text-emerald-700 font-bold block mt-1">
                    *Termasuk Biaya Kustomisasi Nama/Nomor (+ Rp 50.000)
                  </span>
                )}
              </div>
            </div>

            {/* Division Selector (Dewasa vs Anak) */}
            <div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
                Pilih Kategori Ukuran
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl border border-gray-200">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('dewasa')}
                  className={`py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    categoryMode === 'dewasa'
                      ? 'bg-white text-black shadow-sm border border-gray-200/50 font-black'
                      : 'text-gray-500 hover:text-black font-bold'
                  }`}
                >
                  👔 Dewasa (Adult)
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('anak')}
                  className={`py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    categoryMode === 'anak'
                      ? 'bg-white text-black shadow-sm border border-gray-200/50 font-black'
                      : 'text-gray-500 hover:text-black font-bold'
                  }`}
                >
                  🧒 Anak-Anak (Kids)
                </button>
              </div>
            </div>

            {/* Sizes Selection Grid (Exactly matches the Nike.com size block grid) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-1">
                  Select Size
                </h3>
                
                {/* Size Guide Trigger */}
                <button
                  onClick={() => setShowSizeGuide(!showSizeGuide)}
                  className="text-xs font-bold text-gray-500 hover:text-black flex items-center gap-1 transition-colors underline underline-offset-2 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  Size Guide
                </button>
              </div>

              {/* Dynamic Size Guide Dimensions Box */}
              {showSizeGuide && (
                <div className="mb-4 bg-gray-50 border border-gray-200 p-4 rounded-xl text-xs space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between font-black border-b border-gray-200 pb-1.5 uppercase text-gray-700">
                    <span>Ukuran (Size)</span>
                    <span>Lebar Dada (Chest Width)</span>
                    <span>Tinggi (Height)</span>
                  </div>
                  {categoryMode === 'dewasa' ? (
                    <>
                      <div className="flex justify-between font-semibold"><span>S</span> <span className="font-mono text-gray-600">48 cm</span> <span className="font-mono text-gray-600">70 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>M</span> <span className="font-mono text-gray-600">51 cm</span> <span className="font-mono text-gray-600">72 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>L</span> <span className="font-mono text-gray-600">54 cm</span> <span className="font-mono text-gray-600">74 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>XL</span> <span className="font-mono text-gray-600">57 cm</span> <span className="font-mono text-gray-600">76 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>XXL</span> <span className="font-mono text-gray-600">60 cm</span> <span className="font-mono text-gray-600">78 cm</span></div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between font-semibold"><span>Kids XS (4-5 Thn)</span> <span className="font-mono text-gray-600">35 cm</span> <span className="font-mono text-gray-600">48 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>Kids S (6-8 Thn)</span> <span className="font-mono text-gray-600">38 cm</span> <span className="font-mono text-gray-600">52 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>Kids M (9-11 Thn)</span> <span className="font-mono text-gray-600">41 cm</span> <span className="font-mono text-gray-600">56 cm</span></div>
                      <div className="flex justify-between font-semibold"><span>Kids L (12-14 Thn)</span> <span className="font-mono text-gray-600">44 cm</span> <span className="font-mono text-gray-600">60 cm</span></div>
                    </>
                  )}
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed pt-1 border-t border-gray-100">
                    *Ukuran toleransi +/- 1-2cm jahitan pabrik. Disarankan memilih 1 tingkat di atas ukuran harian jika suka fitting longgar.
                  </p>
                </div>
              )}

              {/* Rectangular Size Buttons Grid (Nike.com spec) */}
              <div className="grid grid-cols-3 gap-2">
                {currentSizes.map((sizeItem) => {
                  const { size, label, price } = sizeItem;
                  const isSelected = selectedSize === size;
                  const isUnavailable = price === 0;
                  const stock = isUnavailable ? 0 : getStockForSize(jersey.id, categoryMode === 'anak', size);
                  const isOutOfStock = stock === 0;
                  const isDisabled = isUnavailable || isOutOfStock;

                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => setSelectedSize(size)}
                      className={`relative py-3.5 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${
                        isDisabled
                          ? 'bg-gray-100/70 border-gray-100 text-gray-300 cursor-not-allowed opacity-50'
                          : isSelected
                          ? 'bg-white border-black ring-1 ring-black text-black font-black'
                          : 'bg-white border-gray-200 text-gray-800 hover:border-gray-900 font-bold'
                      }`}
                    >
                      {/* Size text */}
                      <span className="text-[13px] font-mono block">
                        {size.replace('Kids ', '')}
                      </span>
                      
                      {/* Subtitle stock */}
                      {!isDisabled && (
                        <span className="text-[8px] text-gray-400 font-sans block mt-0.5">
                          {stock} Qty
                        </span>
                      )}

                      {/* Crossed out Diagonal Line Overlays for Unavailable/Out of stock sizes */}
                      {isDisabled && (
                        <>
                          <div className="absolute inset-0 border-t border-gray-300 -rotate-12 origin-center pointer-events-none" />
                          <span className="text-[7px] text-gray-300 font-sans uppercase font-bold absolute bottom-0.5 leading-none">SOLD</span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Player Customization Panel */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-black text-black select-none uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={enableCustomName}
                    onChange={(e) => handleCustomToggle(e.target.checked)}
                    className="w-4 h-4 rounded-md border-gray-300 text-black focus:ring-black cursor-pointer"
                  />
                  Custom Name & Number (+ Rp 50k)
                </label>

                {jersey.popularPlayer && (
                  <button
                    type="button"
                    onClick={handleApplyPopularPlayer}
                    className="text-[10px] text-gray-500 hover:text-black underline font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    💡 Use {jersey.popularPlayer.name} #{jersey.popularPlayer.number}
                  </button>
                )}
              </div>

              <p className="text-[11px] text-gray-500 leading-relaxed font-semibold">
                Nomor punggung & Nama akan dicetak menggunakan font resmi orisinal tim nasional dengan presisi tinggi.
              </p>

              {enableCustomName && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">
                      Player Name
                    </span>
                    <input
                      type="text"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value.toUpperCase().replace(/[^A-Z\s]/g, ''))}
                      placeholder="MESSI / INDONESIA"
                      maxLength={12}
                      className="w-full bg-white text-black text-xs px-3 py-2.5 rounded-lg border border-gray-300 focus:border-black focus:outline-none font-bold placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">
                      Number
                    </span>
                    <input
                      type="text"
                      value={playerNumber}
                      onChange={(e) => setPlayerNumber(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="10"
                      maxLength={2}
                      className="w-full bg-white text-black text-xs px-3 py-2.5 rounded-lg border border-gray-300 focus:border-black focus:outline-none font-black placeholder-gray-400 font-mono text-center"
                    />
                  </div>
                </div>
              )}

              {/* Sleeve Patch Selector */}
              <div className="pt-2 border-t border-gray-200">
                <span className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">
                  Sleeve Patch (+ Rp 25.000)
                </span>
                <select
                  value={sleevePatch}
                  onChange={(e) => setSleevePatch(e.target.value)}
                  className="w-full bg-white text-black text-xs px-3 py-2 rounded-lg border border-gray-300 focus:border-black focus:outline-none font-bold"
                >
                  <option value="">Tidak pakai Patch (None)</option>
                  <option value="FIFA World Cup 2026 Badge">FIFA World Cup 2026 Badge</option>
                  <option value="UEFA Nations League Badge">UEFA Nations League Badge</option>
                  <option value="CONMEBOL Copa America Badge">CONMEBOL Copa America Badge</option>
                  <option value="AFC Asian Cup Badge">AFC Asian Cup Badge</option>
                </select>
              </div>
            </div>

            {/* Quantity Piece Adjuster */}
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
              <span className="text-xs font-black text-gray-700 uppercase tracking-wider">Quantity Pieces</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:text-black hover:bg-gray-100 cursor-pointer shadow-xs transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono font-black text-sm text-black min-w-8 text-center">
                  {quantity} Pcs
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:text-black hover:bg-gray-100 cursor-pointer shadow-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Purchase CTA Buttons (Exactly matches Nike styling) */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                disabled={unitPriceForSize === 0}
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-full font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
                  unitPriceForSize === 0
                    ? 'bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed opacity-50'
                    : 'bg-black hover:bg-neutral-800 text-white border-transparent cursor-pointer shadow-sm hover:scale-[1.01]'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              
              <button
                type="button"
                disabled={unitPriceForSize === 0}
                onClick={handleBuyNow}
                className={`w-full py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all shadow-xs flex items-center justify-center gap-2 ${
                  unitPriceForSize === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white border-transparent cursor-pointer hover:scale-[1.01]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Buy It Now
              </button>
            </div>

            {/* Material Specs */}
            <div className="border-t border-gray-200 pt-5 text-xs text-gray-600 space-y-2 pb-2">
              <div className="flex justify-between font-semibold">
                <span className="text-gray-400">Material Pakaian</span>
                <span className="text-black">{jersey.material}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-400">Teknologi Kain</span>
                <span className="text-black">Nike Dri-FIT / Aero-Moisture Control</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-400">Jaminan Kualitas</span>
                <span className="text-emerald-700 font-bold">100% Original Authentic Product</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
