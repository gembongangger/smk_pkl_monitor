import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { eq, like } from 'drizzle-orm';
import { db } from '../src/db/index.js';
import { users, jurnals, absensis } from '../src/db/schema.js';

const app = new Hono();

// Enable CORS for frontend
app.use('*', cors());

// Health check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok' });
});

// ============ AUTH API ============

// Login
app.post('/api/auth/login', async (c) => {
  try {
    const body = await c.req.json();
    const { username, password } = body;
    
    if (!username || !password) {
      return c.json({ error: 'Username and password are required' }, 400);
    }
    
    const user = await db.select().from(users).where(eq(users.username, username)).get();
    
    if (!user || user.password !== password) {
      return c.json({ error: 'Invalid username or password' }, 401);
    }
    
    // Don't return password
    const { password: _, ...userWithoutPassword } = user;
    return c.json({ data: userWithoutPassword });
  } catch (error) {
    return c.json({ error: 'Login failed' }, 500);
  }
});

// ============ USERS API ============

// Get all users
app.get('/api/users', async (c) => {
  try {
    const allUsers = await db.select().from(users);
    // Remove passwords from response
    const usersWithoutPassword = allUsers.map(({ password, ...u }) => u);
    return c.json({ data: usersWithoutPassword });
  } catch (error) {
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
});

// Get user by ID
app.get('/api/users/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const user = await db.select().from(users).where(eq(users.id, id)).get();
    
    if (!user) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    const { password, ...userWithoutPassword } = user;
    return c.json({ data: userWithoutPassword });
  } catch (error) {
    return c.json({ error: 'Failed to fetch user' }, 500);
  }
});

// Get students by place
app.get('/api/students/by-place', async (c) => {
  try {
    const tempatPkl = c.req.query('tempat_pkl');
    const query = db.select().from(users).where(eq(users.role, 'siswa'));
    
    if (tempatPkl) {
      const students = await db.select().from(users)
        .where(eq(users.role, 'siswa'))
        .all();
      
      const filtered = students.filter(s => 
        s.tempatPkl?.toLowerCase().includes(tempatPkl.toLowerCase())
      );
      
      const withoutPassword = filtered.map(({ password, ...s }) => s);
      return c.json({ data: withoutPassword });
    }
    
    const students = await query.all();
    const withoutPassword = students.map(({ password, ...s }) => s);
    return c.json({ data: withoutPassword });
  } catch (error) {
    return c.json({ error: 'Failed to fetch students' }, 500);
  }
});

// Create user
app.post('/api/users', async (c) => {
  try {
    const body = await c.req.json();
    const { id, nama, username, password, role, tempatPkl, kelas, jurusan } = body;
    
    if (!nama || !username || !password || !role) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    const result = await db.insert(users).values({ 
      id, nama, username, password, role, tempatPkl, kelas, jurusan 
    }).returning();
    
    const { password: _, ...userWithoutPassword } = result[0];
    return c.json({ data: userWithoutPassword }, 201);
  } catch (error) {
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Update user
app.put('/api/users/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { nama, username, password, role, tempatPkl, kelas, jurusan } = body;
    
    const result = await db.update(users)
      .set({ nama, username, password, role, tempatPkl, kelas, jurusan })
      .where(eq(users.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    const { password: _, ...userWithoutPassword } = result[0];
    return c.json({ data: userWithoutPassword });
  } catch (error) {
    return c.json({ error: 'Failed to update user' }, 500);
  }
});

// Delete user
app.delete('/api/users/:id', async (c) => {
  try {
    const id = c.req.param('id');
    
    const result = await db.delete(users)
      .where(eq(users.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    return c.json({ message: 'User deleted successfully' });
  } catch (error) {
    return c.json({ error: 'Failed to delete user' }, 500);
  }
});

// ============ JURNALS API ============

// Get all jurnals
app.get('/api/jurnals', async (c) => {
  try {
    const allJurnals = await db.select().from(jurnals);
    return c.json({ data: allJurnals });
  } catch (error) {
    return c.json({ error: 'Failed to fetch jurnals' }, 500);
  }
});

// Get jurnal by ID
app.get('/api/jurnals/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const jurnal = await db.select().from(jurnals).where(eq(jurnals.id, id)).get();
    
    if (!jurnal) {
      return c.json({ error: 'Jurnal not found' }, 404);
    }
    
    return c.json({ data: jurnal });
  } catch (error) {
    return c.json({ error: 'Failed to fetch jurnal' }, 500);
  }
});

// Get jurnals by user ID
app.get('/api/jurnals/user/:userId', async (c) => {
  try {
    const userId = c.req.param('userId');
    const userJurnals = await db.select().from(jurnals)
      .where(eq(jurnals.userId, userId));
    
    return c.json({ data: userJurnals });
  } catch (error) {
    return c.json({ error: 'Failed to fetch jurnals' }, 500);
  }
});

// Create jurnal
app.post('/api/jurnals', async (c) => {
  try {
    const body = await c.req.json();
    const { id, userId, tanggal, divisi, deskripsi, kendala, solusi, foto } = body;
    
    if (!userId || !tanggal || !divisi || !deskripsi || !kendala || !solusi) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    const result = await db.insert(jurnals).values({ 
      id, userId, tanggal, divisi, deskripsi, kendala, solusi, foto 
    }).returning();
    
    return c.json({ data: result[0] }, 201);
  } catch (error) {
    return c.json({ error: 'Failed to create jurnal' }, 500);
  }
});

// Update jurnal
app.put('/api/jurnals/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const result = await db.update(jurnals)
      .set(body)
      .where(eq(jurnals.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'Jurnal not found' }, 404);
    }
    
    return c.json({ data: result[0] });
  } catch (error) {
    return c.json({ error: 'Failed to update jurnal' }, 500);
  }
});

