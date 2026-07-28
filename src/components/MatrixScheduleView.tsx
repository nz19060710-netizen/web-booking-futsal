import React, { useState } from 'react';
import { Court, Booking } from '../types/arena';
import { COURTS, OPERATING_HOURS, formatRupiah } from '../data/mockData';
import { Calendar, Clock, Check, Info, ShieldCheck } from 'lucide-react';

interface MatrixScheduleViewProps {
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  bookings: Booking[];
  onBookCell: (court: Court, hour: number) => void;
}

export const MatrixScheduleView: React.FC<MatrixScheduleViewProps> = ({
  selectedDate,
  setSelectedDate,
  bookings,
  onBookCell
}) => {
  const isSlotBooked = (courtId: string, hour: number) => {
    return bookings.some(
      b => b.courtId === courtId && b.date === selectedDate && b.selectedHours.includes(hour)
    );
  };

  // Quick date chips (Today, Tomorrow, Day after)
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const nextDayStr = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      
      {/* Date Header & Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-3">
            <Calendar className="w-6 h-6 text-blue-500" />
            <span>Matriks Jadwal Lapangan</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Lihat ketersediaan seluruh lapangan secara langsung. Klik slot waktu kosong untuk booking instan.
          </p>
        </div>

        {/* Date Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedDate(todayStr)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDate === todayStr
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Hari Ini
          </button>

          <button
            onClick={() => setSelectedDate(tomorrowStr)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDate === tomorrowStr
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Besok
          </button>

          <button
            onClick={() => setSelectedDate(nextDayStr)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDate === nextDayStr
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Lusa
          </button>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3 py-2 rounded-xl focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Timetable Matrix Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider sticky left-0 bg-slate-950 z-10 w-28 border-r border-slate-800">
                  Jam / Slot
                </th>
                {COURTS.map((court) => (
                  <th key={court.id} className="p-4 text-center border-r border-slate-800/80 min-w-[150px]">
                    <div className="text-sm font-bold text-white">{court.name}</div>
                    <div className="text-[10px] text-blue-400 font-semibold">{court.surface}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {OPERATING_HOURS.map((hour) => {
                const formattedHour = hour < 10 ? `0${hour}:00` : `${hour}:00`;
                const isPeak = hour >= 18;

                return (
                  <tr key={hour} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-3 text-xs font-mono font-bold text-slate-300 sticky left-0 bg-slate-900 border-r border-slate-800 z-10">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        <span>{formattedHour}</span>
                      </div>
                      {isPeak && (
                        <span className="text-[8px] bg-blue-950 text-blue-300 px-1 rounded uppercase font-bold mt-0.5 inline-block">
                          Peak
                        </span>
                      )}
                    </td>

                    {COURTS.map((court) => {
                      const booked = isSlotBooked(court.id, hour);
                      const price = isPeak ? court.peakPricePerHour : court.pricePerHour;

                      return (
                        <td key={court.id} className="p-2 border-r border-slate-800/60 text-center">
                          {booked ? (
                            <div className="bg-slate-950 text-red-400 text-[10px] font-bold py-2.5 px-3 rounded-xl border border-red-950/60 flex items-center justify-center gap-1 cursor-not-allowed opacity-70">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                              <span>Terbooking</span>
                            </div>
                          ) : (
                            <button
                              onClick={() => onBookCell(court, hour)}
                              className="w-full bg-slate-950/80 hover:bg-blue-600 hover:text-white border border-slate-800 hover:border-blue-400 text-slate-300 text-[11px] font-bold py-2.5 px-3 rounded-xl transition-all duration-200 group shadow-sm flex flex-col items-center justify-center gap-0.5"
                            >
                              <span className="group-hover:hidden text-emerald-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                                {formatRupiah(price).replace(',00', '')}
                              </span>
                              <span className="hidden group-hover:inline text-white font-extrabold">
                                Pesan Slot +
                              </span>
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
