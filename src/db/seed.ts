import { db } from './index.js';
import { users } from './schema.js';

const initialUsers = [
  // Admin
  {
    id: 'admin-1',
    nama: 'Administrator',
    username: 'admin.ryo',
    password: 'AdminPKL2026!',
    role: 'admin',
    tempatPkl: 'SMK RYO YUWARAJA',
  },
  // Guru
  {
    id: 'guru-1',
    nama: 'Guru Pembimbing DKV',
    username: 'guru.dkv',
    password: 'GuruPKL2026!',
    role: 'guru',
    tempatPkl: 'SMK RYO YUWARAJA',
  },
  // Siswa PKL
  {
    id: 'siswa-1',
    nama: 'ADISKA REYFANO',
    username: 'adiska.xidkv',
    password: 'PKL2026AR',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-2',
    nama: 'AGIS DANIAL SYAIFURRIDJAL',
    username: 'agis.xidkv',
    password: 'PKL2026AD',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-3',
    nama: 'AMRISH YAHYA',
    username: 'amrish.xidkv',
    password: 'PKL2026AY',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-4',
    nama: 'AURELLIA KESHENA ARSIFA',
    username: 'aurellia.xidkv',
    password: 'PKL2026AK',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-5',
    nama: 'DINA NUR AINI',
    username: 'dina.xidkv',
    password: 'PKL2026DN',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-6',
    nama: 'FARAH AULIA JASMINE',
    username: 'farah.xidkv',
    password: 'PKL2026FA',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-7',
    nama: 'MUHAMMAD MASDAFIL FAHRI',
    username: 'masdafil.xidkv',
    password: 'PKL2026MF',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-8',
    nama: 'MUHAMAD REYNO',
    username: 'reyno.xidkv',
    password: 'PKL2026MR',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-9',
    nama: 'RAISYA HAIDAR AKMAL',
    username: 'raisya.xidkv',
    password: 'PKL2026RH',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-10',
    nama: 'SEPTIAN WISNU RAJENDRA',
    username: 'septian.xidkv',
    password: 'PKL2026SW',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-11',
    nama: 'SYAFRIL MAULIDAN ZIDQI',
    username: 'syafril.xidkv',
    password: 'PKL2026SZ',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-12',
    nama: 'ZAIM NUR FADILLAH',
    username: 'zaim.xidkv',
    password: 'PKL2026ZN',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-13',
    nama: 'ZAKI ASYAKIB',
    username: 'zaki.xidkv',
    password: 'PKL2026ZA',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
  {
    id: 'siswa-14',
    nama: 'ZULFATUL MAGHFIROH',
    username: 'zulfatul.xidkv',
    password: 'PKL2026ZM',
    role: 'siswa',
    tempatPkl: 'PT RYO DIGITAL PRINTING',
    kelas: 'XI DKV',
    jurusan: 'Desain Komunikasi Visual',
  },
];

async function seed() {
  console.log('Seeding users...');
  
  // Clear existing users (optional - remove if you want to keep existing data)
  // await db.delete(users);
  
  // Insert all users
  for (const user of initialUsers) {
    try {
      await db.insert(users).values(user).onConflictDoNothing({ target: users.username });
      console.log(`✓ Inserted: ${user.username}`);
    } catch (error) {
      console.error(`✗ Failed to insert ${user.username}:`, error);
    }
  }
  
  console.log('\n✅ Seeding completed!');
}

seed().catch(console.error);
