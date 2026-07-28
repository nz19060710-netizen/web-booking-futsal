import React, { useState } from 'react';
import { Booking } from '../types/arena';
import { COURTS, OPERATING_HOURS, formatRupiah } from '../data/mockData';
import { History, Edit3, Trash2, Calendar, Clock, User, Phone, Share2, Search, CheckCircle2, AlertTriangle, X, Save } from 'lucide-react';

interface BookingHistoryViewProps {
  bookings: Booking[];
  onUpdateBooking: (updated: Booking) => void;
  onDeleteBooking: (bookingId: string) => void;
  onOpenNewBooking: () => void;
}

export const BookingHistoryView: React.FC<BookingHistoryViewProps> = ({
  bookings,
  onUpdateBooking,
  onDeleteBooking,
  onOpenNewBooking
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editTeam, setEditTeam] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editHours, setEditHours] = useState<number[]>([]);
  const [editNotes, setEditNotes] = useState('');

  const filteredBookings = bookings.filter(b => 
    b.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.teamName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.courtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.customerPhone.includes(searchQuery)
  );

  const startEdit = (b: Booking) => {
    setEditingBooking(b);
    setEditName(b.customerName);
    setEditPhone(b.customerPhone);
    setEditTeam(b.teamName);
    setEditDate(b.date);
    setEditHours([...b.selectedHours]);
    setEditNotes(b.notes || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;
    if (editHours.length === 0) {
      alert('Pilih minimal 1 jam slot main.');
      return;
    }

    // Recalculate total
    const court = COURTS.find(c => c.id === editingBooking.courtId) || COURTS[0];
    const fieldTotal = editHours.reduce((sum, h) => {
      const isPeak = h >= 18;
      return sum + (isPeak ? court.peakPricePerHour : court.pricePerHour);
    }, 0);

    const equipmentTotal = editingBooking.selectedEquipment.reduce((sum, eq) => sum + (eq.price * eq.quantity), 0);
    const newGrandTotal = fieldTotal + equipmentTotal;

    const updatedBooking: Booking = {
      ...editingBooking,
      customerName: editName.trim(),
      customerPhone: editPhone.trim(),
      teamName: editTeam.trim(),
      date: editDate,
      selectedHours: editHours.sort((a, b) => a - b),
      notes: editNotes.trim(),
      totalAmount: newGrandTotal,
      downPayment: Math.round(newGrandTotal * 0.5)
    };

    onUpdateBooking(updatedBooking);
    setEditingBooking(null);
  };

  const toggleHourInEdit = (hour: number) => {
    if (editHours.includes(hour)) {
      if (editHours.length > 1) {
        setEditHours(editHours.filter(h => h !== hour));
      }
    } else {
      setEditHours([...editHours, hour].sort((a, b) => a - b));
    }
  };

  const confirmDelete = (id: string) => {
    onDeleteBooking(id);
    setDeletingId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-600/20 px-3 py-1 rounded-full text-xs font-bold text-blue-400 border border-blue-500/30 mb-3">
            <History className="w-3.5 h-3.5" />
            <span>Riwayat & Manajemen Pesanan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Riwayat Pemesanan Lapangan
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Kelola seluruh jadwal booking Anda. Anda dapat memperbarui data jam, nama pemesan, atau menghapus pesanan sewaktu-waktu.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={onOpenNewBooking}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-2xl font-bold text-xs transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            + Buat Booking Baru
          </button>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          placeholder="Cari berdasarkan Kode Booking, Nama, No WA, atau Nama Lapangan..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-white"
          >
            Bersihkan
          </button>
        )}
      </div>

      {/* Booking Cards Grid */}
      {filteredBookings.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <History className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">Belum Ada Riwayat Pemesanan</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {searchQuery ? 'Tidak ada booking yang cocok dengan kata kunci pencarian.' : 'Anda belum membuat pemesanan lapangan futsal saat ini.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBookings.map((b) => (
            <div
              key={b.id}
              className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 space-y-4 transition-all duration-200 shadow-lg relative overflow-hidden group flex flex-col justify-between"
            >
              <div>
                {/* Header Code & Status */}
                <div className="flex justify-between items-start pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                      Kode Booking
                    </span>
                    <span className="text-lg font-mono font-black text-blue-400 tracking-wider">
                      {b.bookingCode}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/30">
                      {b.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Main Info */}
                <div className="grid grid-cols-2 gap-3 text-xs py-3">
                  <div>
                    <p className="text-slate-500 text-[11px]">Pemesan / Tim</p>
                    <p className="font-bold text-white">{b.customerName} <span className="text-slate-400 font-normal">({b.teamName || 'Tim Futsal'})</span></p>
                  </div>

                  <div>
                    <p className="text-slate-500 text-[11px]">WhatsApp</p>
                    <p className="font-bold text-white">{b.customerPhone}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 text-[11px]">Lapangan</p>
                    <p className="font-bold text-white">{b.courtName}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 text-[11px]">Tanggal & Jam</p>
                    <p className="font-bold text-blue-400">
                      {b.date} • {b.selectedHours.map(h => `${h < 10 ? '0'+h : h}:00`).join(', ')} WIB
                    </p>
                  </div>
                </div>

                {b.notes && (
                  <p className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 italic">
                    Catatan: "{b.notes}"
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-slate-500 block">Total Biaya</span>
                  <span className="text-base font-black text-blue-400">{formatRupiah(b.totalAmount)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena,%20konfirmasi%20tiket%20${b.bookingCode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-green-400 border border-green-500/30 text-xs font-bold transition-colors"
                    title="Kirim Bukti ke WhatsApp"
                  >
                    <Share2 className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => startEdit(b)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 text-xs font-bold transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => setDeletingId(b.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/60 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 text-xs font-bold transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* EDIT MODAL */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-5 my-8">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-400" />
                <h3 className="font-extrabold text-lg text-white">Edit Pesanan ({editingBooking.bookingCode})</h3>
              </div>
              <button
                onClick={() => setEditingBooking(null)}
                className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-950 border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Nama Pemesan</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">No. WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Nama Tim</label>
                  <input
                    type="text"
                    value={editTeam}
                    onChange={(e) => setEditTeam(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Tanggal Main</label>
                  <input
                    type="date"
                    required
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Jam Main ({editHours.length} Jam)</label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  {OPERATING_HOURS.map((hour) => {
                    const selected = editHours.includes(hour);
                    const formattedHour = hour < 10 ? `0${hour}:00` : `${hour}:00`;
                    return (
                      <button
                        type="button"
                        key={hour}
                        onClick={() => toggleHourInEdit(hour)}
                        className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                          selected
                            ? 'bg-blue-600 text-white border-blue-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        {formattedHour}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Catatan</label>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all shadow-[0_4px_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-red-950/80 border border-red-500/40 text-red-400 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-extrabold text-lg text-white">Konfirmasi Hapus Pesanan</h3>
              <p className="text-xs text-slate-400 mt-1">
                Apakah Anda yakin ingin menghapus booking ini? Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-3 rounded-xl font-bold text-xs"
              >
                Batal
              </button>
              <button
                onClick={() => confirmDelete(deletingId)}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-bold text-xs shadow-lg transition-all"
              >
                Ya, Hapus Permanent
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
