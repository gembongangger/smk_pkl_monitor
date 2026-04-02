// Absensi Page for PKL Monitoring System
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAbsensi } from '@/hooks/useAbsensi';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Clock, Calendar } from 'lucide-react';
import { formatDate, getCurrentDate, getCurrentTime, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportAbsensiPDF } from '@/components/ExportPDF';

export const AbsensiPage = () => {
  const { user } = useAuth();
  const { absensis, addAbsensi, updateAbsensi, getAbsensiByUserId, getAllAbsensis } = useAbsensi();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAbsensi, setEditingAbsensi] = useState<any>(null);

  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');

  const [formData, setFormData] = useState({
    tanggal: getCurrentDate(),
    status: 'hadir' as const,
    jam_masuk: getCurrentTime(),
    jam_pulang: '',
    keterangan: '',
  });

  const myAbsensis = user?.role === 'siswa' ? getAbsensiByUserId(user.id) : getAllAbsensis();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.role === 'siswa') {
      if (editingAbsensi) {
        updateAbsensi(editingAbsensi.id, formData);
      } else {
        addAbsensi({ ...formData, user_id: user.id });
      }
    }
    setIsDialogOpen(false);
    setEditingAbsensi(null);
    setFormData({
      tanggal: getCurrentDate(),
      status: 'hadir',
      jam_masuk: getCurrentTime(),
      jam_pulang: '',
      keterangan: '',
    });
  };

  const handleEdit = (absensi: any) => {
    setEditingAbsensi(absensi);
    setFormData({
      tanggal: absensi.tanggal,
      status: absensi.status,
      jam_masuk: absensi.jam_masuk || '',
      jam_pulang: absensi.jam_pulang || '',
      keterangan: absensi.keterangan || '',
    });
    setIsDialogOpen(true);
  };

  const handleExport = () => {
    if (user?.role === 'siswa') {
      exportAbsensiPDF({ absensis: myAbsensis, siswa: user });
    }
  };

  const todayAbsensi = user?.role === 'siswa' 
    ? myAbsensis.find((a) => a.tanggal === getCurrentDate())
    : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#B82828]">Absensi Harian PKL</h2>
        <div className="flex space-x-2">
          {user?.role === 'siswa' && (
            <Button
              onClick={handleExport}
              variant="outline"
              className="text-[#B82828] border-[#B82828]"
            >
              Export PDF
            </Button>
          )}
          {user?.role === 'siswa' && !todayAbsensi && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#B82828] hover:bg-[#9A2020]" onClick={() => {
                  setEditingAbsensi(null);
                  setFormData({
                    tanggal: getCurrentDate(),
                    status: 'hadir',
                    jam_masuk: getCurrentTime(),
                    jam_pulang: '',
                    keterangan: '',
                  });
                }}>
                  <Plus className="h-4 w-4 mr-2" />
                  Input Absensi
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingAbsensi ? 'Edit Absensi' : 'Input Absensi'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Tanggal</Label>
                    <Input
                      type="date"
                      value={formData.tanggal}
                      onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hadir">Hadir</SelectItem>
                        <SelectItem value="izin">Izin</SelectItem>
                        <SelectItem value="sakit">Sakit</SelectItem>
                        <SelectItem value="alpha">Alpha</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.status === 'hadir' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Jam Masuk</Label>
                        <Input
                          type="time"
                          value={formData.jam_masuk}
                          onChange={(e) => setFormData({ ...formData, jam_masuk: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Jam Pulang</Label>
                        <Input
                          type="time"
                          value={formData.jam_pulang}
                          onChange={(e) => setFormData({ ...formData, jam_pulang: e.target.value })}
                        />
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label>Keterangan (Opsional)</Label>
                    <Input
                      placeholder="Tambahkan keterangan..."
                      value={formData.keterangan}
                      onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-[#B82828] hover:bg-[#9A2020]">
                    {editingAbsensi ? 'Simpan Perubahan' : 'Simpan Absensi'}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Today's Status Card for Siswa */}
      {user?.role === 'siswa' && todayAbsensi && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Status Hari Ini</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge className={getStatusColor(todayAbsensi.status)}>
                    {getStatusLabel(todayAbsensi.status)}
                  </Badge>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-700">
                    {todayAbsensi.jam_masuk || '-'} - {todayAbsensi.jam_pulang || '-'}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleEdit(todayAbsensi)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Absensi List */}
      <div className="space-y-4">
        {myAbsensis.map((absensi) => {
          const siswa = siswaList.find((s) => s.id === absensi.user_id);
          
          return (
            <Card key={absensi.id}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {user?.role !== 'siswa' && (
                        <span className="font-semibold">{siswa?.nama}</span>
                      )}
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-600">{formatDate(absensi.tanggal)}</span>
                      <Badge className={getStatusColor(absensi.status)}>
                        {getStatusLabel(absensi.status)}
                      </Badge>
                    </div>
                    {absensi.status === 'hadir' && (
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Masuk: {absensi.jam_masuk || '-'}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Pulang: {absensi.jam_pulang || '-'}
                        </span>
                      </div>
                    )}
                    {absensi.keterangan && (
                      <p className="text-sm text-gray-500 mt-2">
                        <span className="font-medium">Keterangan:</span> {absensi.keterangan}
                      </p>
                    )}
                  </div>
                  {user?.role === 'siswa' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(absensi)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {myAbsensis.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              Belum ada data absensi. {user?.role === 'siswa' && 'Silakan input absensi.'}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
