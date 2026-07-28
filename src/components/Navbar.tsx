import React, { useState } from 'react';
import { Calendar, MapPin, Users, Ticket, Phone, Menu, X, Shield, Sparkles, UserCheck, LogOut, History } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'schedule' | 'sparring' | 'location' | 'lookup' | 'history';
  setActiveTab: (tab: 'home' | 'schedule' | 'sparring' | 'location' | 'lookup' | 'history') => void;
  availableCount: number;
  onOpenLookup: () => void;
  currentUser?: { name: string; email: string } | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  availableCount,
  onOpenLookup,
  currentUser,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Sparkles },
    { id: 'schedule', label: 'Jadwal', icon: Calendar },
    { id: 'sparring', label: 'Cari Sparring', icon: Users },
    { id: 'history', label: 'Riwayat Pesanan', icon: History },
    { id: 'location', label: 'Lokasi & Fasilitas', icon: MapPin },
  ] as const;

  const handleNavClick = (tab: 'home' | 'schedule' | 'sparring' | 'location' | 'lookup' | 'history') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#020617]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-4 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-6 h-8 border-2 border-white rounded-sm relative flex items-center justify-center">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white"></div>
                <div className="w-2 h-2 rounded-full border border-white"></div>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white leading-none">
                FUTSAL<span className="text-blue-500">ARENA</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-blue-400 font-semibold tracking-widest uppercase mt-1">
                Booking Premium Jakarta
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 pb-1 transition-all ${
                    isActive
                      ? 'text-blue-400 border-b-2 border-blue-500 font-semibold'
                      : 'text-slate-300 hover:text-blue-400 border-b-2 border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 opacity-80" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              onClick={onOpenLookup}
              className={`flex items-center gap-2 pb-1 transition-all ${
                activeTab === 'lookup'
                  ? 'text-blue-400 border-b-2 border-blue-500 font-semibold'
                  : 'text-slate-300 hover:text-blue-400 border-b-2 border-transparent'
              }`}
            >
              <Ticket className="w-4 h-4 opacity-80" />
              <span>Cek Booking</span>
            </button>

            {/* Live Available Pill */}
            <div className="bg-blue-600/20 px-3.5 py-1.5 rounded-full border border-blue-500/30 flex items-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-blue-100">
                {availableCount} Tersedia
              </span>
            </div>
          </nav>

          {/* Action Buttons & User Badge */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="hidden lg:flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-extrabold">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400 leading-tight">{currentUser.email}</p>
                </div>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    title="Keluar"
                    className="ml-1 p-1 text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            <a
              href="https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena,%20saya%20ingin%20tanya%20mengenai%20booking%20lapangan"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-blue-400 px-4 py-2 rounded-xl border border-blue-500/30 text-xs font-bold transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white bg-slate-900 rounded-xl border border-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 px-4 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          
          {currentUser && (
            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-extrabold">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400">{currentUser.email}</p>
                </div>
              </div>
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="bg-red-950/60 text-red-400 hover:bg-red-900/60 px-2.5 py-1 rounded-lg text-xs font-bold border border-red-800/40 flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="bg-blue-600/20 px-3 py-1.5 rounded-full border border-blue-500/30 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-blue-100">
                {availableCount} Lapangan Tersedia
              </span>
            </div>
            <button
              onClick={onOpenLookup}
              className="text-xs text-blue-400 font-semibold flex items-center gap-1.5 bg-blue-950/60 px-3 py-1.5 rounded-lg border border-blue-500/20"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Cek Tiket</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Admin%20Futsal%20Arena"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 py-3 rounded-xl border border-blue-500/40 text-sm font-bold text-center"
          >
            <Phone className="w-4 h-4" />
            <span>Chat Admin WhatsApp (+62 812 3456 7890)</span>
          </a>
        </div>
      )}
    </header>
  );
};

