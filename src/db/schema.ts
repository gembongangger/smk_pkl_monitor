import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// Users table for PKL Monitoring System
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  nama: text('nama').notNull(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(),
  role: text('role', { enum: ['admin', 'guru', 'siswa'] }).notNull(),
  tempatPkl: text('tempat_pkl'),
  kelas: text('kelas'),
  jurusan: text('jurusan'),
  createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP'),
});

// Jurnal table
export const jurnals = sqliteTable('jurnals', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  tanggal: text('tanggal').notNull(),
  divisi: text('divisi').notNull(),
  deskripsi: text('deskripsi').notNull(),
  kendala: text('kendala').notNull(),
  solusi: text('solusi').notNull(),
  foto: text('foto'),
  validasiGuru: text('validasi_guru', { enum: ['pending', 'validated', 'rejected'] }).notNull().default('pending'),
  komentarGuru: text('komentar_guru'),
  createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP'),
  updatedAt: text('updated_at').notNull().default('CURRENT_TIMESTAMP'),
});

// Absensi table
export const absensis = sqliteTable('absensis', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  tanggal: text('tanggal').notNull(),
  status: text('status', { enum: ['hadir', 'izin', 'sakit', 'alpha'] }).notNull(),
  jamMasuk: text('jam_masuk'),
  jamPulang: text('jam_pulang'),
  keterangan: text('keterangan'),
  createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP'),
});
