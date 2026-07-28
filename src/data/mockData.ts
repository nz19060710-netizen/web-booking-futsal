import { Court, Equipment, SparringPost, Branch } from '../types/arena';

export const BRANCHES: Branch[] = [
  {
    id: 'jakarta',
    name: 'Futsal Arena Tebet',
    cityName: 'Jakarta Selatan',
    address: 'Jl. Tebet Raya No. 88, Tebet Barat, Jakarta Selatan, DKI Jakarta 12810 (Dekat Stasiun Tebet)',
    phone: '0812-3456-7890',
    operatingHours: '08:00 - 24:00 WIB',
    latLng: 'Lat: -6.2254, Long: 106.8522',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Tebet+Jakarta',
    courtsCount: 4,
    badge: 'HQ / Pusat',
    description: 'Cabang Utama di Jakarta dengan 4 lapangan standar internasional, AC VIP room, dan tribun penonton.'
  },
  {
    id: 'bandung',
    name: 'Futsal Arena Dago',
    cityName: 'Bandung',
    address: 'Jl. Ir. H. Juanda (Dago) No. 142, Coblong, Kota Bandung, Jawa Barat 40135',
    phone: '0813-8899-7711',
    operatingHours: '08:00 - 24:00 WIB',
    latLng: 'Lat: -6.8851, Long: 107.6142',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Dago+Bandung',
    courtsCount: 4,
    badge: 'Cabang Bandung',
    description: 'Suasana sejuk Dago dengan rumput sintetis monofilament tebal dan pencahayaan LED stadium anti-glare.'
  },
  {
    id: 'bangka-belitung',
    name: 'Futsal Arena Pangkalpinang',
    cityName: 'Bangka Belitung',
    address: 'Jl. Soekarno Hatta No. 45, Semabung Baru, Kota Pangkalpinang, Kep. Bangka Belitung 33147',
    phone: '0821-7788-9900',
    operatingHours: '08:00 - 23:00 WIB',
    latLng: 'Lat: -2.1287, Long: 106.1132',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Pangkalpinang+Bangka',
    courtsCount: 3,
    badge: 'Cabang Bangka Belitung',
    description: 'Arena futsal modern pertama di Bangka Belitung dengan lantai Interlock elastis dan kantin sports cafe.'
  },
  {
    id: 'jogja',
    name: 'Futsal Arena Kaliurang',
    cityName: 'Yogyakarta',
    address: 'Jl. Kaliurang Km 7.5, Caturtunggal, Depok, Kabupaten Sleman, DI Yogyakarta 55281',
    phone: '0852-9900-1122',
    operatingHours: '08:00 - 24:00 WIB',
    latLng: 'Lat: -7.7421, Long: 110.3842',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Kaliurang+Jogja',
    courtsCount: 4,
    badge: 'Cabang Jogja',
    description: 'Lokasi strategis dekat kampus Jogja dengan harga terjangkau, kantin lengkap, dan fasilitas shower air panas.'
  },
  {
    id: 'surabaya',
    name: 'Futsal Arena Gubeng',
    cityName: 'Surabaya',
    address: 'Jl. Raya Gubeng No. 62, Gubeng, Kota Surabaya, Jawa Timur 60281',
    phone: '0831-2233-4455',
    operatingHours: '08:00 - 24:00 WIB',
    latLng: 'Lat: -7.2753, Long: 112.7538',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Gubeng+Surabaya',
    courtsCount: 4,
    badge: 'Cabang Surabaya',
    description: 'Fasilitas futsal indoor ber-AC terbesar di Surabaya Pusat dengan permukaan Pro Vinyl impor.'
  },
  {
    id: 'bali',
    name: 'Futsal Arena Sunset Road',
    cityName: 'Bali',
    address: 'Jl. Sunset Road No. 99, Kuta, Kabupaten Badung, Bali 80361',
    phone: '0878-6655-4433',
    operatingHours: '08:00 - 24:00 WITA',
    latLng: 'Lat: -8.7032, Long: 115.1764',
    googleMapsUrl: 'https://maps.google.com/?q=Futsal+Arena+Sunset+Road+Bali',
    courtsCount: 3,
    badge: 'Cabang Bali',
    description: 'Arena futsal bergaya resort di Sunset Road Bali dengan lounge terbuka dan bar minuman segar.'
  }
];

