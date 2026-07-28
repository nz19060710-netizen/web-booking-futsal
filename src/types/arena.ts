export type SurfaceType = 'PRO VINYL' | 'RUMPUT SINTETIS' | 'PARQUET CLASSIC' | 'INTERLOCK VIP';

export interface Branch {
  id: string;
  name: string;
  cityName: string;
  address: string;
  phone: string;
  operatingHours: string;
  latLng: string;
  googleMapsUrl: string;
  courtsCount: number;
  badge: string;
  description: string;
}

export interface Court {
  id: string;
  branchId: string;
  name: string;
  surface: SurfaceType;
  category: 'Indoor' | 'Outdoor';
  surfaceLabel: string;
  pricePerHour: number;
  peakPricePerHour: number;
  badge: string;
  badgeBg: string;
  isPopular?: boolean;
  gradient: string;
  pattern: 'radial' | 'linear' | 'mesh';
  description: string;
  specifications: string[];
}

export interface Equipment {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
}

export interface Booking {
  id: string;
  bookingCode: string;
  branchId?: string;
  branchName?: string;
  courtId: string;
  courtName: string;
  date: string; // YYYY-MM-DD
  selectedHours: number[]; // e.g. [19, 20]
  customerName: string;
  customerPhone: string;
  teamName: string;
  selectedEquipment: { equipmentId: string; quantity: number; price: number }[];
  totalAmount: number;
  downPayment: number;
  paymentStatus: 'DP 50%' | 'Lunas' | 'Menunggu Konfirmasi';
  paymentMethod: 'QRIS' | 'Transfer BCA' | 'Transfer Mandiri' | 'E-Wallet' | 'Tunai / Cash';
  createdAt: string;
  notes?: string;
}

export interface SparringPost {
  id: string;
  branchId?: string;
  branchName?: string;
  teamName: string;
  contactName: string;
  contactPhone: string;
  courtName: string;
  date: string;
  timeSlot: string;
  skillLevel: 'Pemula' | 'Medium' | 'Semi-Pro' | 'Pro';
  notes: string;
  status: 'Open' | 'Matched';
  createdAt: string;
}
