// Siswa Page for PKL Monitoring System (Admin Only)
import { useState } from 'react';
import { getUsers, saveUsers } from '@/lib/data';
import type { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, Search, User as UserIcon } from 'lucide-react';
import { generateId } from '@/lib/utils';

export const SiswaPage = () => {
  const [users, setUsers] = useState<User[]>(getUsers());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSiswa, setEditingSiswa] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    nama: '',
    username: '',
    password: '',
    kelas: '',
    jurusan: '',
    tempat_pkl: 'PT RYO DIGITAL PRINTING',
  });

  const siswaList = users.filter((u) => u.role === 'siswa');
  const filteredSiswa = siswaList.filter((s) =>
    s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSiswa) {
      const updatedUsers = users.map((u) =>
        u.id === editingSiswa.id
          ? { ...u, ...formData }
          : u
      );
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    } else {
      const newSiswa: User = {
        id: generateId(),
        ...formData,
        role: 'siswa',
      };
      const updatedUsers = [...users, newSiswa];
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    }
    
    setIsDialogOpen(false);
    setEditingSiswa(null);
    setFormData({
      nama: '',
      username: '',
      password: '',
      kelas: '',
      jurusan: '',
      tempat_pkl: 'PT RYO DIGITAL PRINTING',
    });
  };

  const handleEdit = (siswa: User) => {
    setEditingSiswa(siswa);
    setFormData({
      nama: siswa.nama,
      username: siswa.username,
      password: '',
      kelas: siswa.kelas || '',
      jurusan: siswa.jurusan || '',
      tempat_pkl: siswa.tempat_pkl || 'PT RYO DIGITAL PRINTING',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (siswaId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus siswa ini?')) {
      const updatedUsers = users.filter((u) => u.id !== siswaId);
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#B82828]">Kelola Data Siswa</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-[#B82828] hover:bg-[#9A2020]"
              onClick={() => {
                setEditingSiswa(null);
                setFormData({
                  nama: '',
                  username: '',
                  password: '',
                  kelas: '',
                  jurusan: '',
                  tempat_pkl: 'PT RYO DIGITAL PRINTING',
                });
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Tambah Siswa
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingSiswa ? 'Edit Siswa' : 'Tambah Siswa Baru'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input
                  placeholder="Masukkan nama lengkap"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Username</Label>
                <Input
                  placeholder="Masukkan username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Password {editingSiswa && '(Kosongkan jika tidak diubah)'}</Label>
                <Input
                  type="password"
                  placeholder="Masukkan password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editingSiswa}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Kelas</Label>
                  <Input
                    placeholder="Contoh: XI DKV"
                    value={formData.kelas}
                    onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Jurusan</Label>
                  <Input
                    placeholder="Contoh: DKV"
                    value={formData.jurusan}
                    onChange={(e) => setFormData({ ...formData, jurusan: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Tempat PKL</Label>
                <Input
                  value={formData.tempat_pkl}
                  onChange={(e) => setFormData({ ...formData, tempat_pkl: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full bg-[#B82828] hover:bg-[#9A2020]">
                {editingSiswa ? 'Simpan Perubahan' : 'Tambah Siswa'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Cari siswa..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Siswa List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredSiswa.map((siswa) => (
          <Card key={siswa.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#B82828] text-white p-3 rounded-full">
                    <UserIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{siswa.nama}</h3>
                    <p className="text-sm text-gray-500">{siswa.username}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline">{siswa.kelas || '-'}</Badge>
                      <Badge variant="outline">{siswa.jurusan || '-'}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(siswa)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(siswa.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredSiswa.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              Tidak ada siswa yang ditemukan.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
