import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CourtCard } from './components/CourtCard';
import { ScheduleGrid } from './components/ScheduleGrid';
import { MemberBanner } from './components/MemberBanner';
import { BookingModal } from './components/BookingModal';
import { MatrixScheduleView } from './components/MatrixScheduleView';
import { SparringView } from './components/SparringView';
import { LocationView } from './components/LocationView';
import { BookingLookupModal } from './components/BookingLookupModal';
import { AuthScreen } from './components/AuthScreen';
import { BookingHistoryView } from './components/BookingHistoryView';
import { COURTS, INITIAL_SPARRING_POSTS, BRANCHES } from './data/mockData';
import { Court, Booking, SparringPost } from './types/arena';
import { Sparkles, Calendar, Search, Filter, ShieldCheck, Trophy, Phone, CheckCircle2, MapPin, Building2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'schedule' | 'sparring' | 'location' | 'lookup' | 'history'>('home');
  const [selectedBranchId, setSelectedBranchId] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedSurfaceFilter, setSelectedSurfaceFilter] = useState<string>('Semua');

  // User auth state
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const savedUser = localStorage.getItem('futsal_arena_user');
      if (savedUser) return JSON.parse(savedUser);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  const handleLoginSuccess = (user: { name: string; email: string }) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('futsal_arena_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('futsal_arena_user');
    } catch (e) {
      console.error(e);
    }
  };
  
  // Selected court & hours for active schedule widget
  const [selectedCourt, setSelectedCourt] = useState<Court>(COURTS[1]); // Default to popular court 02
  const [selectedHours, setSelectedHours] = useState<number[]>([19, 20]); // Default 19:00 - 21:00

  // Bookings list (with localStorage persistence)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('futsal_arena_bookings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    // Default initial mock booking
    return [
      {
        id: 'booking-init-1',
        bookingCode: 'FA-20260727-8921',
        courtId: 'court-02',
        courtName: 'Lapangan 02',
        date: new Date().toISOString().split('T')[0],
        selectedHours: [21, 22],
        customerName: 'Budi Santoso',
        customerPhone: '081234567890',
        teamName: 'Garuda FC',
        selectedEquipment: [],
        totalAmount: 360000,
        downPayment: 180000,
        paymentStatus: 'DP 50%',
        paymentMethod: 'QRIS',
        createdAt: new Date().toISOString()
      }
    ];
  });

  // Sparring Posts list (with localStorage persistence)
  const [sparringPosts, setSparringPosts] = useState<SparringPost[]>(() => {
    try {
      const saved = localStorage.getItem('futsal_arena_sparring');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_SPARRING_POSTS;
  });

  // Modal controls
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalCourt, setModalCourt] = useState<Court | null>(null);
  const [modalHours, setModalHours] = useState<number[]>([]);
  const [isLookupModalOpen, setIsLookupModalOpen] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('futsal_arena_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error(e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('futsal_arena_sparring', JSON.stringify(sparringPosts));
    } catch (e) {
      console.error(e);
    }
  }, [sparringPosts]);

  // Handlers
  const handleToggleHour = (hour: number) => {
    if (selectedHours.includes(hour)) {
      if (selectedHours.length > 1) {
        setSelectedHours(selectedHours.filter(h => h !== hour).sort((a, b) => a - b));
      }
    } else {
      setSelectedHours([...selectedHours, hour].sort((a, b) => a - b));
    }
  };

  const handleOpenCourtBooking = (court: Court, customHours?: number[]) => {
    setModalCourt(court);
    setModalHours(customHours || selectedHours);
    setIsBookingModalOpen(true);
  };

  const handleSaveBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const handleUpdateBooking = (updatedBooking: Booking) => {
    setBookings(prev => prev.map(b => b.id === updatedBooking.id ? updatedBooking : b));
  };

  const handleDeleteBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  const handleCreateSparringPost = (newPost: SparringPost) => {
    setSparringPosts(prev => [newPost, ...prev]);
  };

  const filteredCourts = COURTS.filter(c => {
    const matchesBranch = selectedBranchId === 'all' || c.branchId === selectedBranchId;
    const matchesSurface = selectedSurfaceFilter === 'Semua' || c.surface === selectedSurfaceFilter || c.category === selectedSurfaceFilter;
    return matchesBranch && matchesSurface;
  });

  // If user is not logged in, show AuthScreen first!
  if (!currentUser) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        availableCount={COURTS.length}
        onOpenLookup={() => setIsLookupModalOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <>
            {/* Hero Heading Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-2 border-b border-slate-800/80">
              <div>
                <div className="inline-flex items-center gap-2 bg-blue-600/20 px-3 py-1 rounded-full text-xs font-bold text-blue-400 border border-blue-500/30 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sistem Booking Online Real-Time</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Pilih Lapangan Favoritmu
                </h2>
                <p className="text-sm text-slate-400 max-w-2xl mt-2 leading-relaxed">
                  Nikmati pengalaman bermain futsal terbaik dengan fasilitas standar internasional. Booking instan, main tenang.
                </p>
              </div>

              {/* Surface Category Filters & Date Selector */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs font-bold overflow-x-auto w-full sm:w-auto">
                  {['Semua', 'PRO VINYL', 'RUMPUT SINTETIS', 'PARQUET CLASSIC', 'INTERLOCK VIP'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setSelectedSurfaceFilter(filter)}
                      className={`px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                        selectedSurfaceFilter === filter
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-bold px-3 py-2.5 rounded-xl focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Branch / Cabang Selection Bar */}
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="text-xs font-bold text-white">Cabang Lokasi:</span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none text-xs font-bold">
                <button
                  onClick={() => setSelectedBranchId('all')}
                  className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap border ${
                    selectedBranchId === 'all'
                      ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  Semua Cabang
                </button>
                {BRANCHES.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBranchId(b.id)}
                    className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap border ${
                      selectedBranchId === b.id
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {b.cityName}
                  </button>
                ))}
              </div>
            </div>

            {/* Courts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCourts.map((court) => (
                <CourtCard
                  key={court.id}
                  court={court}
                  selectedDate={selectedDate}
                  onSelectCourt={(c) => {
                    setSelectedCourt(c);
                    handleOpenCourtBooking(c);
                  }}
                  isCourtAvailableSlot={true}
                />
              ))}
            </div>

            {/* Schedule & Availability Grid + Member Info Sidebar (Exact 12-col layout from Immersive UI template) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
              
              {/* col-span-8: Interactive Hour Slot Picker */}
              <div className="lg:col-span-8">
                <ScheduleGrid
                  selectedCourt={selectedCourt}
                  selectedDate={selectedDate}
                  selectedHours={selectedHours}
                  onToggleHour={handleToggleHour}
                  bookings={bookings}
                  onProceedToBooking={() => handleOpenCourtBooking(selectedCourt, selectedHours)}
                />
              </div>

              {/* col-span-4: Information & Member Banner */}
              <div className="lg:col-span-4 flex flex-col">
                <MemberBanner />
              </div>

            </div>
          </>
        )}

        {/* JADWAL MATRIX VIEW */}
        {activeTab === 'schedule' && (
          <MatrixScheduleView
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            bookings={bookings}
            onBookCell={(court, hour) => handleOpenCourtBooking(court, [hour])}
          />
        )}

        {/* CARI SPARRING VIEW */}
        {activeTab === 'sparring' && (
          <SparringView
            sparringPosts={sparringPosts}
            onCreatePost={handleCreateSparringPost}
          />
        )}

        {/* LOKASI VIEW */}
        {activeTab === 'location' && (
          <LocationView
            selectedBranchId={selectedBranchId === 'all' ? 'jakarta' : selectedBranchId}
            onSelectBranch={(id) => setSelectedBranchId(id)}
          />
        )}

        {/* RIWAYAT PEMESANAN VIEW */}
        {activeTab === 'history' && (
          <BookingHistoryView
            bookings={bookings}
            onUpdateBooking={handleUpdateBooking}
            onDeleteBooking={handleDeleteBooking}
            onOpenNewBooking={() => setActiveTab('schedule')}
          />
        )}

      </main>

      {/* Booking Drawer / Modal */}
      {isBookingModalOpen && modalCourt && (
        <BookingModal
          court={modalCourt}
          selectedDate={selectedDate}
          selectedHours={modalHours}
          onClose={() => setIsBookingModalOpen(false)}
          onSaveBooking={handleSaveBooking}
          existingBookings={bookings}
        />
      )}

      {/* Ticket Lookup Modal */}
      {isLookupModalOpen && (
        <BookingLookupModal
          onClose={() => setIsLookupModalOpen(false)}
          bookings={bookings}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 mt-16 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-md">
              FA
            </div>
            <div>
              <p className="font-extrabold text-white text-sm">FUTSAL ARENA JAKARTA</p>
              <p className="text-[11px] text-slate-400">Pusat Lapangan Futsal Premium & Sparring Hub</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <span>© 2026 FUTSAL ARENA. All Rights Reserved.</span>
            <button onClick={() => setIsLookupModalOpen(true)} className="hover:text-blue-400">Cek Tiket</button>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
              Admin WhatsApp
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
