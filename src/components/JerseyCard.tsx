import React from 'react';
import { Jersey } from '../types';
import { formatRupiah } from '../utils/formatters';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';

interface JerseyCardProps {
  jersey: Jersey;
  onSelectJersey: (jersey: Jersey) => void;
}

export const JerseyCard: React.FC<JerseyCardProps> = ({ jersey, onSelectJersey }) => {
  const prices = Object.values(jersey.sizePrices) as number[];
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      
      {/* Image Container with Light Grey Canvas Background like Nike Store */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden cursor-pointer" onClick={() => onSelectJersey(jersey)}>
        <img
          src={jersey.imageUrl}
          alt={jersey.edition}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/[0.02]" />

        {/* Top Flags & Brand Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
          <span className="text-xl shadow-sm filter drop-shadow">{jersey.flagEmoji}</span>
          <span className="bg-[#0f3e29] text-[#fcfbf9] text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#0f3e29]/10">
            {jersey.brand === 'Nike' ? 'LXS SWOOSH' : jersey.brand === 'Adidas' ? 'LXS ELITE' : jersey.brand === 'Puma' ? 'LXS ULTRA' : 'LXS JUMPMAN'}
          </span>
          <span className="bg-gray-100/95 backdrop-blur-md text-[10px] font-bold text-gray-700 px-2.5 py-1 rounded-full border border-gray-200">
            {(jersey.gender === 'Men' || jersey.gender === 'Women') ? 'Dewasa' : jersey.gender === 'Kids' ? 'Anak' : 'Unisex'}
          </span>
        </div>

        {jersey.isAuthentic && (
          <span className="absolute top-3 right-3 bg-amber-50 backdrop-blur-md text-amber-800 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1 shadow-xs">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Player Spec
          </span>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <button
            onClick={() => onSelectJersey(jersey)}
            className="bg-black text-white font-black text-xs px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-800"
          >
            <Eye className="w-4 h-4 text-white" />
            Pilih Ukuran & Beli
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Orange Badge like Recycled/Sustainable Materials in Nike screenshot */}
          {jersey.badge && (
            <span className="text-orange-600 font-bold text-[11px] block mb-1">
              {jersey.badge}
            </span>
          )}

          {/* Title */}
          <h3
            onClick={() => onSelectJersey(jersey)}
            className="text-base font-extrabold text-black hover:underline transition-colors leading-snug cursor-pointer mb-1"
          >
            {jersey.edition}
          </h3>

          {/* Subtitle / Category text */}
          <p className="text-xs text-gray-500 font-semibold mb-2 leading-snug">
            {jersey.subCategoryTitle || `${jersey.gender}'s ${jersey.brand} Football Replica Jersey`}
          </p>

          <p className="text-xs text-gray-600 line-clamp-2 mb-4 leading-relaxed">
            {jersey.description}
          </p>

          {/* Available Sizes List */}
          <div className="mb-4">
            <span className="text-[10px] uppercase text-gray-400 font-black tracking-wider block mb-1.5">
              Opsi Ukuran ({jersey.sizes.length} Size):
            </span>
            <div className="flex flex-wrap gap-1">
              {jersey.sizes.map((s) => (
                <span
                  key={s}
                  className="bg-gray-50 text-gray-700 text-[10px] font-mono font-black px-2 py-0.5 rounded border border-gray-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="pt-3.5 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Mulai Dari</span>
            <div className="text-sm font-black text-black font-mono">
              {formatRupiah(minPrice)}
            </div>
          </div>

          <button
            onClick={() => onSelectJersey(jersey)}
            className="bg-black hover:bg-gray-800 text-white px-3.5 py-2 rounded-xl text-xs font-black transition-all shadow-sm flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Pesan
          </button>
        </div>

      </div>
    </div>
  );
};
