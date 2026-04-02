// Jurnal Page for PKL Monitoring System
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useJurnal } from '@/hooks/useJurnal';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Eye, CheckCircle, XCircle, Camera } from 'lucide-react';
import { formatDate, getCurrentDate, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportJurnalPDF } from '@/components/ExportPDF';

export const JurnalPage = () => {
  const { user } = useAuth();
  const { jurnals, addJurnal, updateJurnal, validateJurnal, getJurnalByUserId, getAllJurnals, canEditJurnal } = useJurnal();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingJurnal, setEditingJurnal] = useState<any>(null);
  const [viewingJurnal, setViewingJurnal] = useState<any>(null);
  const [komentar, setKomentar] = useState('');

  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');

  const [formData, setFormData] = useState({
    tanggal: getCurrentDate(),
    divisi: '',
    deskripsi: '',
    kendala: '',
    solusi: '',
    foto: '',
  });

  const myJurnals = user?.role === 'siswa' ? getJurnalByUserId(user.id) : getAllJurnals();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.role === 'siswa') {
      if (editingJurnal) {
        updateJurnal(editingJurnal.id, formData);
      } else {
        addJurnal({ ...formData, user_id: user.id });
      }
    }
    setIsDialogOpen(false);
    setEditingJurnal(null);
    setFormData({
      tanggal: getCurrentDate(),
      divisi: '',
      deskripsi: '',
      kendala: '',
      solusi: '',
      foto: '',
    });
  };

  const handleEdit = (jurnal: any) => {
    setEditingJurnal(jurnal);
    setFormData({
      tanggal: jurnal.tanggal,
      divisi: jurnal.divisi,
      deskripsi: jurnal.deskripsi,
      kendala: jurnal.kendala || '',
      solusi: jurnal.solusi || '',
      foto: jurnal.foto || '',
    });
    setIsDialogOpen(true);
  };

  const handleValidate = (jurnalId: string, status: 'validated' | 'rejected') => {
    validateJurnal(jurnalId, status, komentar);
    setKomentar('');
    setViewingJurnal(null);
  };

  const handleExport = () => {
    if (user?.role === 'siswa') {
      exportJurnalPDF({ jurnals: myJurnals, siswa: user });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#B82828]">Jurnal Harian PKL</h2>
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
          {user?.role === 'siswa' && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#B82828] hover:bg-[#9A2020]" onClick={() => {
                  setEditingJurnal(null);
                  setFormData({
                    tanggal: getCurrentDate(),
                    divisi: '',
                    deskripsi: '',
                    kendala: '',
                    solusi: '',
                    foto: '',
                  });
                }}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Jurnal
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingJurnal ? 'Edit Jurnal' : 'Tambah Jurnal Baru'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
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
                      <Label>Divisi / Bagian</Label>
                      <Input
                        placeholder="Contoh: Desain Grafis"
                        value={formData.divisi}
                        onChange={(e) => setFormData({ ...formData, divisi: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Deskripsi Pekerjaan</Label>
                    <Textarea
                      placeholder="Jelaskan pekerjaan yang dilakukan..."
                      value={formData.deskripsi}
                      onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Kendala (Opsional)</Label>
                    <Textarea
                      placeholder="Jelaskan kendala yang dihadapi..."
                      value={formData.kendala}
                      onChange={(e) => setFormData({ ...formData, kendala: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Solusi (Opsional)</Label>
                    <Textarea
                      placeholder="Jelaskan solusi yang diterapkan..."
                      value={formData.solusi}
                      onChange={(e) => setFormData({ ...formData, solusi: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-[#B82828] hover:bg-[#9A2020]">
                    {editingJurnal ? 'Simpan Perubahan' : 'Simpan Jurnal'}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Jurnal List */}
      <div className="space-y-4">
        {myJurnals.map((jurnal) => {
          const siswa = siswaList.find((s) => s.id === jurnal.user_id);
          const editable = user?.role === 'siswa' && canEditJurnal(jurnal);
          
          return (
            <Card key={jurnal.id}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {user?.role !== 'siswa' && (
                        <span className="font-semibold">{siswa?.nama}</span>
                      )}
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-600">{formatDate(jurnal.tanggal)}</span>
                      <Badge className={getStatusColor(jurnal.validasi_guru)}>
                        {getStatusLabel(jurnal.validasi_guru)}
                      </Badge>
                    </div>
                    <p className="font-medium text-[#B82828]">{jurnal.divisi}</p>
                    <p className="text-gray-700 mt-2">{jurnal.deskripsi}</p>
                    {jurnal.kendala && (
                      <p className="text-sm text-gray-500 mt-2">
                        <span className="font-medium">Kendala:</span> {jurnal.kendala}
                      </p>
                    )}
                    {jurnal.solusi && (
                      <p className="text-sm text-gray-500 mt-1">
                        <span className="font-medium">Solusi:</span> {jurnal.solusi}
                      </p>
                    )}
                    {jurnal.komentar_guru && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <span className="font-medium">Komentar Guru:</span> {jurnal.komentar_guru}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setViewingJurnal(jurnal)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(jurnal)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {myJurnals.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              Belum ada jurnal. {user?.role === 'siswa' && 'Silakan tambah jurnal baru.'}
            </CardContent>
          </Card>
        )}
      </div>

      {/* View/Validate Dialog for Guru/Admin */}
      <Dialog open={!!viewingJurnal} onOpenChange={() => setViewingJurnal(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Jurnal</DialogTitle>
          </DialogHeader>
          {viewingJurnal && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="font-semibold">
                  {siswaList.find((s) => s.id === viewingJurnal.user_id)?.nama}
                </span>
                <span className="text-gray-500">•</span>
                <span>{formatDate(viewingJurnal.tanggal)}</span>
              </div>
              <p className="font-medium text-[#B82828]">{viewingJurnal.divisi}</p>
              <p>{viewingJurnal.deskripsi}</p>
              {viewingJurnal.kendala && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Kendala:</span> {viewingJurnal.kendala}
                </p>
              )}
              {viewingJurnal.solusi && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Solusi:</span> {viewingJurnal.solusi}
                </p>
              )}
              
              {(user?.role === 'guru' || user?.role === 'admin') && viewingJurnal.validasi_guru === 'pending' && (
                <div className="space-y-3 pt-4 border-t">
                  <Label>Komentar</Label>
                  <Textarea
                    placeholder="Berikan komentar atau saran..."
                    value={komentar}
                    onChange={(e) => setKomentar(e.target.value)}
                  />
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => handleValidate(viewingJurnal.id, 'validated')}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Validasi
                    </Button>
                    <Button
                      onClick={() => handleValidate(viewingJurnal.id, 'rejected')}
                      variant="destructive"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Tolak
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
