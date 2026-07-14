import React from 'react';

// Custom luxurious logo for "Luxus Camisa de fútbol"
// Drawing a high-fidelity SVG of the horse carriage and crown from the uploaded reference
export const LuxusCrestLogo: React.FC<{ className?: string; color?: string }> = ({ 
  className = 'w-24 h-16', 
  color = '#0f3e29' // Forest green color
}) => (
  <svg viewBox="0 0 120 70" fill="none" className={className} aria-label="Luxus Logo" xmlns="http://www.w3.org/2000/svg">
    {/* Carriage drawn by horse & coachman */}
    {/* Coach / Carriage (Left) */}
    <path d="M15,40 C15,28 24,23 34,23 C44,23 48,28 48,40 L48,52 L15,52 Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="21" cy="56" r="6" stroke={color} strokeWidth="1.2" />
    <circle cx="42" cy="56" r="6" stroke={color} strokeWidth="1.2" />
    
    {/* Spokes inside wheels */}
    <path d="M21,50 L21,62 M15,56 L27,56 M17,52 L25,60 M17,60 L25,52" stroke={color} strokeWidth="0.8" />
    <path d="M42,50 L42,62 M36,56 L48,56 M38,52 L46,60 M38,60 L46,52" stroke={color} strokeWidth="0.8" />
    
    {/* Connection shaft */}
    <path d="M48,46 L72,46 M48,52 L60,52" stroke={color} strokeWidth="1.2" />
    
    {/* Horse (Middle-Right) */}
    <path d="M72,38 C75,34 81,34 85,38 L93,38 L94,42 C89,42 85,44 81,44 L73,44 L72,38 Z" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.2" />
    {/* Horse Legs */}
    <path d="M74,44 L72,54 M77,44 L78,54 M85,43 L84,54 M89,42 L91,54" stroke={color} strokeWidth="1.2" />
    {/* Horse Head & Neck */}
    <path d="M93,38 C94,33 96,28 94,23 C93,22 90,22 90,25 L87,32 Z" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.2" />
    
    {/* Coachman holding soccer ball (Far Right) */}
    {/* Body */}
    <line x1="103" y1="34" x2="103" y2="50" stroke={color} strokeWidth="1.5" />
    {/* Head with hat */}
    <circle cx="103" cy="29" r="2" stroke={color} strokeWidth="1.2" />
    <line x1="100" y1="27" x2="106" y2="27" stroke={color} strokeWidth="1" />
    {/* Arms, holding soccer ball */}
    <path d="M103,35 L98,41" stroke={color} strokeWidth="1.2" />
    <path d="M103,35 L108,37 L109,33" stroke={color} strokeWidth="1.2" />
    {/* Soccer ball (football) */}
    <circle cx="111" cy="33" r="3.2" stroke={color} strokeWidth="1" fill="#fff" />
    <path d="M109.5,33 L112.5,33 M111,31.5 L111,34.5" stroke={color} strokeWidth="0.5" />
    {/* Legs */}
    <path d="M103,50 L100,58 M103,50 L106,58" stroke={color} strokeWidth="1.2" />

    {/* Ground line */}
    <line x1="5" y1="62" x2="115" y2="62" stroke={color} strokeWidth="1.5" />

    {/* Small elegant details, carriage door & window */}
    <rect x="26" y="28" width="9" height="9" rx="1" stroke={color} strokeWidth="1" />
    <path d="M30.5,28 L30.5,37 M26,32.5 L35,32.5" stroke={color} strokeWidth="0.6" />
    
    {/* Lantern on coach */}
    <rect x="11" y="32" width="3" height="5" stroke={color} strokeWidth="0.8" fill="#fff" />
    <line x1="12.5" y1="32" x2="12.5" y2="30" stroke={color} strokeWidth="0.8" />
  </svg>
);

// High-fidelity vector crown
export const LuxusBrandCrown: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-8',
  color = '#c5a880' // Gold color
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="Luxus Crown" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 18 L22 18 L19.5 10 L15.5 13.5 L12 7 L8.5 13.5 L4.5 10 Z" stroke={color} strokeWidth="0.5" />
    {/* Crown Base Jewels */}
    <rect x="5" y="16.5" width="14" height="1.2" fill={color} rx="0.3" />
    {/* Pearls at tips */}
    <circle cx="4.5" cy="10" r="0.8" fill={color} />
    <circle cx="19.5" cy="10" r="0.8" fill={color} />
    <circle cx="12" cy="7" r="1.1" fill={color} />
    <circle cx="8.5" cy="13.5" r="0.6" fill={color} />
    <circle cx="15.5" cy="13.5" r="0.6" fill={color} />
  </svg>
);

