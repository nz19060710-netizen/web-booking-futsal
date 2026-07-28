import React, { useState } from 'react';
import { Court, Equipment, Booking } from '../types/arena';
import { EQUIPMENTS, OPERATING_HOURS, BRANCHES, formatRupiah, generateBookingCode } from '../data/mockData';
import { X, Check, Calendar, Clock, Shirt, User, Phone, Users, ShieldCheck, QrCode, CreditCard, ArrowRight, Download, Share2, Sparkles, CheckCircle } from 'lucide-react';

interface BookingModalProps {
  court: Court;
  selectedDate: string;
  selectedHours: number[];
  onClose: () => void;
  onSaveBooking: (booking: Booking) => void;
  existingBookings: Booking[];
}

export const BookingModal: React.FC<BookingModalProps> = ({
  court,
  selectedDate,
  selectedHours: initialSelectedHours,
  onClose,
  onSaveBooking,
  existingBookings
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedHours, setSelectedHours] = useState<number[]>(
    initialSelectedHours.length > 0 ? initialSelectedHours : [19, 20]
  );
  
  // Equipment selection map: equipmentId -> quantity
  const [selectedEquipment, setSelectedEquipment] = useState<{ [key: string]: number }>({});
  
  // Customer details
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [teamName, setTeamName] = useState('');
  const [notes, setNotes] = useState('');
  
  // Payment
  const [paymentOption, setPaymentOption] = useState<'DP 50%' | 'Lunas'>('DP 50%');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'Transfer BCA' | 'Transfer Mandiri' | 'E-Wallet' | 'Tunai / Cash'>('QRIS');
  
  // Completed state
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);

  // Check if an hour is already booked by someone else
  const isHourBooked = (hour: number) => {
    return existingBookings.some(
      b => b.courtId === court.id && b.date === selectedDate && b.selectedHours.includes(hour)
    );
  };

  const toggleHour = (hour: number) => {
    if (isHourBooked(hour)) return;
    if (selectedHours.includes(hour)) {
      if (selectedHours.length > 1) {
        setSelectedHours(selectedHours.filter(h => h !== hour).sort((a, b) => a - b));
      }
    } else {
      setSelectedHours([...selectedHours, hour].sort((a, b) => a - b));
    }
  };

  const updateEquipmentQty = (id: string, delta: number) => {
    const current = selectedEquipment[id] || 0;
    const next = Math.max(0, current + delta);
    setSelectedEquipment({ ...selectedEquipment, [id]: next });
  };

  // Pricing calculations
  const fieldTotal = selectedHours.reduce((sum, h) => {
    const isPeak = h >= 18;
    return sum + (isPeak ? court.peakPricePerHour : court.pricePerHour);
  }, 0);

  const equipmentTotal = Object.entries(selectedEquipment).reduce((sum, [eqId, qty]) => {
    const eq = EQUIPMENTS.find(e => e.id === eqId);
    const count = Number(qty) || 0;
    return sum + (eq ? eq.price * count : 0);
  }, 0);

  const grandTotal = fieldTotal + equipmentTotal;
  const downPaymentAmount = Math.round(grandTotal * 0.5);
  const amountToPay = paymentOption === 'DP 50%' ? downPaymentAmount : grandTotal;

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Mohon isi nama pemesan dan nomor WhatsApp.');
      return;
    }

    const courtBranch = BRANCHES.find(b => b.id === court.branchId);

    const newBooking: Booking = {
      id: 'booking-' + Date.now(),
      bookingCode: generateBookingCode(),
      branchId: court.branchId,
      branchName: courtBranch ? `${courtBranch.name} (${courtBranch.cityName})` : 'Futsal Arena',
      courtId: court.id,
      courtName: court.name,
      date: selectedDate,
      selectedHours,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      teamName: teamName.trim() || 'Tim Futsal',
      selectedEquipment: Object.entries(selectedEquipment)
        .filter(([_, qty]) => Number(qty) > 0)
        .map(([id, qty]) => {
          const eq = EQUIPMENTS.find(e => e.id === id);
          return { equipmentId: id, quantity: Number(qty), price: eq?.price || 0 };
        }),
      totalAmount: grandTotal,
      downPayment: downPaymentAmount,
      paymentStatus: paymentOption,
      paymentMethod,
      createdAt: new Date().toISOString(),
      notes: notes.trim()
    };

    onSaveBooking(newBooking);
    setCompletedBooking(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] my-8">
        
        {/* Header Modal */}
        <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              FA
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">
                {completedBooking ? 'Konfirmasi Tiket Booking' : `Pesan ${court.name}`}
              </h3>
              <p className="text-xs text-slate-400">
                {court.surfaceLabel} • Tanggal {selectedDate}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* COMPLETED SUCCESS STATE */}
        {completedBooking ? (
          <div className="p-6 space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.3)]">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                PEMBAYARAN BERHASIL / TERKONFIRMASI
              </span>
              <h2 className="text-2xl font-black text-white mt-3">Booking Berhasil Dibuat!</h2>
              <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                Simpan Kode Booking Anda di bawah ini atau tunjukkan saat tiba di kasir Futsal Arena.
              </p>
            </div>

            {/* Ticket Card View */}
            <div className="bg-slate-950 border border-blue-500/30 rounded-2xl p-5 text-left space-y-4 relative overflow-hidden shadow-inner">
              <div className="flex justify-between items-start pb-3 border-b border-slate-800">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Kode Booking</p>
                  <p className="text-xl font-mono font-black text-blue-400 tracking-wider">
                    {completedBooking.bookingCode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Status Bayar</p>
                  <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30">
                    {completedBooking.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-500">Pemesan / Tim</p>
                  <p className="font-bold text-white">{completedBooking.customerName} ({completedBooking.teamName})</p>
                </div>
                <div>
                  <p className="text-slate-500">WhatsApp</p>
                  <p className="font-bold text-white">{completedBooking.customerPhone}</p>
                </div>
                <div>
                  <p className="text-slate-500">Lapangan</p>
                  <p className="font-bold text-white">{completedBooking.courtName}</p>
                </div>
                <div>
                  <p className="text-slate-500">Jam Main</p>
                  <p className="font-bold text-blue-400">
                    {completedBooking.selectedHours.map(h => `${h < 10 ? '0'+h : h}:00`).join(', ')} WIB
                  </p>
                </div>
              </div>

              {/* Total Paid */}
              <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs text-slate-400">Total Tagihan</span>
                <span className="text-lg font-black text-blue-400">{formatRupiah(completedBooking.totalAmount)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={`https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena,%20konfirmasi%20booking%20kode%20${completedBooking.bookingCode}%20a.n%20${completedBooking.customerName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Share2 className="w-4 h-4" />
                <span>Kirim Bukti ke WA Admin</span>
              </a>
              <button
                onClick={onClose}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 py-3 rounded-xl font-bold text-xs transition-colors"
              >
                Tutup Window
              </button>
            </div>
          </div>
        ) : (
          /* FORM STEPS */
          <div>
            {/* Step Wizard Bar */}
            <div className="grid grid-cols-3 bg-slate-950/40 border-b border-slate-800 text-xs font-semibold">
              <button
                onClick={() => setStep(1)}
                className={`py-3 flex items-center justify-center gap-2 border-b-2 transition-all ${
                  step === 1 ? 'border-blue-500 text-blue-400 bg-slate-900/80' : 'border-transparent text-slate-500'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>1. Pilih Jam</span>
              </button>
              <button
                onClick={() => selectedHours.length > 0 && setStep(2)}
                className={`py-3 flex items-center justify-center gap-2 border-b-2 transition-all ${
                  step === 2 ? 'border-blue-500 text-blue-400 bg-slate-900/80' : 'border-transparent text-slate-500'
                }`}
              >
                <Shirt className="w-3.5 h-3.5" />
                <span>2. Sewa Peralatan</span>
              </button>
              <button
                onClick={() => selectedHours.length > 0 && setStep(3)}
                className={`py-3 flex items-center justify-center gap-2 border-b-2 transition-all ${
                  step === 3 ? 'border-blue-500 text-blue-400 bg-slate-900/80' : 'border-transparent text-slate-500'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>3. Data & Bayar</span>
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
              
              {/* STEP 1: SELECT HOURS */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Pilih Jam Main ({selectedDate})</h4>
                    <p className="text-xs text-slate-400">
                      Anda dapat memilih lebih dari 1 jam slot berurutan. Slot merah artinya sudah dipesan.
                    </p>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {OPERATING_HOURS.map((hour) => {
                      const booked = isHourBooked(hour);
                      const selected = selectedHours.includes(hour);
                      const formattedHour = hour < 10 ? `0${hour}:00` : `${hour}:00`;

                      return (
                        <button
                          key={hour}
                          disabled={booked}
                          onClick={() => toggleHour(hour)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            booked
                              ? 'bg-slate-950 border-slate-800 text-slate-600 cursor-not-allowed'
                              : selected
                              ? 'bg-blue-600 border-blue-400 text-white font-extrabold shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                              : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-blue-500/50'
                          }`}
                        >
                          <div className="text-xs font-bold">{formattedHour}</div>
                          <div className="text-[9px] mt-1 opacity-80">
                            {booked ? 'Penuh' : hour >= 18 ? '180rb' : '150rb'}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Hours Summary */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-slate-400">Jam terpilih ({selectedHours.length} Jam):</p>
                      <p className="text-blue-400 font-bold text-sm mt-0.5">
                        {selectedHours.map(h => `${h < 10 ? '0'+h : h}:00`).join(', ')} WIB
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400">Estimasi Sewa Lapangan</p>
                      <p className="text-lg font-black text-white">{formatRupiah(fieldTotal)}</p>
                    </div>
                  </div>

                  <button
                    disabled={selectedHours.length === 0}
                    onClick={() => setStep(2)}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(37,99,235,0.3)] disabled:opacity-50"
                  >
                    <span>Lanjut ke Sewa Peralatan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: EQUIPMENT & SERVICES */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Sewa Peralatan & Fasilitas Tambahan (Opsional)</h4>
                    <p className="text-xs text-slate-400">
                      Lengkapi kebutuhan tim Anda mulai dari rompi, bola standar FIFA, hingga wasit resmi.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {EQUIPMENTS.map((eq) => {
                      const qty = selectedEquipment[eq.id] || 0;
                      return (
                        <div
                          key={eq.id}
                          className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4"
                        >
                          <div>
                            <h5 className="text-xs font-bold text-white">{eq.name}</h5>
                            <p className="text-[11px] text-slate-400">{eq.description}</p>
                            <span className="text-blue-400 font-bold text-xs mt-1 block">
                              {formatRupiah(eq.price)} <span className="text-[10px] text-slate-500">/{eq.unit}</span>
                            </span>
                          </div>

                          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-1">
                            <button
                              type="button"
                              onClick={() => updateEquipmentQty(eq.id, -1)}
                              className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center text-sm font-bold"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-white">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateEquipmentQty(eq.id, 1)}
                              className="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center text-sm font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
                    >
                      <span>Lanjut ke Isian Data & Pembayaran</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CUSTOMER DATA & PAYMENT */}
              {step === 3 && (
                <form onSubmit={handleFinalSubmit} className="space-y-5">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Data Pemesan & Metode Pembayaran</h4>
                    <p className="text-xs text-slate-400">
                      Isi data dengan benar untuk mendapatkan e-Tiket dan konfirmasi WhatsApp.
                    </p>
                  </div>

                  {/* Customer Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Nama Pemesan *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Rian Hidayat"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Contoh: 081234567890"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Nama Tim / Komunitas
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Garuda Futsal Club"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Catatan Khusus (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Catatan untuk penjaga lapangan..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Payment Option (DP vs Full) */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <label className="block text-xs font-bold text-slate-200">
                      Opsi Pembayaran
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentOption('DP 50%')}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          paymentOption === 'DP 50%'
                            ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="text-white font-bold">DP 50% (Uang Muka)</div>
                        <div className="text-[11px] text-blue-400 font-black mt-1">
                          {formatRupiah(downPaymentAmount)}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentOption('Lunas')}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          paymentOption === 'Lunas'
                            ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="text-white font-bold">Lunas 100%</div>
                        <div className="text-[11px] text-blue-400 font-black mt-1">
                          {formatRupiah(grandTotal)}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Payment Method Picker */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">
                      Metode Pembayaran
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {[
                        { id: 'QRIS', label: 'QRIS Instant' },
                        { id: 'Transfer BCA', label: 'BCA 8801928301' },
                        { id: 'Transfer Mandiri', label: 'Mandiri 1370029102' },
                        { id: 'E-Wallet', label: 'GoPay / ShopeePay' },
                        { id: 'Tunai / Cash', label: 'Bayar di Kasir' }
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id as any)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            paymentMethod === m.id
                              ? 'bg-blue-600 text-white border-blue-400 font-bold shadow-sm'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <div className="text-[11px]">{m.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* QRIS Simulated Barcode preview if QRIS */}
                  {paymentMethod === 'QRIS' && (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-blue-500/30 text-center space-y-2">
                      <p className="text-xs font-bold text-blue-400">Scan QRIS Futsal Arena</p>
                      <div className="w-32 h-32 bg-white p-2 rounded-xl mx-auto flex items-center justify-center shadow-md">
                        {/* Dummy QR representation */}
                        <div className="w-full h-full border-4 border-black p-1 flex flex-col justify-between">
                          <div className="flex justify-between">
                            <div className="w-6 h-6 bg-black"></div>
                            <div className="w-6 h-6 bg-black"></div>
                          </div>
                          <div className="text-[8px] font-black tracking-widest text-black">QRIS OK</div>
                          <div className="flex justify-between">
                            <div className="w-6 h-6 bg-black"></div>
                            <div className="w-4 h-4 bg-black"></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        Mendukung GoPay, OVO, Dana, LinkAja, BCA, Mandiri QR.
                      </p>
                    </div>
                  )}

                  {/* Final Submit Button */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                    >
                      Kembali
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold text-xs transition-all shadow-[0_4px_25px_rgba(37,99,235,0.4)]"
                    >
                      Konfirmasi & Bayar ({formatRupiah(amountToPay)})
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
