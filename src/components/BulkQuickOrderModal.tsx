import React, { useState } from 'react';
import { Jersey, CartItem, Order, OrderItem } from '../types';
import { formatRupiah, generateOrderId } from '../utils/formatters';
import { Sparkles, Package, ShieldCheck, Check, ArrowRight, X } from 'lucide-react';
import { LuxusBrandCrown } from './BrandLogosHeader';

interface BulkQuickOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  jerseys: Jersey[];
  onGenerateBulkOrder: (order: Order) => void;
}

export const BulkQuickOrderModal: React.FC<BulkQuickOrderModalProps> = ({
  isOpen,
  onClose,
  jerseys,
  onGenerateBulkOrder,
}) => {
  if (!isOpen) return null;

  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    'Brazil',
    'Portugal',
    'Marocco',
    'Argentina',
    'Japan',
    'France',
    'Germany',
    'Indonesia',
    'England',
  ]);

  const [selectedSizes, setSelectedSizes] = useState<('S' | 'M' | 'L' | 'XL' | 'XXL')[]>([
    'S',
    'M',
    'L',
    'XL',
    'XXL',
  ]);

  const toggleCountry = (country: string) => {
    if (selectedCountries.includes(country)) {
      if (selectedCountries.length > 1) {
        setSelectedCountries(selectedCountries.filter((c) => c !== country));
      }
    } else {
      setSelectedCountries([...selectedCountries, country]);
    }
  };

  // Calculate total items and total price
  let totalItems = 0;
  let totalPrice = 0;
  const itemsList: OrderItem[] = [];

  let itemCounter = 1;
  selectedCountries.forEach((countryName) => {
    const matchedJersey = jerseys.find((j) => j.country === countryName) || jerseys[0];
    selectedSizes.forEach((size) => {
      const unitPrice = matchedJersey.sizePrices[size] || 800000;
      itemsList.push({
        no: itemCounter++,
        country: countryName,
        jerseyName: `${countryName} ${matchedJersey.edition}`,
        size,
        qty: 1,
        unitPrice,
        subtotal: unitPrice,
      });
      totalItems += 1;
      totalPrice += unitPrice;
    });
  });

  const handleCreateBulkOrder = () => {
    const bulkOrder: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'Pending',
      items: itemsList,
      subtotal: totalPrice,
      shippingCost: 50000,
      discount: 0,
      totalPrice: totalPrice + 50000,
      shippingInfo: {
        fullName: 'Budi Santoso (Borongan Store)',
        phone: '0812-3456-7890',
        email: 'budi.santoso@example.com',
        address: 'Jl. Sudirman No. 45, Kebayoran Baru',
        city: 'Jakarta Selatan',
        postalCode: '12190',
        courier: 'JNE Cargo Express Heavy Load',
        courierCost: 50000,
        notes: 'Pesanan Paket Borongan - Paket Lengkap 5 Ukuran',
      },
      paymentMethod: 'Transfer Bank BCA (Virtual Account)',
    };

    onGenerateBulkOrder(bulkOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0f3e29]/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl border border-[#e9e4dc] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-[#FCFBF9] border-b border-[#e9e4dc] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LuxusBrandCrown className="w-6 h-5 text-[#c5a880]" />
            <div>
              <h3 className="text-base font-extrabold uppercase text-[#0f3e29] font-serif tracking-wider">
                Generator Pesanan Borongan Instan
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Pilih kombinasi tim negara & 5 ukuran lengkap (S, M, L, XL, XXL) secara instan.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Country selection */}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2.5">
              Pilih Tim Negara ({selectedCountries.length} Terpilih)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {jerseys.map((j) => {
                const isSelected = selectedCountries.includes(j.country);
                return (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => toggleCountry(j.country)}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0f3e29]/5 border-[#0f3e29] text-[#0f3e29] shadow-xs'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-base select-none">{j.flagEmoji}</span>
                      <span>{j.country}</span>
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-[#0f3e29]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sizes info box */}
          <div className="bg-[#FCFBF9] p-4 rounded-xl border border-[#e9e4dc] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#0f3e29] font-serif uppercase tracking-wider">
                Set Ukuran Lengkap Per Negara
              </span>
              <span className="text-[10px] font-mono font-black text-[#0f3e29] bg-[#0f3e29]/10 px-2.5 py-0.5 rounded-full border border-[#0f3e29]/15">
                5 Size (S, M, L, XL, XXL)
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Setiap tim negara yang dipilih akan menghasilkan 5 item jersey masing-masing ukuran S (Rp 600.000), M (Rp 800.000), L (Rp 1.200.000), XL (Rp 1.200.000), dan XXL (Rp 1.500.000).
            </p>
          </div>

          {/* Calculations */}
          <div className="bg-[#FCFBF9] p-4 rounded-xl border border-[#e9e4dc] flex items-center justify-between">
            <div>
              <span className="text-[10px] text-gray-400 block font-black uppercase tracking-wider">Total Item Borongan</span>
              <span className="text-xs font-bold text-black mt-0.5 block">
                {selectedCountries.length} Negara × 5 Ukuran = <strong className="text-[#0f3e29] font-mono text-sm font-black">{totalItems} Items</strong>
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 block font-black uppercase tracking-wider">Total Estimasi Harga</span>
              <span className="text-lg font-black font-mono text-emerald-800">
                {formatRupiah(totalPrice + 50000)}
              </span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 bg-[#FCFBF9] border-t border-[#e9e4dc] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-white text-gray-600 border border-gray-200 hover:border-black hover:text-black transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleCreateBulkOrder}
            className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-[#0f3e29] hover:bg-[#145337] text-white transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>Buat Pesanan Borongan ({totalItems} Items)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