// Combined full luxury logo with custom serif layout
export const LuxusFullLogo: React.FC<{ className?: string; showText?: boolean }> = ({ 
  className = 'flex flex-col items-center',
  showText = true
}) => {
  return (
    <div className={className}>
      <LuxusCrestLogo className="w-20 h-12 text-[#0f3e29]" />
      {showText && (
        <div className="text-center mt-1">
          <h2 className="text-sm font-black tracking-[0.25em] text-[#0f3e29] uppercase font-serif leading-none">
            LUXUS CAMISA
          </h2>
          <p className="text-[9px] font-medium tracking-[0.18em] text-[#8c7450] uppercase mt-0.5">
            DE FÚTBOL
          </p>
          <div className="flex justify-center mt-0.5">
            <LuxusBrandCrown className="w-5 h-4 text-[#c5a880]" />
          </div>
        </div>
      )}
    </div>
  );
};

// Legacy SVGs to satisfy old imports if there are any, styled as Luxus elements
export const NikeSwooshLogo: React.FC<{ className?: string }> = ({ className = 'w-12 h-6' }) => (
  <div className={`inline-flex items-center gap-1 ${className}`}>
    <span className="text-[10px] font-black tracking-widest text-[#0f3e29] uppercase">LXS</span>
    <LuxusBrandCrown className="w-4 h-3.5 text-[#c5a880]" />
  </div>
);

export const AdidasLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-6' }) => (
  <div className={`inline-flex items-center gap-1 ${className}`}>
    <span className="text-[10px] font-black tracking-widest text-[#0f3e29] uppercase">LXS</span>
    <LuxusBrandCrown className="w-4 h-3.5 text-[#c5a880]" />
  </div>
);

export const PumaLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-6' }) => (
  <div className={`inline-flex items-center gap-1 ${className}`}>
    <span className="text-[10px] font-black tracking-widest text-[#0f3e29] uppercase">LXS</span>
    <LuxusBrandCrown className="w-4 h-3.5 text-[#c5a880]" />
  </div>
);

export const JordanLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <LuxusBrandCrown className={`${className} text-[#c5a880]`} />
);

interface BrandShowcaseProps {
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
}

export const BrandShowcase: React.FC<BrandShowcaseProps> = ({ selectedBrand, onSelectBrand }) => {
  // Rather than branding filters, we show World Cup 2026 Editions or confederations
  const collections = [
    { id: 'ALL', name: 'Semua Koleksi', icon: <LuxusBrandCrown className="w-4 h-3 text-[#c5a880]" /> },
    { id: 'Nike', name: 'Koleksi Swoosh Class', icon: <span className="text-[9px] font-bold text-amber-600">PREMIUM</span> },
    { id: 'Adidas', name: 'Koleksi 3-Stripes Classic', icon: <span className="text-[9px] font-bold text-[#0f3e29]">EXCLUSIVE</span> },
    { id: 'Puma', name: 'Koleksi Ultra Light Spec', icon: <span className="text-[9px] font-bold text-blue-600">ATHLETE</span> },
    { id: 'Jordan', name: 'Koleksi Special Night Kit', icon: <span className="text-[9px] font-bold text-red-600">LIMITED</span> },
  ];

  return (
    <div className="bg-[#FCFBF9] border-b border-[#e9e4dc] py-4 px-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-[#0f3e29] animate-pulse"></div>
          <span className="text-[11px] font-black uppercase text-[#0f3e29] tracking-[0.15em] font-serif">
            Edisi Khusus Piala Dunia 2026 - Luxus Camisa de fútbol
          </span>
        </div>

        {/* Collection Selector */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {collections.map((col) => (
            <button
              key={col.id}
              onClick={() => onSelectBrand(col.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all border ${
                selectedBrand === col.id
                  ? 'bg-[#0f3e29] text-[#FCFBF9] border-[#0f3e29] shadow-md shadow-[#0f3e29]/15 scale-105'
                  : 'bg-white text-gray-700 border-[#e9e4dc] hover:border-[#0f3e29] hover:text-[#0f3e29] hover:bg-gray-50'
              }`}
            >
              {col.icon}
              <span>{col.name}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};
