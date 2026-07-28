import React from 'react';
import { Phone, Award, ShieldCheck, Gift, Clock, Sparkles } from 'lucide-react';

interface MemberBannerProps {
  onJoinMember?: () => void;
}

export const MemberBanner: React.FC<MemberBannerProps> = ({ onJoinMember }) => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-2xl p-6 flex flex-col justify-between shadow-[0_10px_30px_rgba(37,99,235,0.25)] border border-blue-400/30 text-white relative overflow-hidden">
      
      {/* Decorative background glow */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-300" />
            <h4 className="font-extrabold text-lg tracking-tight">Informasi Booking & Member</h4>
          </div>
          <span className="bg-white/20 backdrop-blur-md text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider text-blue-100">
            PRO VIP
          </span>
        </div>

        <ul className="text-xs space-y-3 opacity-95">
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            <span><strong>Diskon 20%</strong> khusus Member Pro & Langganan Bulanan</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            <span><strong>Gratis Air Mineral</strong> & Rompi Latihan setiap sesi</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            <span><strong>Reschedule Mudah</strong> min. 24 jam sebelum kickoff</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            <span><strong>Parkir Luas</strong> & Kamar Mandi AC + Hot Shower</span>
          </li>
        </ul>
      </div>

      <div className="mt-6 space-y-3">
        {/* Contact box */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wider font-bold opacity-80 mb-0.5">
              Hubungi Admin WhatsApp
            </p>
            <p className="text-base sm:text-lg font-mono font-bold tracking-tight">
              +62 812 3456 7890
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena,%20saya%20tertarik%20dengan%20keanggotaan%20Member%20Pro"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-900 hover:bg-slate-100 px-3 py-2 rounded-lg text-xs font-black transition-colors shadow-sm"
          >
            Chat
          </a>
        </div>
      </div>
    </div>
  );
};
