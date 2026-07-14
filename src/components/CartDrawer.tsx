import React, { useState } from 'react';
import { CartItem } from '../types';
import { formatRupiah } from '../utils/formatters';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalSubtotal = subtotal - discountAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'JERSEY10' || code === 'DISCOUNT10') {
      setDiscountPercent(10);
      setAppliedPromo(code);
      setPromoMessage('Promo 10% Diskon Berhasil Dipasang!');
    } else if (code === 'BORONGAN15' && items.reduce((acc, i) => acc + i.quantity, 0) >= 5) {
      setDiscountPercent(15);
      setAppliedPromo(code);
      setPromoMessage('Promo Diskon Borongan 15% Berhasil!');
    } else {
      setPromoMessage('Kode promo tidak valid atau syarat belum terpenuhi (Coba: JERSEY10)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-gray-900 h-full border-l border-gray-800 shadow-2xl flex flex-col justify-between">
        
        {/* Header */}
        <div className="p-5 bg-gray-800/80 border-b border-gray-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Keranjang Belanja</h2>
            <span className="bg-indigo-500/20 text-indigo-300 text-xs font-mono font-bold px-2 py-0.5 rounded-full border border-indigo-500/30">
              {items.reduce((acc, i) => acc + i.quantity, 0)} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center mb-4 text-gray-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold text-gray-300 mb-1">Keranjang Masih Kosong</p>
              <p className="text-xs text-gray-500 max-w-xs mb-4">
                Silakan pilih jersey timnas negara favorit Anda di katalog dan pilih ukurannya.
              </p>
              <button
                onClick={onClose}
                className="text-xs font-bold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 px-4 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors"
              >
                Lihat Katalog Jersey
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-gray-800/70 p-3.5 rounded-xl border border-gray-700/70 flex gap-3 relative group hover:border-gray-600 transition-colors"
              >
                <img
                  src={item.jersey.imageUrl}
                  alt={item.jersey.country}
                  className="w-16 h-16 object-cover rounded-lg bg-gray-900 border border-gray-700/50 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                      <span>{item.jersey.flagEmoji}</span>
                      <span>{item.jersey.country}</span>
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-gray-500 hover:text-red-400 p-1 transition-colors"
                      title="Hapus dari keranjang"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-gray-900 text-indigo-300 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-gray-700">
                      Size {item.size}
                    </span>
                    <span className="text-[11px] text-gray-400 font-mono">
                      {formatRupiah(item.unitPrice)}/pcs
                    </span>
                  </div>

                  {item.customization && (
                    <div className="text-[10px] text-indigo-300/80 bg-indigo-950/40 px-2 py-1 rounded border border-indigo-500/20 mb-2">
                      {item.customization.playerName && (
                        <span>
                          NAMA: <strong>{item.customization.playerName} #{item.customization.playerNumber}</strong>
                        </span>
                      )}
                      {item.customization.sleevePatch && (
                        <span className="block text-amber-300">
                          Patch: {item.customization.sleevePatch}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2 bg-gray-900 px-2 py-1 rounded-lg border border-gray-700">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-bold text-white w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold font-mono text-emerald-400">
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Action */}
        {items.length > 0 && (
          <div className="p-5 bg-gray-950 border-t border-gray-800 space-y-4">
            
            {/* Promo Voucher Form */}
            <form onSubmit={handleApplyPromo} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Kode Promo (misal: JERSEY10)"
                    className="w-full bg-gray-900 text-xs text-white uppercase pl-8 pr-3 py-2 rounded-lg border border-gray-700 focus:border-indigo-500 focus:outline-none font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gray-800 hover:bg-gray-700 text-indigo-300 font-bold text-xs px-3 py-2 rounded-lg border border-gray-700 transition-colors"
                >
                  Pasang
                </button>
              </div>
              {promoMessage && (
                <p className={`text-[10px] ${appliedPromo ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {promoMessage}
                </p>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-gray-400 border-t border-gray-800 pt-3">
              <div className="flex justify-between">
                <span>Total Barang</span>
                <span className="font-mono text-gray-200">{formatRupiah(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Diskon Promo ({appliedPromo})</span>
                  <span className="font-mono">- {formatRupiah(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-gray-800">
                <span>Subtotal Pesanan</span>
                <span className="font-mono text-emerald-400 text-base">{formatRupiah(finalSubtotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => onProceedToCheckout(discountAmount, appliedPromo)}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 group"
            >
              <span>Lanjut ke Checkout</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