export const COURTS: Court[] = [
  // --- JAKARTA COURTS ---
  {
    id: 'court-01',
    branchId: 'jakarta',
    name: 'Lapangan 01 (Pro Vinyl)',
    surface: 'PRO VINYL',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Matras Pro',
    pricePerHour: 150000,
    peakPricePerHour: 180000,
    badge: 'PRO VINYL',
    badgeBg: 'bg-blue-600',
    gradient: 'from-blue-900 to-slate-900',
    pattern: 'radial',
    description: 'Matras Vinyl standar Futsal Internasional dengan peredam benturan maksimal. Cocok untuk permainan cepat.',
    specifications: ['Standar Internasional FIFA 25m x 15m', 'Lampu LED Stadium 500 Lux', 'Jaring Pengaman High Density', 'Bench Pemain & Official']
  },
  {
    id: 'court-02',
    branchId: 'jakarta',
    name: 'Lapangan 02 (Rumput Sintetis)',
    surface: 'RUMPUT SINTETIS',
    category: 'Outdoor',
    surfaceLabel: 'Outdoor • Premium Turf',
    pricePerHour: 180000,
    peakPricePerHour: 210000,
    badge: 'RUMPUT SINTETIS',
    badgeBg: 'bg-indigo-500',
    isPopular: true,
    gradient: 'from-blue-800 to-indigo-900',
    pattern: 'linear',
    description: 'Rumput sintetis Monofilament 5cm empuk dan nyaman untuk kontrol bola maksimal.',
    specifications: ['Rumput Monofilament Non-Infill 5cm', 'Sistem Drainase Anti Genangan', 'Atap Canopy High Clearance', 'Tribun Penonton Custom']
  },
  {
    id: 'court-03',
    branchId: 'jakarta',
    name: 'Lapangan 03 (Parquet)',
    surface: 'PARQUET CLASSIC',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Kayu Jati',
    pricePerHour: 140000,
    peakPricePerHour: 170000,
    badge: 'PARQUET CLASSIC',
    badgeBg: 'bg-slate-600',
    gradient: 'from-slate-800 to-blue-900',
    pattern: 'radial',
    description: 'Lantai kayu Parquet Jati Asli yang memberikan cengkraman sepatu optimal dan pantulan presisi.',
    specifications: ['Lantai Parket Kayu Jati Solid 20mm', 'Sistem Shock Absorber Underlay', 'Pencahayaan Anti-Glare Soft Light', 'Scoring Board Digital']
  },
  {
    id: 'court-04',
    branchId: 'jakarta',
    name: 'Lapangan 04 VIP (AC)',
    surface: 'INTERLOCK VIP',
    category: 'Indoor',
    surfaceLabel: 'Indoor AC • Interlock VIP',
    pricePerHour: 200000,
    peakPricePerHour: 240000,
    badge: 'INTERLOCK VIP',
    badgeBg: 'bg-emerald-600',
    gradient: 'from-emerald-900 to-slate-900',
    pattern: 'mesh',
    description: 'Lapangan VIP ber-AC penuh dengan modul Interlock Pro polypropylene dan lounge eksklusif.',
    specifications: ['Interlocking Tile Anti-Slip Pro', 'Ruang AC Full Indoor System', 'Lounge Pemain VIP & Live Camera Replay', 'Kamar Mandi AC Private & Hot Shower']
  },

  // --- BANDUNG COURTS ---
  {
    id: 'court-bdg-01',
    branchId: 'bandung',
    name: 'Lapangan Dago 01',
    surface: 'RUMPUT SINTETIS',
    category: 'Outdoor',
    surfaceLabel: 'Outdoor • Dago Turf',
    pricePerHour: 160000,
    peakPricePerHour: 190000,
    badge: 'RUMPUT SINTETIS',
    badgeBg: 'bg-indigo-500',
    isPopular: true,
    gradient: 'from-blue-900 to-indigo-900',
    pattern: 'linear',
    description: 'Lapangan rumput sintetis di alam terbuka Dago yang sejuk dan asri.',
    specifications: ['Rumput Sintetis Monofilament 5cm', 'Lampu LED Stadium Night Vision', 'Kantin Cafe Dago', 'Loker Kunci Gratis']
  },
  {
    id: 'court-bdg-02',
    branchId: 'bandung',
    name: 'Lapangan Dago 02',
    surface: 'PRO VINYL',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Matras Pro',
    pricePerHour: 150000,
    peakPricePerHour: 180000,
    badge: 'PRO VINYL',
    badgeBg: 'bg-blue-600',
    gradient: 'from-blue-900 to-slate-900',
    pattern: 'radial',
    description: 'Matras vinyl impor kualitas turnamen daerah Jawa Barat.',
    specifications: ['Matras Vinyl FIFA Standard 25x15m', 'Digital Scoreboard LED', 'Tribun Penonton 100 Kursi', 'Hot Shower Bathroom']
  },

  // --- BANGKA BELITUNG COURTS ---
  {
    id: 'court-babel-01',
    branchId: 'bangka-belitung',
    name: 'Lapangan Bangka 01',
    surface: 'INTERLOCK VIP',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Interlock Tile',
    pricePerHour: 130000,
    peakPricePerHour: 160000,
    badge: 'INTERLOCK VIP',
    badgeBg: 'bg-emerald-600',
    isPopular: true,
    gradient: 'from-emerald-900 to-slate-900',
    pattern: 'mesh',
    description: 'Lantai Interlock moderen anti-slip favorit pemain lokal Pangkalpinang.',
    specifications: ['Modul Interlock Polypropylene', 'Sirkulasi Kipas Exhaust Raksasa', 'Sports Cafe Minuman Dingin', 'Free Parking Area']
  },
  {
    id: 'court-babel-02',
    branchId: 'bangka-belitung',
    name: 'Lapangan Bangka 02',
    surface: 'RUMPUT SINTETIS',
    category: 'Outdoor',
    surfaceLabel: 'Outdoor • Synthetic Turf',
    pricePerHour: 120000,
    peakPricePerHour: 150000,
    badge: 'RUMPUT SINTETIS',
    badgeBg: 'bg-indigo-500',
    gradient: 'from-blue-900 to-indigo-900',
    pattern: 'linear',
    description: 'Rumput sintetis empuk dengan pencahayaan terang untuk main malam.',
    specifications: ['Rumput Sintetis 5cm', 'Penerangan LED 400 Lux', 'Sewa Sepatu & Rompi', 'Sound System Musik']
  },

  // --- JOGJA COURTS ---
  {
    id: 'court-jogja-01',
    branchId: 'jogja',
    name: 'Lapangan Kaliurang 01',
    surface: 'PARQUET CLASSIC',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Kayu Jati',
    pricePerHour: 120000,
    peakPricePerHour: 150000,
    badge: 'PARQUET CLASSIC',
    badgeBg: 'bg-slate-600',
    isPopular: true,
    gradient: 'from-slate-800 to-blue-900',
    pattern: 'radial',
    description: 'Lantai Parquet klasik kayu pilihan favorit mahasiswa Sleman & Jogja.',
    specifications: ['Lantai Kayu Jati Solid', 'Akses Wifi 100Mbps Gratis', 'Kantin Angkringan & Kopi', 'Ruang Ganti Bersih']
  },
  {
    id: 'court-jogja-02',
    branchId: 'jogja',
    name: 'Lapangan Kaliurang 02',
    surface: 'PRO VINYL',
    category: 'Indoor',
    surfaceLabel: 'Indoor • Matras Pro',
    pricePerHour: 130000,
    peakPricePerHour: 160000,
    badge: 'PRO VINYL',
    badgeBg: 'bg-blue-600',
    gradient: 'from-blue-900 to-slate-900',
    pattern: 'radial',
    description: 'Lantai vinyl berstandar kompetisi antar kampus Yogyakarta.',
    specifications: ['Vinyl Matras Standard Pro', 'Papan Skor Digital', 'Loker Mahasiswa', 'Musholla Bersih']
  },

  // --- SURABAYA COURTS ---
  {
    id: 'court-sby-01',
    branchId: 'surabaya',
    name: 'Lapangan Gubeng 01 VIP',
    surface: 'INTERLOCK VIP',
    category: 'Indoor',
    surfaceLabel: 'Indoor AC • Interlock VIP',
    pricePerHour: 180000,
    peakPricePerHour: 220000,
    badge: 'INTERLOCK VIP',
    badgeBg: 'bg-emerald-600',
    isPopular: true,
    gradient: 'from-emerald-900 to-slate-900',
    pattern: 'mesh',
    description: 'Lapangan Futsal AC Sejuk di Gubeng Surabaya untuk liga malam.',
    specifications: ['Full AC Indoor Arena', 'Lounge Sofa VIP', 'Live TV Match Recording', 'Shower Air Panas Steril']
  },

  // --- BALI COURTS ---
  {
    id: 'court-bali-01',
    branchId: 'bali',
    name: 'Lapangan Sunset 01',
    surface: 'RUMPUT SINTETIS',
    category: 'Outdoor',
    surfaceLabel: 'Outdoor • Sunset Turf',
    pricePerHour: 170000,
    peakPricePerHour: 210000,
    badge: 'RUMPUT SINTETIS',
    badgeBg: 'bg-indigo-500',
    isPopular: true,
    gradient: 'from-blue-900 to-indigo-900',
    pattern: 'linear',
    description: 'Lapangan futsal bernuansa resort kuta dengan lounge outdoor.',
    specifications: ['Monofilament Synthetic Turf', 'Resort Style Lounge Bar', 'Locker & Shower VIP', 'Tropical Cold Juice Bar']
  }
];

