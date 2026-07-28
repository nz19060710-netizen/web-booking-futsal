import React, { useState } from 'react';
import { SparringPost } from '../types/arena';
import { Users, Plus, Phone, Trophy, Calendar, MapPin, Search, Filter, ShieldCheck, X, CheckCircle } from 'lucide-react';

interface SparringViewProps {
  sparringPosts: SparringPost[];
  onCreatePost: (post: SparringPost) => void;
}

export const SparringView: React.FC<SparringViewProps> = ({
  sparringPosts,
  onCreatePost
}) => {
  const [filterSkill, setFilterSkill] = useState<string>('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [teamName, setTeamName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [courtName, setCourtName] = useState('Lapangan 01 (Pro Vinyl)');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('19:00 - 21:00 WIB');
  const [skillLevel, setSkillLevel] = useState<'Pemula' | 'Medium' | 'Semi-Pro' | 'Pro'>('Medium');
  const [notes, setNotes] = useState('');

  const filteredPosts = filterSkill === 'Semua' 
    ? sparringPosts 
    : sparringPosts.filter(p => p.skillLevel === filterSkill);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !contactPhone) {
      alert('Mohon lengkapi Nama Tim dan Nomor WhatsApp');
      return;
    }

    const newPost: SparringPost = {
      id: 'post-' + Date.now(),
      teamName: teamName.trim(),
      contactName: contactName.trim() || teamName.trim(),
      contactPhone: contactPhone.trim(),
      courtName,
      date,
      timeSlot,
      skillLevel,
      notes: notes.trim() || 'Mencari lawan tanding persahabatan, patungan lapangan.',
      status: 'Open',
      createdAt: new Date().toISOString()
    };

    onCreatePost(newPost);
    setIsModalOpen(false);
    
    // Reset
    setTeamName('');
    setContactPhone('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 border border-blue-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_0_40px_rgba(37,99,235,0.15)] relative overflow-hidden">
        <div className="z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-blue-600/30 px-3 py-1 rounded-full text-xs font-bold text-blue-300 border border-blue-400/30 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Futsal Matchmaking & Sparring Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Cari Lawan Sparring & Tanding Persahabatan
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Tim kamu kekurangan lawan main? Atau punya jam booking tapi butuh tim sparring? Posting tantangan kamu di sini atau terima tantangan tim lain!
          </p>
        </div>

        <div className="z-10 w-full md:w-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-2xl font-bold text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Buat Tantangan Sparring</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-bold text-slate-300">Level Skill:</span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-bold">
          {['Semua', 'Pemula', 'Medium', 'Semi-Pro', 'Pro'].map((skill) => (
            <button
              key={skill}
              onClick={() => setFilterSkill(skill)}
              className={`px-4 py-2 rounded-xl transition-all ${
                filterSkill === skill
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Sparring Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:bg-slate-800/40 shadow-lg group"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/40 rounded-xl flex items-center justify-center font-black text-blue-400 text-sm">
                    {post.teamName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-base group-hover:text-blue-400 transition-colors">
                      {post.teamName}
                    </h3>
                    <p className="text-[11px] text-slate-400">Capt. {post.contactName}</p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border ${
                  post.skillLevel === 'Pro' ? 'bg-purple-950/80 text-purple-300 border-purple-500/40' :
                  post.skillLevel === 'Semi-Pro' ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40' :
                  post.skillLevel === 'Medium' ? 'bg-blue-950/80 text-blue-300 border-blue-500/40' :
                  'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                }`}>
                  Level {post.skillLevel}
                </span>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-2 mb-4 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="font-semibold">{post.courtName}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{post.date} • {post.timeSlot}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 mb-5">
                "{post.notes}"
              </p>
            </div>

            <a
              href={`https://wa.me/${post.contactPhone.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(post.contactName)}%20dari%20${encodeURIComponent(post.teamName)},%20saya%20tertarik%20untuk%20sparring%20futsal%20pada%20tanggal%20${post.date}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_15px_rgba(37,99,235,0.3)]"
            >
              <Phone className="w-4 h-4" />
              <span>Tantang / Hubungi WhatsApp</span>
            </a>
          </div>
        ))}
      </div>

      {/* Modal Posting Sparring Baru */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-lg text-white">Posting Tantangan Sparring Baru</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-950 border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Nama Tim *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Garuda FC"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Nama Kontak / Kapten</label>
                  <input
                    type="text"
                    placeholder="Contoh: Coach Budi"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">No. WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Level Skill Tim</label>
                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Pemula">Pemula (Main Santai)</option>
                    <option value="Medium">Medium (Latihan Regular)</option>
                    <option value="Semi-Pro">Semi-Pro (Persiapan Turnamen)</option>
                    <option value="Pro">Pro (Kompetitif High Level)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Pilihan Lapangan</label>
                  <select
                    value={courtName}
                    onChange={(e) => setCourtName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Lapangan 01 (Pro Vinyl)">Lapangan 01 (Pro Vinyl)</option>
                    <option value="Lapangan 02 (Rumput Sintetis)">Lapangan 02 (Rumput Sintetis)</option>
                    <option value="Lapangan 03 (Parquet Classic)">Lapangan 03 (Parquet Classic)</option>
                    <option value="Lapangan 04 (Interlock VIP)">Lapangan 04 (Interlock VIP)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Tanggal</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Jam Main</label>
                  <input
                    type="text"
                    placeholder="Contoh: 19:00 - 21:00 WIB"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Catatan Tambahan / Syarat Match</label>
                <textarea
                  rows={2}
                  placeholder="Contoh: Split bill 50:50, sudah termasuk sewa wasit dan rompi tim."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all shadow-[0_4px_20px_rgba(37,99,235,0.4)]"
                >
                  Publish Tantangan Sparring
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
