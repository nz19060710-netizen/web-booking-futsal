import React, { useState } from 'react';
import { Shield, Sparkles, Mail, Lock, User, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';

interface AuthScreenProps {
  onLoginSuccess: (user: { name: string; email: string }) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister && !name.trim()) {
      alert('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!email.trim() || !password.trim()) {
      alert('Mohon isi email dan kata sandi.');
      return;
    }

    const userName = name.trim() || email.split('@')[0];
    onLoginSuccess({
      name: userName,
      email: email.trim()
    });
  };

  const handleQuickDemoLogin = () => {
    onLoginSuccess({
      name: 'Rian Hidayat',
      email: 'rian.hidayat@example.com'
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex items-center justify-center p-4 font-sans relative overflow-hidden selection:bg-blue-600 selection:text-white">
      
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(37,99,235,0.15)] relative z-10 backdrop-blur-xl">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.5)] mx-auto mb-4 group hover:scale-105 transition-transform duration-300">
            <div className="w-8 h-10 border-2 border-white rounded-sm relative flex items-center justify-center">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white"></div>
              <div className="w-2.5 h-2.5 rounded-full border border-white"></div>
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-black tracking-tighter text-white">
            FUTSAL<span className="text-blue-500">ARENA</span>
          </h1>
          <p className="text-xs text-blue-400 font-semibold tracking-widest uppercase mt-1">
            {isRegister ? 'Pendaftaran Akun Baru' : 'Masuk ke Akun Anda'}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="grid grid-cols-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 mb-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => setIsRegister(true)}
            className={`py-2.5 rounded-xl transition-all ${
              isRegister
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Daftar Akun
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(false)}
            className={`py-2.5 rounded-xl transition-all ${
              !isRegister
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Masuk
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Nama Field (Shown on Register) */}
          {isRegister && (
            <div>
              <label className="block text-slate-300 font-bold mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span>Nama Lengkap *</span>
              </label>
              <input
                type="text"
                required={isRegister}
                placeholder="Masukkan nama lengkap Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-slate-300 font-bold mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>Alamat Email *</span>
            </label>
            <input
              type="email"
              required
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-slate-300 font-bold mb-1.5 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              <span>Kata Sandi (Min. 6 Karakter) *</span>
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-800 bg-slate-950 text-blue-600 focus:ring-blue-500"
              />
              <span>Ingat Saya</span>
            </label>
            {!isRegister && (
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Instruksi reset kata sandi telah dikirim ke email Anda.'); }} className="text-blue-400 hover:underline">
                Lupa kata sandi?
              </a>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_25px_rgba(37,99,235,0.4)] mt-4"
          >
            <span>{isRegister ? 'Daftar & Masuk ke Beranda' : 'Masuk ke Akun'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Login Option */}
        <div className="mt-6 pt-5 border-t border-slate-800 text-center space-y-3">
          <p className="text-[11px] text-slate-400">Atau masuk cepat untuk mencoba aplikasi:</p>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full bg-slate-950 hover:bg-slate-800 text-blue-400 border border-blue-500/30 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masuk Demo (Rian Hidayat)</span>
          </button>
        </div>

        {/* Guarantee Footer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
          <span>Sistem Keamanan & Enkripsi Data Futsal Arena</span>
        </div>

      </div>
    </div>
  );
};
