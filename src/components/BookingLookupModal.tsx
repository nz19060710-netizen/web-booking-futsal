import React, { useState } from 'react';
import { Booking } from '../types/arena';
import { formatRupiah } from '../data/mockData';
import { X, Search, Ticket, Calendar, Clock, CheckCircle2, Phone, Share2, Sparkles, AlertCircle } from 'lucide-react';

interface BookingLookupModalProps {
  onClose: () => void;
  bookings: Booking[];
}

export const BookingLookupModal: React.FC<BookingLookupModalProps> = ({
  onClose,
  bookings
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundBookings, setFoundBookings] = useState<Booking[] | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matches = bookings.filter(
      b => b.bookingCode.toLowerCase().includes(query) ||
           b.customerPhone.replace(/[^0-9]/g, '').includes(query) ||
           b.customerName.toLowerCase().includes(query) ||
           b.teamName.toLowerCase().includes(query)
    );

    setFoundBookings(matches);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl space-y-6 my-8">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">Cek Tiket & Status Booking</h3>
              <p className="text-xs text-slate-400">
                Masukkan Kode Booking atau Nomor WhatsApp untuk mencari tiket Anda.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-950 border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            required
            placeholder="Kode Booking (cth: FA-2026...) atau No WA"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl font-bold text-xs transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Cari Tiket</span>
          </button>
        </form>

        {/* Search Results */}
        {foundBookings !== null && (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {foundBookings.length === 0 ? (
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-xs font-bold text-white">Tiket Tidak Ditemukan</p>
                <p className="text-[11px] text-slate-400">
                  Pastikan Kode Booking atau Nomor WhatsApp yang dimasukkan sudah sesuai.
                </p>
              </div>
            ) : (
              foundBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-slate-950 border border-blue-500/30 rounded-2xl p-5 space-y-4 shadow-md relative overflow-hidden"
                >
                  <div className="flex justify-between items-start pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                        Kode Booking
                      </span>
                      <span className="text-lg font-mono font-black text-blue-400">
                        {b.bookingCode}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/30">
                      {b.paymentStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-slate-500">Pemesan / Tim</p>
                      <p className="font-bold text-white">{b.customerName} ({b.teamName})</p>
                    </div>
                    <div>
                      <p className="text-slate-500">WhatsApp</p>
                      <p className="font-bold text-white">{b.customerPhone}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Lapangan</p>
                      <p className="font-bold text-white">{b.courtName}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Tanggal & Jam Main</p>
                      <p className="font-bold text-blue-400">
                        {b.date} • {b.selectedHours.map(h => `${h < 10 ? '0'+h : h}:00`).join(', ')} WIB
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-slate-400">Total Tagihan: </span>
                      <span className="font-black text-white">{formatRupiah(b.totalAmount)}</span>
                    </div>
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena,%20konfirmasi%20tiket%20${b.bookingCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Konfirmasi WA</span>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