export const EQUIPMENTS: Equipment[] = [
  { id: 'eq-rompi', name: 'Rompi Tim (1 Set / 5 pcs)', price: 20000, unit: 'set/jam', description: 'Rompi bernapas warna neon kontras untuk membedakan tim.' },
  { id: 'eq-bola', name: 'Bola Futsal Standar FIFA', price: 15000, unit: 'pcs/jam', description: 'Bola futsal empuk low-rebound spesifikasi pertandingan resmi.' },
  { id: 'eq-sepatu', name: 'Sewa Sepatu Futsal (Size 39-44)', price: 25000, unit: 'pasang/jam', description: 'Sepatu futsal grip tinggi bersih higienis steril.' },
  { id: 'eq-wasit', name: 'Jasa Wasit Resmi PSSI', price: 75000, unit: 'match', description: 'Wasit berlisensi untuk memimpin pertandingan ketat/turnamen.' },
  { id: 'eq-air', name: 'Karton Air Mineral (24 Botol)', price: 45000, unit: 'dus', description: 'Air mineral dingin 600ml untuk seluruh anggota tim.' }
];

export const INITIAL_SPARRING_POSTS: SparringPost[] = [
  {
    id: 'sparring-01',
    branchId: 'jakarta',
    branchName: 'Futsal Arena Tebet (Jakarta)',
    teamName: 'Garuda FC',
    contactName: 'Coach Budi',
    contactPhone: '081234567890',
    courtName: 'Lapangan 02 (Rumput Sintetis)',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '20:00 - 22:00 WIB',
    skillLevel: 'Medium',
    notes: 'Mencari lawan seimbang untuk tanding persahabatan di Tebet. Sistem patungan (50:50).',
    status: 'Open',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sparring-02',
    branchId: 'bandung',
    branchName: 'Futsal Arena Dago (Bandung)',
    teamName: 'Pasundan FC',
    contactName: 'Capt Rendy',
    contactPhone: '081987654321',
    courtName: 'Lapangan Dago 01 (Rumput Sintetis)',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: '19:00 - 21:00 WIB',
    skillLevel: 'Semi-Pro',
    notes: 'Sparring ramah di Dago Bandung. Wasit sudah disediakan.',
    status: 'Open',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sparring-03',
    branchId: 'bangka-belitung',
    branchName: 'Futsal Arena Pangkalpinang (Bangka Belitung)',
    teamName: 'Laskar Pelangi FC',
    contactName: 'Rizal',
    contactPhone: '082188990011',
    courtName: 'Lapangan Bangka 01 (Interlock VIP)',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: '20:00 - 22:00 WIB',
    skillLevel: 'Medium',
    notes: 'Sparring persahabatan tim instansi Pangkalpinang.',
    status: 'Open',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sparring-04',
    branchId: 'jogja',
    branchName: 'Futsal Arena Kaliurang (Yogyakarta)',
    teamName: 'UGM Student FC',
    contactName: 'Andi',
    contactPhone: '085711223344',
    courtName: 'Lapangan Kaliurang 01 (Parquet)',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    timeSlot: '16:00 - 18:00 WIB',
    skillLevel: 'Pemula',
    notes: 'Main santai buat keringetan sepulang kuliah di Jogja. Siapapun boleh join!',
    status: 'Open',
    createdAt: new Date().toISOString()
  }
];

// Operating hours array from 08:00 to 23:00 (16 slots)
export const OPERATING_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount).replace('Rp', 'Rp ');
}

export function generateBookingCode(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `FA-${dateStr}-${randomNum}`;
}
