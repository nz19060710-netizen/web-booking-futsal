import React, { useState } from 'react';
import { BRANCHES } from '../data/mockData';
import { Branch } from '../types/arena';
import { MapPin, Clock, Phone, Navigation, Wifi, Car, Coffee, Lock, Flame, Tv, Building2, CheckCircle2 } from 'lucide-react';

interface LocationViewProps {
  selectedBranchId?: string;
  onSelectBranch?: (branchId: string) => void;
}

export const LocationView: React.FC<LocationViewProps> = ({
  selectedBranchId = 'jakarta',
  onSelectBranch
}) => {
  const [activeBranchId, setActiveBranchId] = useState<string>(selectedBranchId);

  const currentBranch = BRANCHES.find(b => b.id === activeBranchId) || BRANCHES[0];

  const handleBranchClick = (id: string) => {
    setActiveBranchId(id);
    if (onSelectBranch) {
      onSelectBranch(id);
    }
  };

  const facilities = [
    { title: 'Parkir Luas 24 Jam', desc: 'Area parkir mobil & motor luas dengan pengawasan CCTV 24 jam & petugas keamanan.', icon: Car },
    { title: 'Kantin & Sports Cafe', desc: 'Sedia makanan berat, snack, mi instan, kopi, serta minuman isotonik dingin.', icon: Coffee },
    { title: 'Kamar Mandi & Hot Shower', desc: 'Kamar mandi bersih ber-AC dilengkapi shower air panas steril & sabun gratis.', icon: Flame },
    { title: 'Wi-Fi & Charging Spot', desc: 'Koneksi Wi-Fi Fiber 100Mbps gratis & stasiun pengisian daya ponsel.', icon: Wifi },
    { title: 'Loker Pemain & Ruang Ganti', desc: 'Loker kunci aman untuk menyimpan tas, sepatu, dan barang berharga.', icon: Lock },
    { title: 'Tribun Penonton & Live Replay', desc: 'Tribun penonton nyaman dengan layar LED penampil skor & tayangan ulang.', icon: Tv },
  ];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-600/20 px-3 py-1 rounded-full text-xs font-bold text-blue-400 border border-blue-500/30 mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>{BRANCHES.length} Cabang Nasional Tersedia</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
            <MapPin className="w-7 h-7 text-blue-500" />
            <span>Jaringan Cabang Futsal Arena</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Pilih cabang Futsal Arena terdekat di kota Anda. Seluruh cabang didukung fasilitas standar internasional, pencahayaan LED stadium, dan layanan pemesanan online instant.
          </p>
        </div>

        {/* Branch Selector Tabs */}
        <div className="pt-2">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-2">Pilih Kota / Cabang:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {BRANCHES.map((b) => {
              const active = b.id === activeBranchId;
              return (
                <button
                  key={b.id}
                  onClick={() => handleBranchClick(b.id)}
                  className={`p-3 rounded-2xl text-left border transition-all relative flex flex-col justify-between ${
                    active
                      ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.4)] scale-[1.02]'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div>
                    <span className={`text-[10px] font-bold block ${active ? 'text-blue-200' : 'text-slate-500'}`}>
                      {b.cityName}
                    </span>
                    <span className="text-xs font-extrabold leading-tight block mt-0.5">
                      {b.name.replace('Futsal Arena ', '')}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className={`px-1.5 py-0.5 rounded font-bold ${active ? 'bg-white/20 text-white' : 'bg-slate-900 text-blue-400'}`}>
                      {b.courtsCount} Lapangan
                    </span>
                    {active && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Branch Detail & Facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Branch Details & Google Maps */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-5">
            
            <div className="flex justify-between items-start pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block">
                  {currentBranch.cityName}
                </span>
                <h3 className="text-xl font-black text-white mt-0.5">{currentBranch.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{currentBranch.description}</p>
              </div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-2.5 py-1 rounded-full text-[10px] font-extrabold shrink-0">
                {currentBranch.badge}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs">Alamat Lengkap</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">
                    {currentBranch.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs">Jam Operasional</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Setiap Hari: <span className="text-blue-400 font-bold">{currentBranch.operatingHours}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs">Telepon / WhatsApp CS</h4>
                  <p className="text-xs text-slate-300 mt-1 font-mono font-bold">
                    {currentBranch.phone}
                  </p>
                </div>
              </div>

              {/* Map Visual Preview Graphic */}
              <div className="h-44 bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center p-4 text-center group">
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.6)] animate-bounce z-10">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                
                <p className="text-xs font-bold text-white mt-2 z-10 uppercase">{currentBranch.name}</p>
                <p className="text-[10px] text-blue-400 font-mono z-10">{currentBranch.latLng}</p>
              </div>
            </div>

          </div>

          <div className="space-y-3 pt-3">
            <a
              href={currentBranch.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
            >
              <Navigation className="w-4 h-4" />
              <span>Petunjuk Arah Google Maps ({currentBranch.cityName})</span>
            </a>

            <a
              href={`https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena%20${encodeURIComponent(currentBranch.name)},%20saya%20ingin%20tanya%20mengenai%20booking`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-slate-950 hover:bg-slate-800 text-blue-400 border border-blue-500/30 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi CS WhatsApp Cabang {currentBranch.cityName}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Facilities Grid & All Branch Summary */}
        <div className="lg:col-span-7 space-y-6">
          
          <div>
            <h3 className="text-lg font-extrabold text-white">Fasilitas Standar di Setiap Cabang</h3>
            <p className="text-xs text-slate-400 mt-1">Seluruh arena kami dilengkapi sarana olahraga terintegrasi untuk kenyamanan pemain dan penonton.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 hover:border-blue-500/40 rounded-2xl p-5 transition-all duration-200 hover:bg-slate-800/50 flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/30 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-xs">{fac.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{fac.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* All Cities Cards Grid */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">Daftar Lengkap Alamat Cabang</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BRANCHES.map(branch => (
                <div
                  key={branch.id}
                  onClick={() => handleBranchClick(branch.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    branch.id === activeBranchId
                      ? 'bg-blue-950/40 border-blue-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-extrabold text-white">{branch.name}</span>
                    <span className="text-[10px] text-blue-400 font-bold">{branch.cityName}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {branch.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

