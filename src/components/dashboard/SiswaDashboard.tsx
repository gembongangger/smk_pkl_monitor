// Siswa Dashboard Component
import { useAuth } from '@/hooks/useAuth';
import { useJurnal } from '@/hooks/useJurnal';
import { useAbsensi } from '@/hooks/useAbsensi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CalendarCheck, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { formatDate, getCurrentDate, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportJurnalPDF } from '@/components/ExportPDF';

export const SiswaDashboard = () => {
  const { user } = useAuth();
  const { getJurnalByUserId } = useJurnal();
  const { getAbsensiByUserId, getTodayAbsensi } = useAbsensi();

  const myJurnals = user ? getJurnalByUserId(user.id) : [];
  const myAbsensis = user ? getAbsensiByUserId(user.id) : [];
  const todayAbsensi = user ? getTodayAbsensi(user.id) : undefined;

  const stats = {
    totalJurnal: myJurnals.length,
    validatedJurnal: myJurnals.filter((j) => j.validasi_guru === 'validated').length,
    pendingJurnal: myJurnals.filter((j) => j.validasi_guru === 'pending').length,
    totalHadir: myAbsensis.filter((a) => a.status === 'hadir').length,
    totalIzin: myAbsensis.filter((a) => a.status === 'izin').length,
    totalSakit: myAbsensis.filter((a) => a.status === 'sakit').length,
    totalAlpha: myAbsensis.filter((a) => a.status === 'alpha').length,
  };

  const recentJurnals = myJurnals.slice(0, 5);

  const handleExportJurnal = () => {
    if (user) {
      exportJurnalPDF({ jurnals: myJurnals, siswa: user });
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#B82828] to-[#D44040] rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Selamat Datang, {user?.nama}!</h2>
        <p className="opacity-90">
          Selamat belajar dan berkembang di PT RYO DIGITAL PRINTING.
          Jangan lupa untuk mengisi jurnal harian dan absensi setiap hari.
        </p>
        <div className="mt-4 flex items-center space-x-2 text-sm">
          <Clock className="h-4 w-4" />
          <span>{formatDate(getCurrentDate())}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Jurnal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.totalJurnal}</div>
              <BookOpen className="h-8 w-8 text-[#B82828]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Jurnal Tervalidasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-green-600">{stats.validatedJurnal}</div>
              <CheckCircle className="h-8 w-8 text-green-500" />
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
            <CardTitle className="text-sm font-medium text-gray-500">Total Kehadiran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-blue-600">{stats.totalHadir}</div>
              <CalendarCheck className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Status */}
      <Card>
        <CardHeader>
          <CardTitle>Status Hari Ini</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Absensi</p>
              {todayAbsensi ? (
                <Badge className={getStatusColor(todayAbsensi.status)}>
                  {getStatusLabel(todayAbsensi.status)}
                </Badge>
              ) : (
                <Badge variant="outline">Belum Absen</Badge>
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Jurnal</p>
              {myJurnals.find((j) => j.tanggal === getCurrentDate()) ? (
                <Badge className="bg-green-500">Sudah Mengisi</Badge>
              ) : (
                <Badge variant="outline">Belum Mengisi</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Journals */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Jurnal Terbaru</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportJurnal}
            className="text-[#B82828] border-[#B82828] hover:bg-red-50"
          >
            Export PDF
          </Button>
        </CardHeader>
        <CardContent>
          {recentJurnals.length > 0 ? (
            <div className="space-y-3">
              {recentJurnals.map((jurnal) => (
                <div
                  key={jurnal.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{formatDate(jurnal.tanggal)}</p>
                    <p className="text-sm text-gray-500">{jurnal.divisi}</p>
                  </div>
                  <Badge className={getStatusColor(jurnal.validasi_guru)}>
                    {getStatusLabel(jurnal.validasi_guru)}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">
              Belum ada jurnal. Silakan tambah jurnal baru.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Attendance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Kehadiran</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{stats.totalHadir}</p>
              <p className="text-sm text-gray-600">Hadir</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{stats.totalIzin}</p>
              <p className="text-sm text-gray-600">Izin</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{stats.totalSakit}</p>
              <p className="text-sm text-gray-600">Sakit</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{stats.totalAlpha}</p>
              <p className="text-sm text-gray-600">Alpha</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
