import React, { useState } from 'react';
import { CartItem, Order, OrderItem } from '../types';
import { formatRupiah, generateOrderId } from '../utils/formatters';
import { X, CreditCard, Truck, MapPin, User, Phone, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { LuxusBrandCrown } from './BrandLogosHeader';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderCreated: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  discountAmount,
  promoCode,
  onOrderCreated,
}) => {
  if (!isOpen) return null;

  const [fullName, setFullName] = useState('Diki Pratama');
  const [phone, setPhone] = useState('0812-9876-5432');
  const [email, setEmail] = useState('diki.pratama@example.com');
  const [address, setAddress] = useState('Jl. Jendral Sudirman No. 88, Gedung Wisma');
  const [city, setCity] = useState('Jakarta Selatan');
  const [postalCode, setPostalCode] = useState('12190');
  const [courier, setCourier] = useState('JNE Cargo Express');
  const [courierCost, setCourierCost] = useState(50000);
  const [paymentMethod, setPaymentMethod] = useState('Transfer Bank BCA (Virtual Account)');
  const [notes, setNotes] = useState('Mohon dikemas aman dengan bubble wrap ganda.');

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const totalPrice = subtotal - discountAmount + courierCost;

  const handleCourierChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCourier(val);
    if (val.includes('JNE Cargo')) setCourierCost(50000);
    else if (val.includes('TIKI')) setCourierCost(35000);
    else if (val.includes('POS')) setCourierCost(30000);
    else setCourierCost(85000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const orderItems: OrderItem[] = items.map((item, idx) => ({
      no: idx + 1,
      country: item.jersey.country,
      jerseyName: `${item.jersey.country} ${item.jersey.edition}`,
      size: item.size,
      qty: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: item.unitPrice * item.quantity,
      customization: item.customization,
    }));

    const newOrder: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'Pending',
      items: orderItems,
      subtotal,
      shippingCost: courierCost,
      discount: discountAmount,
      totalPrice,
      shippingInfo: {
        fullName,
        phone,
        email,
        address,
        city,
        postalCode,
        courier,
        courierCost,
        notes,
      },
      paymentMethod,
    };

    onOrderCreated(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0f3e29]/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl border border-[#e9e4dc] shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-5 bg-[#FCFBF9] border-b border-[#e9e4dc] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <LuxusBrandCrown className="w-6 h-5 text-[#c5a880]" />
            <div>
              <h2 className="text-base font-extrabold uppercase text-[#0f3e29] tracking-wider font-serif">
                Formulir Pemesanan & Pembayaran Premium
              </h2>
              <p className="text-xs text-gray-500">
                Lengkapi rincian pengiriman di bawah untuk mengamankan pesanan jersey eksklusif Anda.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmitOrder} className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          
          {/* Left: Customer & Address Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-[#0f3e29] uppercase tracking-widest flex items-center gap-2 pb-2 border-b border-gray-100 font-serif">
              <User className="w-4 h-4 text-[#c5a880]" />
              Informasi Penerima & Alamat
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="text-gray-600 font-semibold block mb-1">Nama Lengkap Penerima</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 font-semibold block mb-1">No. HP / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-mono font-semibold"
                  />
                </div>
                <div>
                  <label className="text-gray-600 font-semibold block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-600 font-semibold block mb-1">Alamat Lengkap Pengiriman</label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-semibold"
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-600 font-semibold block mb-1">Kota / Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-semibold"
                  />
                </div>
                <div>
                  <label className="text-gray-600 font-semibold block mb-1">Kode Pos</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-mono font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-600 font-semibold block mb-1">Kurir Layanan Pengiriman</label>
                <select
                  value={courier}
                  onChange={handleCourierChange}
                  className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all font-semibold"
                >
                  <option value="JNE Cargo Express">JNE Cargo Express (Estimasi Rp 50.000)</option>
                  <option value="TIKI Reguler Service">TIKI Reguler (Estimasi Rp 35.000)</option>
                  <option value="POS Indonesia Kilat">POS Indonesia Kilat (Estimasi Rp 30.000)</option>
                  <option value="Instant Courier Same Day">Instant Courier Same Day (Estimasi Rp 85.000)</option>
                </select>
              </div>

              <div>
                <label className="text-gray-600 font-semibold block mb-1">Catatan Tambahan (Opsional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Instruksi khusus pengemasan atau kurir..."
                  className="w-full bg-white text-black p-2.5 rounded-xl border border-gray-200 focus:border-[#0f3e29] focus:ring-1 focus:ring-[#0f3e29]/30 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Right: Order Summary & Payment Method */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-xs font-black text-[#0f3e29] uppercase tracking-widest flex items-center gap-2 pb-2 border-b border-gray-100 mb-3 font-serif">
                <CreditCard className="w-4 h-4 text-[#c5a880]" />
                Rincian Pesanan & Pembayaran
              </h3>

              {/* Mini Item List */}
              <div className="bg-[#FCFBF9] p-3 rounded-xl border border-[#e9e4dc] max-h-40 overflow-y-auto space-y-2 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs text-gray-700 border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                    <div>
                      <div className="font-extrabold text-black">
                        {item.jersey.flagEmoji} {item.jersey.country} {item.jersey.edition}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="bg-[#0f3e29]/10 text-[#0f3e29] font-mono text-[9px] px-1.5 py-0.2 rounded font-extrabold">
                          Size {item.size}
                        </span>
                        <span className="text-gray-500 text-[10px]">Qty: {item.quantity} pcs</span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-gray-900">
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2 mb-4">
                <label className="text-xs font-bold text-gray-700 block">Metode Pembayaran Transfer Aman</label>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    'Transfer Bank BCA (Virtual Account)',
                    'Transfer Bank Mandiri (Virtual Account)',
                    'QRIS / GoPay / OVO / Dana',
                    'Transfer Bank BRI / BNI',
                  ].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                        paymentMethod === method
                          ? 'bg-[#0f3e29]/5 border-[#0f3e29] text-[#0f3e29] ring-1 ring-[#0f3e29]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{method}</span>
                      {paymentMethod === method && <CheckCircle2 className="w-4 h-4 text-[#0f3e29]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Total Cost Box & Submit */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="bg-[#FCFBF9] p-4 rounded-xl border border-[#e9e4dc] text-xs space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal Jersey ({items.reduce((a, b) => a + b.quantity, 0)} pcs)</span>
                  <span className="font-mono text-gray-900 font-bold">{formatRupiah(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Diskon Promo ({promoCode})</span>
                    <span className="font-mono">- {formatRupiah(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Ongkos Kirim ({courier})</span>
                  <span className="font-mono text-gray-900 font-bold">{formatRupiah(courierCost)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-[#0f3e29] pt-2 border-t border-gray-200">
                  <span>Total Tagihan</span>
                  <span className="font-mono text-emerald-700">{formatRupiah(totalPrice)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0f3e29] hover:bg-[#145337] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Konfirmasi & Buat Pesanan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </form>

      </div>
    </div>
  );
};
