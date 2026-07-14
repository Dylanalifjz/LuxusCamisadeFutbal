import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { formatRupiah, formatDateIndonesian } from '../utils/formatters';
import { 
  ReceiptText, 
  XCircle, 
  CheckCircle, 
  Eye, 
  Search, 
  Filter, 
  Clock, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { LuxusBrandCrown } from './BrandLogosHeader';

interface OrderHistoryViewProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onOpenCancelModal: (orderId: string) => void;
  onPayOrder: (orderId: string) => void;
  onCreateNewOrderClick: () => void;
}

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  orders,
  onSelectOrder,
  onOpenCancelModal,
  onPayOrder,
  onCreateNewOrderClick,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchId, setSearchId] = useState<string>('');

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
    const matchesSearch =
      searchId === '' ||
      order.id.toLowerCase().includes(searchId.toLowerCase()) ||
      order.items.some((i) => i.country.toLowerCase().includes(searchId.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
            Pending
          </span>
        );
      case 'Paid':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
            Lunas / Paid
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-50 text-blue-800 border border-blue-200">
            Diproses
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#0f3e29]/5 text-[#0f3e29] border border-[#0f3e29]/15">
            Dikirim
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-50 text-red-800 border border-red-200">
            Dibatalkan
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LuxusBrandCrown className="w-5 h-4 text-[#c5a880]" />
            <span className="text-xs font-black tracking-widest text-[#8c7450] uppercase font-serif">Luxus Camisa de fútbol</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f3e29] font-serif flex items-center gap-2">
            <ReceiptText className="w-7 h-7 text-[#0f3e29]" />
            Riwayat & Manajer Pesanan Jersey
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Kelola transaksi, pantau status pembayaran real-time, dan unduh invoice resmi Anda.
          </p>
        </div>

        <button
          onClick={onCreateNewOrderClick}
          className="bg-[#0f3e29] hover:bg-[#145337] text-white font-extrabold text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer self-start md:self-auto"
        >
          + Pesan Jersey Baru
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#e9e4dc] mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Cari ID Pesanan / Negara..."
            className="w-full bg-[#FCFBF9] text-black placeholder-gray-400 pl-9 pr-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:border-[#0f3e29] font-semibold"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-xs text-gray-500 mr-2 flex items-center gap-1 font-bold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#0f3e29]" /> Filter:
          </span>
          {['ALL', 'Pending', 'Paid', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                filterStatus === st
                  ? 'bg-[#0f3e29] text-white font-extrabold shadow'
                  : 'bg-white text-gray-600 hover:text-black border border-gray-200'
              }`}
            >
              {st === 'ALL' && 'Semua Pesanan'}
              {st === 'Pending' && 'Pending'}
              {st === 'Paid' && 'Lunas'}
              {st === 'Cancelled' && 'Dibatalkan'}
            </button>
          ))}
        </div>
      </div>

      {/* Order List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e9e4dc] p-12 text-center text-gray-400 shadow-sm">
          <ReceiptText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-base font-extrabold text-black font-serif">Tidak ada pesanan ditemukan</p>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            Belum ada transaksi dengan kriteria filter ini di database Supabase.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const totalQty = order.items.reduce((acc, i) => acc + i.qty, 0);

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#e9e4dc] hover:border-[#0f3e29] p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[10px] text-gray-400 uppercase font-mono font-black tracking-wider">
                        ORDER ID:
                      </span>
                      <span className="text-xs font-mono font-black text-[#0f3e29] break-all select-all">
                        {order.id}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {formatDateIndonesian(order.createdAt)}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-gray-400 block uppercase font-black tracking-wider">Total Pembayaran</span>
                    <span className="text-lg font-black font-mono text-emerald-800">
                      {formatRupiah(order.totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Body: Items Preview & Actions */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2 overflow-hidden">
                      {order.items.slice(0, 4).map((item, idx) => (
                        <div
                          key={idx}
                          className="w-8 h-8 rounded-full bg-[#FCFBF9] border border-gray-200 flex items-center justify-center text-sm shadow-xs"
                          title={item.country}
                        >
                          {item.country === 'Brazil' && '🇧🇷'}
                          {item.country === 'Portugal' && '🇵🇹'}
                          {item.country === 'Marocco' && '🇲🇦'}
                          {item.country === 'Argentina' && '🇦🇷'}
                          {item.country === 'Japan' && '🇯🇵'}
                          {item.country === 'France' && '🇫🇷'}
                          {item.country === 'Indonesia' && '🇮🇩'}
                          {!['Brazil', 'Portugal', 'Marocco', 'Argentina', 'Japan', 'France', 'Indonesia'].includes(item.country) && '⚽'}
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-gray-700">
                      <span className="font-extrabold block text-black">
                        {order.items.length} Jenis Jersey ({totalQty} pcs)
                      </span>
                      <span className="text-gray-500 text-[11px] truncate max-w-xs block font-medium">
                        {order.items.map((i) => i.country).slice(0, 3).join(', ')}
                        {order.items.length > 3 && ' ...'}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {order.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => onOpenCancelModal(order.id)}
                          className="px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Batalkan
                        </button>
                        <button
                          onClick={() => onPayOrder(order.id)}
                          className="px-3 py-2 rounded-lg bg-[#0f3e29] hover:bg-[#145337] text-white font-bold text-xs transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          Bayar
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => onSelectOrder(order)}
                      className="px-3.5 py-2 rounded-lg bg-white border border-gray-200 hover:border-black text-black font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Detail Pesanan
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