// Delete jurnal
app.delete('/api/jurnals/:id', async (c) => {
  try {
    const id = c.req.param('id');
    
    const result = await db.delete(jurnals)
      .where(eq(jurnals.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'Jurnal not found' }, 404);
    }
    
    return c.json({ message: 'Jurnal deleted successfully' });
  } catch (error) {
    return c.json({ error: 'Failed to delete jurnal' }, 500);
  }
});

// Validate jurnal (for guru)
app.put('/api/jurnals/:id/validate', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { validasiGuru, komentarGuru } = body;
    
    const result = await db.update(jurnals)
      .set({ validasiGuru, komentarGuru, updatedAt: new Date().toISOString() })
      .where(eq(jurnals.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'Jurnal not found' }, 404);
    }
    
    return c.json({ data: result[0] });
  } catch (error) {
    return c.json({ error: 'Failed to validate jurnal' }, 500);
  }
});

// ============ ABSENSIS API ============

// Get all absensis
app.get('/api/absensis', async (c) => {
  try {
    const allAbsensis = await db.select().from(absensis);
    return c.json({ data: allAbsensis });
  } catch (error) {
    return c.json({ error: 'Failed to fetch absensis' }, 500);
  }
});

// Get absensi by ID
app.get('/api/absensis/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const absensi = await db.select().from(absensis).where(eq(absensis.id, id)).get();
    
    if (!absensi) {
      return c.json({ error: 'Absensi not found' }, 404);
    }
    
    return c.json({ data: absensi });
  } catch (error) {
    return c.json({ error: 'Failed to fetch absensi' }, 500);
  }
});

// Get absensi by user ID
app.get('/api/absensis/user/:userId', async (c) => {
  try {
    const userId = c.req.param('userId');
    const userAbsensis = await db.select().from(absensis)
      .where(eq(absensis.userId, userId));
    
    return c.json({ data: userAbsensis });
  } catch (error) {
    return c.json({ error: 'Failed to fetch absensis' }, 500);
  }
});

// Create absensi
app.post('/api/absensis', async (c) => {
  try {
    const body = await c.req.json();
    const { id, userId, tanggal, status, jamMasuk, jamPulang, keterangan } = body;
    
    if (!userId || !tanggal || !status) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    const result = await db.insert(absensis).values({ 
      id, userId, tanggal, status, jamMasuk, jamPulang, keterangan 
    }).returning();
    
    return c.json({ data: result[0] }, 201);
  } catch (error) {
    return c.json({ error: 'Failed to create absensi' }, 500);
  }
});

// Update absensi
app.put('/api/absensis/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const result = await db.update(absensis)
      .set(body)
      .where(eq(absensis.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'Absensi not found' }, 404);
    }
    
    return c.json({ data: result[0] });
  } catch (error) {
    return c.json({ error: 'Failed to update absensi' }, 500);
  }
});

// Delete absensi
app.delete('/api/absensis/:id', async (c) => {
  try {
    const id = c.req.param('id');
    
    const result = await db.delete(absensis)
      .where(eq(absensis.id, id))
      .returning();
    
    if (result.length === 0) {
      return c.json({ error: 'Absensi not found' }, 404);
    }
    
    return c.json({ message: 'Absensi deleted successfully' });
  } catch (error) {
    return c.json({ error: 'Failed to delete absensi' }, 500);
  }
});

// Start server
const port = 3001;
console.log(`Server is running on http://localhost:${port}`);

const server = serve({
  fetch: app.fetch,
  port,
});

// Keep the process running
process.on('SIGINT', () => {
  server.close();
  process.exit(0);
});
