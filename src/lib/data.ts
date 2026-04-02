// Initial data for PKL Monitoring System
import type { User, Jurnal, Absensi } from '@/types';

// Initial users data
export const initialUsers: User[] = [
  // Admin
  {
    id: 'admin-1',
    nama: 'Administrator',
    username: 'admin.ryo',
    password: 'AdminPKL2026!',
    role: 'admin',
    tempat_pkl: 'SMK RYO YUWARAJA'
  },
  // Guru
  {
    id: 'guru-1',
    nama: 'Guru Pembimbing DKV',
    username: 'guru.dkv',
    password: 'GuruPKL2026!',
    role: 'guru',
    tempat_pkl: 'SMK RYO YUWARAJA'
  },
  // Siswa PKL
  {
    id: 'siswa-1',
    nama: 'ADISKA REYFANO',
    username: 'adiska.xidkv',
    password: 'PKL2026AR',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-2',
    nama: 'AGIS DANIAL SYAIFURRIDJAL',
    username: 'agis.xidkv',
    password: 'PKL2026AD',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-3',
    nama: 'AMRISH YAHYA',
    username: 'amrish.xidkv',
    password: 'PKL2026AY',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-4',
    nama: 'AURELLIA KESHENA ARSIFA',
    username: 'aurellia.xidkv',
    password: 'PKL2026AK',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-5',
    nama: 'DINA NUR AINI',
    username: 'dina.xidkv',
    password: 'PKL2026DN',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-6',
    nama: 'FARAH AULIA JASMINE',
    username: 'farah.xidkv',
    password: 'PKL2026FA',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-7',
    nama: 'MUHAMMAD MASDAFIL FAHRI',
    username: 'masdafil.xidkv',
    password: 'PKL2026MF',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-8',
    nama: 'MUHAMAD REYNO',
    username: 'reyno.xidkv',
    password: 'PKL2026MR',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-9',
    nama: 'RAISYA HAIDAR AKMAL',
    username: 'raisya.xidkv',
    password: 'PKL2026RH',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-10',
    nama: 'SEPTIAN WISNU RAJENDRA',
    username: 'septian.xidkv',
    password: 'PKL2026SW',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-11',
    nama: 'SYAFRIL MAULIDAN ZIDQI',
    username: 'syafril.xidkv',
    password: 'PKL2026SZ',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-12',
    nama: 'ZAIM NUR FADILLAH',
    username: 'zaim.xidkv',
    password: 'PKL2026ZN',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-13',
    nama: 'ZAKI ASYAKIB',
    username: 'zaki.xidkv',
    password: 'PKL2026ZA',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  },
  {
    id: 'siswa-14',
    nama: 'ZULFATUL MAGHFIROH',
    username: 'zulfatul.xidkv',
    password: 'PKL2026ZM',
    role: 'siswa',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual'
  }
];

// Initialize localStorage with default data
export const initializeData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem('jurnals')) {
    localStorage.setItem('jurnals', JSON.stringify([]));
  }
  if (!localStorage.getItem('absensis')) {
    localStorage.setItem('absensis', JSON.stringify([]));
  }
};

// Get data from localStorage
export const getUsers = (): User[] => {
  const data = localStorage.getItem('users');
  return data ? JSON.parse(data) : [];
};

export const getJurnals = (): Jurnal[] => {
  const data = localStorage.getItem('jurnals');
  return data ? JSON.parse(data) : [];
};

export const getAbsensis = (): Absensi[] => {
  const data = localStorage.getItem('absensis');
  return data ? JSON.parse(data) : [];
};

// Save data to localStorage
export const saveUsers = (users: User[]) => {
  localStorage.setItem('users', JSON.stringify(users));
};

export const saveJurnals = (jurnals: Jurnal[]) => {
  localStorage.setItem('jurnals', JSON.stringify(jurnals));
};

export const saveAbsensis = (absensis: Absensi[]) => {
  localStorage.setItem('absensis', JSON.stringify(absensis));
};
