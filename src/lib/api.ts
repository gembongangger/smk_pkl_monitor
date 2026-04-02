const API_BASE_URL = 'http://localhost:3001/api';

export type UserRole = 'admin' | 'guru' | 'siswa';

export interface User {
  id: string;
  nama: string;
  username: string;
  role: UserRole;
  tempatPkl?: string;
  kelas?: string;
  jurusan?: string;
}

export interface Jurnal {
  id: string;
  userId: string;
  tanggal: string;
  divisi: string;
  deskripsi: string;
  kendala: string;
  solusi: string;
  foto?: string;
  validasiGuru: 'pending' | 'validated' | 'rejected';
  komentarGuru?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Absensi {
  id: string;
  userId: string;
  tanggal: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpha';
  jamMasuk?: string;
  jamPulang?: string;
  keterangan?: string;
  createdAt: string;
}

// Auth API
export const authApi = {
  login: async (username: string, password: string): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data.data;
  },
};

// Users API
export const usersApi = {
  getAll: async (): Promise<User[]> => {
    const res = await fetch(`${API_BASE_URL}/users`);
    const data = await res.json();
    return data.data;
  },

  getById: async (id: string): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/users/${id}`);
    const data = await res.json();
    return data.data;
  },

  getByPlace: async (tempatPkl: string): Promise<User[]> => {
    const res = await fetch(`${API_BASE_URL}/students/by-place?tempat_pkl=${encodeURIComponent(tempatPkl)}`);
    const data = await res.json();
    return data.data;
  },

  create: async (user: Partial<User> & { password: string }): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    const data = await res.json();
    return data.data;
  },

  update: async (id: string, user: Partial<User> & { password?: string }): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
    });
  },
};

// Jurnals API
export const jurnalsApi = {
  getAll: async (): Promise<Jurnal[]> => {
    const res = await fetch(`${API_BASE_URL}/jurnals`);
    const data = await res.json();
    return data.data;
  },

  getById: async (id: string): Promise<Jurnal> => {
    const res = await fetch(`${API_BASE_URL}/jurnals/${id}`);
    const data = await res.json();
    return data.data;
  },

  getByUserId: async (userId: string): Promise<Jurnal[]> => {
    const res = await fetch(`${API_BASE_URL}/jurnals/user/${userId}`);
    const data = await res.json();
    return data.data;
  },

  create: async (jurnal: Partial<Jurnal>): Promise<Jurnal> => {
    const res = await fetch(`${API_BASE_URL}/jurnals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jurnal),
    });
    const data = await res.json();
    return data.data;
  },

  update: async (id: string, jurnal: Partial<Jurnal>): Promise<Jurnal> => {
    const res = await fetch(`${API_BASE_URL}/jurnals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jurnal),
    });
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await fetch(`${API_BASE_URL}/jurnals/${id}`, {
      method: 'DELETE',
    });
  },

  validate: async (id: string, validasiGuru: 'validated' | 'rejected', komentarGuru?: string): Promise<Jurnal> => {
    const res = await fetch(`${API_BASE_URL}/jurnals/${id}/validate`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ validasiGuru, komentarGuru }),
    });
    const data = await res.json();
    return data.data;
  },
};

// Absensis API
export const absensisApi = {
  getAll: async (): Promise<Absensi[]> => {
    const res = await fetch(`${API_BASE_URL}/absensis`);
    const data = await res.json();
    return data.data;
  },

  getById: async (id: string): Promise<Absensi> => {
    const res = await fetch(`${API_BASE_URL}/absensis/${id}`);
    const data = await res.json();
    return data.data;
  },

  getByUserId: async (userId: string): Promise<Absensi[]> => {
    const res = await fetch(`${API_BASE_URL}/absensis/user/${userId}`);
    const data = await res.json();
    return data.data;
  },

  create: async (absensi: Partial<Absensi>): Promise<Absensi> => {
    const res = await fetch(`${API_BASE_URL}/absensis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(absensi),
    });
    const data = await res.json();
    return data.data;
  },

  update: async (id: string, absensi: Partial<Absensi>): Promise<Absensi> => {
    const res = await fetch(`${API_BASE_URL}/absensis/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(absensi),
    });
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await fetch(`${API_BASE_URL}/absensis/${id}`, {
      method: 'DELETE',
    });
  },
};
