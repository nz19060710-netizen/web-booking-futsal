import React from 'react';
import { Court } from '../types/arena';
import { formatRupiah } from '../data/mockData';
import { CheckCircle2, ShieldAlert, Sparkles, Trophy } from 'lucide-react';

interface CourtCardProps {
  court: Court;
  selectedDate: string;
  onSelectCourt: (court: Court) => void;
  isCourtAvailableSlot: boolean;
}

export const CourtCard: React.FC<CourtCardProps> = ({
  court,
  selectedDate,
  onSelectCourt,
  isCourtAvailableSlot
}) => {
  return (
    <div
      className={`group relative bg-slate-900 border rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between ${
        court.isPopular
          ? 'border-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.2)] bg-slate-900/90'
          : 'border-slate-800 hover:border-blue-500/60 hover:bg-slate-800/60 shadow-lg'
      }`}
    >
      <div>
        {/* Court Preview Header / Canvas Box */}
        <div className={`h-48 w-full bg-gradient-to-br ${court.gradient} rounded-xl mb-5 relative overflow-hidden flex flex-col justify-between p-4 border border-white/10 group-hover:border-blue-400/40 transition-colors`}>
          
          {/* Decorative SVG/CSS Pitch Line Pattern */}
          <div 
            className={`absolute inset-0 opacity-20 pointer-events-none ${
              court.pattern === 'radial'
                ? 'bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:20px_20px]'
                : court.pattern === 'linear'
                ? 'bg-[linear-gradient(45deg,_white_1px,_transparent_1px)] bg-[size:15px_15px]'
                : 'bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:30px_30px]'
            }`}
          />

          {/* Pitch lines background overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-32 h-32 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-full h-[1px] bg-white"></div>
            </div>
          </div>

          {/* Top Badges */}
          <div className="flex justify-between items-start z-10">
            <div className="flex flex-col gap-1">
              <div className="bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/50 text-[11px] font-bold text-slate-200 flex items-center gap-1.5 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>{court.category}</span>
              </div>
              {court.branchName && (
                <div className="bg-blue-950/80 backdrop-blur-md px-2 py-0.5 rounded border border-blue-500/40 text-[10px] font-extrabold text-blue-300 w-fit">
                  📍 Cabang {court.branchName}
                </div>
              )}
            </div>

            {court.isPopular && (
              <div className="bg-blue-500/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-blue-300 border border-blue-400/40 tracking-wider flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-blue-400 animate-pulse" />
                <span>PALING POPULER</span>
              </div>
            )}
          </div>

          {/* Bottom Badge Surface Tag */}
          <div className="z-10 flex items-center justify-between">
            <div className={`${court.badgeBg} text-white px-3 py-1 rounded-lg text-xs font-bold tracking-wide shadow-md`}>
              {court.badge}
            </div>
            <div className="text-[10px] text-slate-300 bg-slate-950/60 px-2 py-0.5 rounded border border-white/10 font-mono">
              STANDAR FIFA
            </div>
          </div>
        </div>

        {/* Info Header */}
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {court.name}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {court.surfaceLabel}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Mulai dari</p>
            <p className="text-blue-400 font-extrabold text-lg leading-none mt-0.5">
              {formatRupiah(court.pricePerHour).replace(',00', '')}
              <span className="text-[10px] text-slate-400 font-normal">/jam</span>
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
          {court.description}
        </p>

        {/* Specifications list */}
        <div className="space-y-1.5 mb-6 bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
          {court.specifications.slice(0, 2).map((spec, i) => (
            <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span className="truncate">{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Primary Action Trigger */}
      <button
        onClick={() => onSelectCourt(court)}
        className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
          court.isPopular
            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)] hover:shadow-[0_6px_25px_rgba(37,99,235,0.6)]'
            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_4px_15px_rgba(37,99,235,0.25)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)]'
        }`}
      >
        <span>Pesan Sekarang</span>
      </button>
    </div>
  );
};
