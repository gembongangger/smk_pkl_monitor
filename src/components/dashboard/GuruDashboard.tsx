// Guru Dashboard Component
import { useAuth } from '@/hooks/useAuth';
import { useJurnal } from '@/hooks/useJurnal';
import { useAbsensi } from '@/hooks/useAbsensi';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, BookOpen, CheckCircle, AlertCircle, CalendarCheck } from 'lucide-react';
import { formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportRekapExcel } from '@/components/ExportExcel';

export const GuruDashboard = () => {
  const { getAllJurnals } = useJurnal();
  const { getAllAbsensis } = useAbsensi();
  
  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');
  const allJurnals = getAllJurnals();
  const allAbsensis = getAllAbsensis();

  const stats = {
    totalSiswa: siswaList.length,
    totalJurnal: allJurnals.length,
    pendingJurnal: allJurnals.filter((j) => j.validasi_guru === 'pending').length,
    validatedJurnal: allJurnals.filter((j) => j.validasi_guru === 'validated').length,
    totalAbsensi: allAbsensis.length,
  };

  const pendingJurnals = allJurnals.filter((j) => j.validasi_guru === 'pending').slice(0, 5);

  const handleExportRekap = () => {
    exportRekapExcel({ users, jurnals: allJurnals, absensis: allAbsensis });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#B82828] to-[#D44040] rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Selamat Datang, {users.find(u => u.role === 'guru')?.nama}!</h2>
        <p className="opacity-90">
          Pantau perkembangan siswa PKL di PT RYO DIGITAL PRINTING.
          Validasi jurnal dan monitoring kehadiran siswa.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Siswa PKL</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.totalSiswa}</div>
              <Users className="h-8 w-8 text-[#B82828]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Jurnal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.totalJurnal}</div>
              <BookOpen className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Menunggu Validasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-yellow-600">{stats.pendingJurnal}</div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Tervalidasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-green-600">{stats.validatedJurnal}</div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi Cepat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={handleExportRekap}
              className="bg-[#B82828] hover:bg-[#9A2020]"
            >
              Export Rekap Excel
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pending Validations */}
      <Card>
        <CardHeader>
          <CardTitle>Jurnal Menunggu Validasi</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingJurnals.length > 0 ? (
            <div className="space-y-3">
              {pendingJurnals.map((jurnal) => {
                const siswa = siswaList.find((s) => s.id === jurnal.user_id);
                return (
                  <div
                    key={jurnal.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{siswa?.nama || 'Unknown'}</p>
                      <p className="text-sm text-gray-500">
                        {formatDate(jurnal.tanggal)} - {jurnal.divisi}
                      </p>
                    </div>
                    <Badge className="bg-yellow-500">Menunggu</Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">
              Tidak ada jurnal yang menunggu validasi.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Student Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Progres Siswa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {siswaList.slice(0, 5).map((siswa) => {
              const siswaJurnals = allJurnals.filter((j) => j.user_id === siswa.id);
              const siswaAbsensis = allAbsensis.filter((a) => a.user_id === siswa.id);
              const validatedCount = siswaJurnals.filter((j) => j.validasi_guru === 'validated').length;
              const hadirCount = siswaAbsensis.filter((a) => a.status === 'hadir').length;
              
              return (
                <div
                  key={siswa.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{siswa.nama}</p>
                    <p className="text-sm text-gray-500">{siswa.kelas}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-[#B82828]">{siswaJurnals.length}</p>
                      <p className="text-xs text-gray-500">Jurnal</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-green-600">{validatedCount}</p>
                      <p className="text-xs text-gray-500">Valid</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-blue-600">{hadirCount}</p>
                      <p className="text-xs text-gray-500">Hadir</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
