import React from 'react';
import { Order } from '../types';
import { formatRupiah, formatDateIndonesian } from '../utils/formatters';
import { translations } from '../utils/translations';
import { 
  XCircle, 
  CheckCircle2, 
  CreditCard, 
  Printer, 
  ArrowLeft, 
  Truck, 
  MapPin, 
  Clock, 
  AlertCircle,
  Package,
  User,
  ShieldCheck,
  Check
} from 'lucide-react';
import { LuxusBrandCrown } from './BrandLogosHeader';

interface OrderDetailViewProps {
  order: Order;
  onBack: () => void;
  onOpenCancelModal: (orderId: string) => void;
  onPayOrder: (orderId: string) => void;
  language: 'id' | 'en';
}

export const OrderDetailView: React.FC<OrderDetailViewProps> = ({
  order,
  onBack,
  onOpenCancelModal,
  onPayOrder,
  language,
}) => {
  const totalItemsCount = order.items.reduce((acc, i) => acc + i.qty, 0);

  const t = (key: keyof typeof translations['id']) => {
    return translations[language][key] || translations['id'][key];
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
            {t('statusPending')}
          </span>
        );
      case 'Paid':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            {t('statusPaid')}
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
            {t('statusProcessing')}
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#0f3e29]/5 text-[#0f3e29] border border-[#0f3e29]/15">
            {t('statusShipped')}
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-800 border border-red-200">
            {t('statusCancelled')}
          </span>
        );
    }
  };

  // Determine active stages for tracking status
  // 1. Pembayaran (Payment): Completed if status is Paid, Processing, or Shipped.
  // 2. Pengemasan (Packaging): Completed if status is Processing or Shipped.
  // 3. Pengiriman (Shipping): Completed if status is Shipped.
  const isPaymentCompleted = ['Paid', 'Processing', 'Shipped'].includes(order.status);
  const isPackagingCompleted = ['Processing', 'Shipped'].includes(order.status);
  const isShippingCompleted = order.status === 'Shipped';

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 animate-fadeIn font-sans text-black">
      
      {/* Top Navigation Row */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-[#0f3e29] hover:text-[#1c553a] bg-white px-4 py-2.5 rounded-xl border border-[#e9e4dc] transition-all cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToCatalog')}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-black bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 transition-all cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            {language === 'id' ? 'Cetak Invoice' : 'Print Invoice'}
          </button>
        </div>
      </div>

      {/* Header and Brand Title */}
      <header className="mb-8 border-b border-gray-200 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LuxusBrandCrown className="w-5 h-4 text-[#c5a880]" />
            <span className="text-xs font-black tracking-widest text-[#8c7450] uppercase font-serif">Luxus Camisa de fútbol</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#0f3e29] uppercase tracking-wide">
            {language === 'id' ? 'Pelacakan & Rincian Transaksi' : 'Tracking & Order Details'}
          </h1>
          <p className="text-gray-500 text-xs mt-0.5">
            {language === 'id' ? 'Sistem Pelacakan Pengiriman Kurir JNE Cargo Terpadu' : 'Integrated Courier Delivery Tracking Dashboard'}
          </p>
        </div>

        {/* Action Controls for Pending Orders */}
        {order.status === 'Pending' && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenCancelModal(order.id)}
              className="px-4 py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs border border-red-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              {language === 'id' ? 'Batalkan Pesanan' : 'Cancel Order'}
            </button>
            <button
              onClick={() => onPayOrder(order.id)}
              className="px-4 py-3 rounded-xl bg-[#0f3e29] hover:bg-[#145337] text-white font-extrabold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {language === 'id' ? 'Bayar Tagihan Sekarang' : 'Simulate Payment Now'}
            </button>
          </div>
        )}
      </header>

      {/* VISUAL STEPPER TRACKING TIMELINE BAR */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-xs">
        <h3 className="text-xs font-black text-[#0f3e29] uppercase tracking-wider mb-5 flex items-center gap-2">
          <Truck className="w-4 h-4 text-[#c5a880]" />
          {t('trackingTitle')}
        </h3>

        {order.status === 'Cancelled' ? (
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-center gap-3 text-xs text-red-800">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <span className="font-bold uppercase tracking-wider block">{t('statusCancelled')}</span>
              <p className="text-red-600 font-semibold mt-0.5">
                {language === 'id' ? 'Pesanan ini dibatalkan dan tidak dilanjutkan ke proses pengemasan/pengiriman.' : 'This order has been cancelled and will not proceed to packaging or shipment.'}
              </p>
            </div>
          </div>
        ) : (
          /* Beautiful Stepper Progress */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-6 left-[16.66%] right-[16.66%] h-0.5 bg-gray-200 -z-10">
              <div 
                className="h-full bg-emerald-600 transition-all duration-500" 
                style={{ width: isShippingCompleted ? '100%' : isPackagingCompleted ? '50%' : '0%' }}
              />
            </div>

            {/* Step 1: Pembayaran (Payment) */}
            <div className="flex items-center md:flex-col text-left md:text-center gap-4 md:gap-3.5">
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  isPaymentCompleted 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {isPaymentCompleted ? <Check className="w-6 h-6 text-white" /> : <CreditCard className="w-5 h-5" />}
              </div>
              <div>
                <span className={`text-xs font-black uppercase tracking-wider block ${isPaymentCompleted ? 'text-emerald-700' : 'text-gray-400'}`}>
                  {t('stepPayment')}
                </span>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
                  {isPaymentCompleted 
                    ? (language === 'id' ? 'Selesai diverifikasi' : 'Successfully verified') 
                    : (language === 'id' ? 'Menunggu Transfer Bank' : 'Awaiting bank transfer')}
                </span>
              </div>
            </div>

            {/* Step 2: Pengemasan (Packaging) */}
            <div className="flex items-center md:flex-col text-left md:text-center gap-4 md:gap-3.5">
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  isPackagingCompleted 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                    : order.status === 'Paid'
                    ? 'bg-amber-500 border-amber-500 text-white animate-pulse'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {isPackagingCompleted ? <Check className="w-6 h-6 text-white" /> : <Package className="w-5 h-5" />}
              </div>
              <div>
                <span className={`text-xs font-black uppercase tracking-wider block ${isPackagingCompleted ? 'text-emerald-700' : order.status === 'Paid' ? 'text-amber-600 font-black' : 'text-gray-400'}`}>
                  {t('stepPackaging')}
                </span>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
                  {isPackagingCompleted 
                    ? (language === 'id' ? 'Pesanan selesai dikemas' : 'Order packed and sealed') 
                    : order.status === 'Paid'
                    ? (language === 'id' ? 'Sedang dilipat & dipacking' : 'Folding & sealing box')
                    : (language === 'id' ? 'Menunggu pembayaran lunas' : 'Awaiting payment confirmation')}
                </span>
              </div>
            </div>

            {/* Step 3: Pengiriman (Shipping) */}
            <div className="flex items-center md:flex-col text-left md:text-center gap-4 md:gap-3.5">
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  isShippingCompleted 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                    : order.status === 'Processing'
                    ? 'bg-amber-500 border-amber-500 text-white animate-pulse'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {isShippingCompleted ? <Check className="w-6 h-6 text-white" /> : <Truck className="w-5 h-5" />}
              </div>
              <div>
                <span className={`text-xs font-black uppercase tracking-wider block ${isShippingCompleted ? 'text-emerald-700' : 'text-gray-400'}`}>
                  {t('stepShipping')}
                </span>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
                  {isShippingCompleted 
                    ? (language === 'id' ? 'Kurir JNE Cargo sedang mengantar' : 'Dispatched with JNE Cargo') 
                    : (language === 'id' ? 'Menunggu serah terima kurir' : 'Awaiting courier pick-up')}
                </span>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* Notice box if Cancelled details */}
      {order.status === 'Cancelled' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-8 text-xs text-red-900 flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-extrabold text-sm text-red-800">{t('statusCancelled')}</h4>
            <p className="mt-1">
              {t('cancellationReason')}:{' '}
              <strong className="text-black font-extrabold">
                {order.cancellation?.reason || 'Pengguna memilih pembatalan pesanan'}
              </strong>
            </p>
            {order.cancellation?.notes && (
              <p className="text-gray-600 mt-1 font-medium">Catatan khusus: "{order.cancellation.notes}"</p>
            )}
            <p className="text-gray-500 text-[11px] mt-1.5">
              Waktu Pembatalan: {order.cancellation?.cancelledAt ? formatDateIndonesian(order.cancellation.cancelledAt) : 'Terbaru'}
            </p>
          </div>
        </div>
      )}

      {/* Invoice Information Blocks */}
      <div className="bg-[#FCFBF9] rounded-2xl p-6 border border-[#e9e4dc] mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <span className="text-[10px] text-gray-400 block uppercase tracking-widest font-black">
            ID Pesanan (Order ID)
          </span>
          <span className="text-xs font-mono text-[#0f3e29] font-extrabold break-all select-all block mt-1">
            {order.id}
          </span>
          <span className="text-[11px] text-gray-500 block mt-1 font-semibold">
            {language === 'id' ? 'Tanggal Transaksi' : 'Transaction Date'}: {formatDateIndonesian(order.createdAt)}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 block uppercase tracking-widest font-black">
            {language === 'id' ? 'Status Pembayaran' : 'Payment Status'}
          </span>
          <div className="mt-1.5">{getStatusBadge(order.status)}</div>
          <span className="text-[11px] text-gray-500 block mt-1 font-semibold">
            {language === 'id' ? 'Metode' : 'Method'}: {order.paymentMethod}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 block uppercase tracking-widest font-black">
            {language === 'id' ? 'Total Tagihan' : 'Grand Total'}
          </span>
          <span className="text-xl font-black text-[#0f3e29] block font-mono mt-1">
            {formatRupiah(order.totalPrice)}
          </span>
          <span className="text-[11px] text-gray-500 block mt-0.5 font-semibold">
            {language === 'id' ? 'Sudah Termasuk Ongkir' : 'Includes Shipping'} ({formatRupiah(order.shippingCost)})
          </span>
        </div>
      </div>

      {/* Items Table Grid */}
      <div className="bg-white rounded-2xl border border-[#e9e4dc] overflow-hidden mb-8 shadow-xs">
        <div className="px-6 py-5 border-b border-[#e9e4dc] bg-[#FCFBF9] flex justify-between items-center flex-wrap gap-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-[#0f3e29] font-serif">
            {language === 'id' ? `Daftar Jersey Keluar (${totalItemsCount} Pcs)` : `Items Dispatched (${totalItemsCount} Pcs)`}
          </h2>
          <span className="text-[10px] bg-[#0f3e29]/5 text-[#0f3e29] px-3 py-1 rounded-full font-black border border-[#0f3e29]/10">
            {language === 'id' ? 'Kustomisasi Nama & Ukuran Aktif' : 'Active Sizes & Prints'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FCFBF9] text-[10px] font-black text-gray-500 uppercase tracking-wider border-b border-[#e9e4dc]">
                <th className="px-6 py-4">No</th>
                <th className="px-6 py-4">Tim / Seri Jersey</th>
                <th className="px-6 py-4 text-center">Ukuran (Size)</th>
                <th className="px-6 py-4 text-center">Jumlah (Qty)</th>
                <th className="px-6 py-4 text-right">Harga Satuan</th>
                <th className="px-6 py-4 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {order.items.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50/50 transition-colors font-medium">
                  <td className="px-6 py-4 text-gray-400 font-mono font-black">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="px-6 py-4 font-extrabold text-black">
                    <div>
                      <span>{item.jerseyName || `${item.country} Edition`}</span>
                      {item.customization?.playerName && (
                        <span className="block text-[10px] text-amber-700 font-mono font-black mt-0.5 uppercase tracking-wide bg-amber-50/70 border border-amber-100/50 px-2 py-0.5 rounded-md w-fit">
                          👕 PRINT: {item.customization.playerName} #{item.customization.playerNumber} {item.customization.sleevePatch ? `(${item.customization.sleevePatch})` : ''}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-[#0f3e29]/5 px-2.5 py-1 rounded-full text-[10px] font-black text-[#0f3e29] font-mono border border-[#0f3e29]/10">
                      {item.size}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-mono font-bold text-gray-700">
                    {item.qty} pcs
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-gray-500 font-semibold">
                    {formatRupiah(item.unitPrice)}
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-bold text-[#0f3e29]">
                    {formatRupiah(item.subtotal || item.unitPrice * item.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Address Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        
        {/* Shipping Address */}
        <div className="bg-[#FCFBF9] rounded-2xl p-6 border border-[#e9e4dc] shadow-xs">
          <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#0f3e29] mb-4 flex items-center gap-2 font-serif">
            <MapPin className="w-4 h-4 text-[#c5a880]" />
            {language === 'id' ? 'Alamat Pengiriman Penerima' : 'Delivery Destination Address'}
          </h3>
          <div className="space-y-1.5 font-medium text-gray-700">
            <p className="text-black font-extrabold text-sm">{order.shippingInfo.fullName}</p>
            <p className="font-semibold text-gray-600">{order.shippingInfo.phone} | {order.shippingInfo.email}</p>
            <p className="leading-relaxed bg-white p-3 rounded-xl border border-gray-100 mt-2">
              {order.shippingInfo.address}, {order.shippingInfo.city}, {order.shippingInfo.postalCode}
            </p>
            {order.shippingInfo.notes && (
              <p className="text-gray-500 italic mt-2.5 text-[11px] bg-amber-50/50 p-2 rounded-lg border border-amber-100">
                Catatan khusus: "{order.shippingInfo.notes}"
              </p>
            )}
          </div>
        </div>

        {/* Courier Breakdown */}
        <div className="bg-[#FCFBF9] rounded-2xl p-6 border border-[#e9e4dc] shadow-xs">
          <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#0f3e29] mb-4 flex items-center gap-2 font-serif">
            <Truck className="w-4 h-4 text-[#c5a880]" />
            {language === 'id' ? 'Layanan Ekspedisi & Tagihan' : 'Courier Logistics & Fee Breakdown'}
          </h3>
          <div className="space-y-2 font-medium text-gray-700">
            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-gray-500 font-bold">{language === 'id' ? 'Kurir Pengiriman' : 'Shipping Courier'}</span>
              <span className="font-extrabold text-black uppercase tracking-wider">{order.shippingInfo.courier}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-gray-500 font-bold">Subtotal Jersey</span>
              <span className="font-mono text-gray-900 font-bold">{formatRupiah(order.subtotal)}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-gray-500 font-bold">{t('shipping')}</span>
              <span className="font-mono text-gray-900 font-bold">{formatRupiah(order.shippingCost)}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-gray-500 font-bold">{t('discount')}</span>
              <span className="font-mono text-emerald-700 font-bold">- {formatRupiah(order.discount)}</span>
            </div>
            <div className="flex justify-between items-center pt-3 font-extrabold text-[#0f3e29] text-base font-serif">
              <span>{t('totalBill')}</span>
              <span className="font-mono text-emerald-700 text-lg font-black">{formatRupiah(order.totalPrice)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
