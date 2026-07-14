import React, { useState } from 'react';
import { X, AlertTriangle, ShieldAlert, Check } from 'lucide-react';

interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  onConfirmCancel: (orderId: string, reason: string, notes: string) => void;
}

export const CancelModal: React.FC<CancelModalProps> = ({
  isOpen,
  onClose,
  orderId,
  onConfirmCancel,
}) => {
  if (!isOpen) return null;

  const [reason, setReason] = useState('Ingin mengubah ukuran (size) jersey');
  const [notes, setNotes] = useState('');

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmCancel(orderId, reason, notes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0f3e29]/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl border border-red-200 shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-5 bg-red-50 border-b border-red-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-red-100 rounded-xl text-red-700 border border-red-200">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold uppercase text-red-950 font-serif tracking-wider">
                Konfirmasi Pembatalan Pesanan
              </h3>
              <p className="text-[11px] text-red-700 font-mono font-bold mt-0.5">ID: {orderId.substring(0, 20)}...</p>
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
        <form onSubmit={handleConfirm} className="p-6 space-y-4">
          <p className="text-xs text-gray-600 leading-relaxed font-semibold">
            Apakah Anda yakin ingin membatalkan pesanan ini? Pembatalan akan mengubah status transaksi menjadi <strong className="text-red-700 font-bold">Dibatalkan</strong> dan mengembalikan rincian item ke status non-proses.
          </p>

          <div className="space-y-3.5">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">
                Alasan Pembatalan
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-white text-black text-xs p-2.5 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-1 focus:ring-red-100 focus:outline-none font-semibold"
              >
                <option value="Ingin mengubah ukuran (size) jersey">Ingin mengubah ukuran (size) jersey</option>
                <option value="Salah memilih tim negara / edisi">Salah memilih tim negara / edisi</option>
                <option value="Ingin menambah barang / pesan borongan">Ingin menambah barang / pesan borongan</option>
                <option value="Lupa memasukkan kode promo voucher">Lupa memasukkan kode promo voucher</option>
                <option value="Ingin mengganti metode pembayaran / kurir">Ingin mengganti metode pembayaran / kurir</option>
                <option value="Berubah pikiran / Alasan pribadi">Berubah pikiran / Alasan pribadi</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tuliskan keterangan detail di sini..."
                className="w-full bg-white text-black text-xs p-2.5 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-1 focus:ring-red-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-3.5 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-white text-gray-600 border border-gray-200 hover:border-black hover:text-black transition-colors cursor-pointer"
            >
              Batal & Kembali
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white transition-all shadow-md cursor-pointer"
            >
              Ya, Batalkan Pesanan Ini
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
