import React from 'react';
import { Court, Booking } from '../types/arena';
import { OPERATING_HOURS, formatRupiah } from '../data/mockData';
import { Clock, Info, Check, Calendar } from 'lucide-react';

interface ScheduleGridProps {
  selectedCourt: Court;
  selectedDate: string;
  selectedHours: number[];
  onToggleHour: (hour: number) => void;
  bookings: Booking[];
  onProceedToBooking: () => void;
}

export const ScheduleGrid: React.FC<ScheduleGridProps> = ({
  selectedCourt,
  selectedDate,
  selectedHours,
  onToggleHour,
  bookings,
  onProceedToBooking
}) => {
  // Check which hours are already booked for this court & date
  const isHourBooked = (hour: number) => {
    return bookings.some(
      b => b.courtId === selectedCourt.id && 
           b.date === selectedDate && 
           b.selectedHours.includes(hour)
    );
  };

  const isHourSelected = (hour: number) => {
    return selectedHours.includes(hour);
  };

  // Calculate estimated total price for selected hours
  const totalPrice = selectedHours.reduce((acc, h) => {
    const isPeak = h >= 18; // Peak hours after 18:00
    return acc + (isPeak ? selectedCourt.peakPricePerHour : selectedCourt.pricePerHour);
  }, 0);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col gap-5 backdrop-blur-md">
      
      {/* Header Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h4 className="text-xs font-extrabold text-blue-400 uppercase tracking-widest flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Jam Operasional & Ketersediaan Slot</span>
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            Klik slot waktu di bawah untuk memilih jam booking pada <span className="text-white font-semibold">{selectedCourt.name}</span> ({selectedDate})
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block"></span>
            <span>Tersedia</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full inline-block shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
            <span className="text-blue-300 font-semibold">Dipilih</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
            <span>Terbooking</span>
          </div>
        </div>
      </div>

      {/* Hour Slots Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-8 lg:grid-cols-8 gap-2.5">
        {OPERATING_HOURS.map((hour) => {
          const booked = isHourBooked(hour);
          const selected = isHourSelected(hour);
          const isPeak = hour >= 18;
          const formattedHour = hour < 10 ? `0${hour}:00` : `${hour}:00`;

          return (
            <button
              key={hour}
              disabled={booked}
              onClick={() => onToggleHour(hour)}
              className={`group flex flex-col items-center justify-between p-2.5 rounded-xl border transition-all duration-200 relative overflow-hidden ${
                booked
                  ? 'bg-slate-950/60 border-slate-800/80 cursor-not-allowed opacity-50'
                  : selected
                  ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] scale-105 z-10'
                  : isPeak
                  ? 'bg-slate-800/80 border-slate-700/80 hover:border-blue-500/70 hover:bg-slate-800 text-slate-200'
                  : 'bg-slate-900 border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/90 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-bold tracking-tight">
                  {formattedHour}
                </span>
                {isPeak && !booked && !selected && (
                  <span className="text-[8px] bg-blue-950 text-blue-400 px-1 rounded font-mono">
                    PEAK
                  </span>
                )}
              </div>

              <div className="my-1.5 flex items-center justify-center">
                {booked ? (
                  <span className="text-[9px] font-bold text-red-400 uppercase">PENUH</span>
                ) : selected ? (
                  <Check className="w-4 h-4 text-white animate-bounce" />
                ) : (
                  <div className={`w-2 h-2 rounded-full ${isPeak ? 'bg-emerald-400' : 'bg-green-500'}`} />
                )}
              </div>

              <div className="text-[9px] font-mono text-slate-400 group-hover:text-blue-200">
                {booked ? 'Tutup' : isPeak ? '180rb' : '150rb'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Slot Footer & Quick Proceed Action */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-3 border-t border-slate-800/80">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <Info className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Jam operasional: <strong>08:00 - 24:00 WIB</strong></span>
          </div>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="hidden sm:inline">Tarif Peak Hour dimulai pukul 18:00 WIB</span>
        </div>

        {selectedHours.length > 0 && (
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total ({selectedHours.length} Jam)</span>
              <span className="text-lg font-black text-blue-400">{formatRupiah(totalPrice)}</span>
            </div>
            <button
              onClick={onProceedToBooking}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] animate-pulse"
            >
              Lanjutkan Booking ({selectedHours.length} Jam) →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
