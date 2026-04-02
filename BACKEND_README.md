# Backend Setup - Drizzle ORM + SQLite

Backend untuk **PKL Monitoring System** menggunakan Drizzle ORM + SQLite.

## Struktur Project

```
├── src/
│   └── db/
│       ├── schema.ts      # Database schema (tables: users, jurnals, absensis)
│       ├── index.ts       # Database connection
│       ├── migrate.ts     # Migration script
│       └── seed.ts        # Seed data (16 users awal)
├── server/
│   └── index.ts           # Backend server (Hono)
├── drizzle/               # Migration files
├── sqlite.db              # SQLite database file
└── drizzle.config.ts      # Drizzle configuration
```

## Commands

```bash
# Jalankan frontend Vite
npm run dev

# Jalankan backend server (port 3001)
npm run server

# Generate migration baru setelah perubahan schema
npm run db:generate

# Jalankan migration
npm run db:migrate

# Seed data users awal
npm run db:seed

# Buka Drizzle Studio (GUI untuk database)
npm run db:studio
```

## Database Schema

### Users Table
```sql
- id (text, PK)
- nama (text)
- username (text, unique)
- password (text)
- role (text: admin|guru|siswa)
- tempat_pkl (text)
- kelas (text)
- jurusan (text)
- created_at (text)
```

### Jurnals Table
```sql
- id (text, PK)
- user_id (text, FK -> users)
- tanggal (text)
- divisi (text)
- deskripsi (text)
- kendala (text)
- solusi (text)
- foto (text)
- validasi_guru (text: pending|validated|rejected)
- komentar_guru (text)
- created_at (text)
- updated_at (text)
```

### Absensis Table
```sql
- id (text, PK)
- user_id (text, FK -> users)
- tanggal (text)
- status (text: hadir|izin|sakit|alpha)
- jam_masuk (text)
- jam_pulang (text)
- keterangan (text)
- created_at (text)
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login dengan username & password |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| GET | `/api/students/by-place?tempat_pkl=...` | Get students by PKL place |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Jurnals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jurnals` | Get all jurnals |
| GET | `/api/jurnals/:id` | Get jurnal by ID |
| GET | `/api/jurnals/user/:userId` | Get jurnals by user ID |
| POST | `/api/jurnals` | Create new jurnal |
| PUT | `/api/jurnals/:id` | Update jurnal |
| DELETE | `/api/jurnals/:id` | Delete jurnal |
| PUT | `/api/jurnals/:id/validate` | Validate jurnal (guru) |

### Absensis
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/absensis` | Get all absensis |
| GET | `/api/absensis/:id` | Get absensi by ID |
| GET | `/api/absensis/user/:userId` | Get absensis by user ID |
| POST | `/api/absensis` | Create new absensi |
| PUT | `/api/absensis/:id` | Update absensi |
| DELETE | `/api/absensis/:id` | Delete absensi |

## Contoh Penggunaan dari Frontend

```typescript
import { authApi, usersApi, jurnalsApi, absensisApi } from './lib/api';

// Login
const user = await authApi.login('adiska.xidkv', 'PKL2026AR');

// Get all students
const students = await usersApi.getByPlace('PT RYO DIGITAL PRINTING');

// Create jurnal
const jurnal = await jurnalsApi.create({
  id: `jurnal-${Date.now()}`,
  userId: user.id,
  tanggal: '2026-04-02',
  divisi: 'Design',
  deskripsi: 'Membuat desain banner',
  kendala: 'Tidak ada',
  solusi: '-',
});

// Create absensi
const absensi = await absensisApi.create({
  id: `absen-${Date.now()}`,
  userId: user.id,
  tanggal: '2026-04-02',
  status: 'hadir',
  jamMasuk: '07:00',
});

// Validate jurnal (guru)
await jurnalsApi.validate(jurnalId, 'validated', 'Bagus!');
```

## Default Users (Seed Data)

**Admin:**
- username: `admin.ryo` | password: `AdminPKL2026!`

**Guru:**
- username: `guru.dkv` | password: `GuruPKL2026!`

**Siswa (14 students):**
- username: `adiska.xidkv` | password: `PKL2026AR`
- username: `agis.xidkv` | password: `PKL2026AD`
- username: `amrish.xidkv` | password: `PKL2026AY`
- ... dan lainnya (lihat `src/db/seed.ts`)

## Menambahkan Table Baru

1. Edit `src/db/schema.ts` dan tambahkan table baru:

```typescript
export const products = sqliteTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  price: integer('price').notNull(),
});
```

2. Generate migration:

```bash
npm run db:generate
```

3. Jalankan migration:

```bash
npm run db:migrate
```

4. Tambahkan API endpoints di `server/index.ts`

## Tech Stack

- **Database**: SQLite (embedded)
- **ORM**: Drizzle ORM
- **Backend**: Hono (lightweight HTTP framework)
- **Runtime**: Node.js dengan tsx (TypeScript execution)
