// Types for PKL Monitoring System

export type UserRole = 'admin' | 'guru' | 'siswa';

export interface User {
  id: string;
  nama: string;
  username: string;
  password: string;
  role: UserRole;
  tempat_pkl?: string;
  kelas?: string;
  jurusan?: string;
}

export interface Jurnal {
  id: string;
  user_id: string;
  tanggal: string;
  divisi: string;
  deskripsi: string;
  kendala: string;
  solusi: string;
  foto?: string;
  validasi_guru: 'pending' | 'validated' | 'rejected';
  komentar_guru?: string;
  created_at: string;
  updated_at: string;
}

export interface Absensi {
  id: string;
  user_id: string;
  tanggal: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpha';
  jam_masuk?: string;
  jam_pulang?: string;
  keterangan?: string;
  created_at: string;
}

export interface DashboardStats {
  totalSiswa: number;
  totalJurnalHariIni: number;
  totalAbsensiHariIni: number;
  jurnalTervalidasi: number;
  jurnalPending: number;
  kehadiranRate: number;
}

export interface LaporanBulanan {
  bulan: string;
  tahun: number;
  totalJurnal: number;
  totalHadir: number;
  totalIzin: number;
  totalSakit: number;
  totalAlpha: number;
  persentaseKehadiran: number;
}
