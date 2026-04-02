// Admin Dashboard Component
import { useState } from 'react';
import { useJurnal } from '@/hooks/useJurnal';
import { useAbsensi } from '@/hooks/useAbsensi';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, BookOpen, CheckCircle, AlertCircle, CalendarCheck, TrendingUp } from 'lucide-react';
import { formatDate, getCurrentDate, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportRekapExcel } from '@/components/ExportExcel';
import { exportJurnalPDF, exportAbsensiPDF } from '@/components/ExportPDF';

export const AdminDashboard = () => {
  const { getAllJurnals } = useJurnal();
  const { getAllAbsensis } = useAbsensi();
  
  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');
  const allJurnals = getAllJurnals();
  const allAbsensis = getAllAbsensis();

  const today = getCurrentDate();
  const todayJurnals = allJurnals.filter((j) => j.tanggal === today);
  const todayAbsensis = allAbsensis.filter((a) => a.tanggal === today);

  const stats = {
    totalSiswa: siswaList.length,
    totalJurnal: allJurnals.length,
    todayJurnal: todayJurnals.length,
    pendingJurnal: allJurnals.filter((j) => j.validasi_guru === 'pending').length,
    validatedJurnal: allJurnals.filter((j) => j.validasi_guru === 'validated').length,
    todayAbsensi: todayAbsensis.length,
    totalHadir: allAbsensis.filter((a) => a.status === 'hadir').length,
    kehadiranRate: allAbsensis.length > 0 
      ? Math.round((allAbsensis.filter((a) => a.status === 'hadir').length / allAbsensis.length) * 100)
      : 0,
  };

  const handleExportRekap = () => {
    exportRekapExcel({ users, jurnals: allJurnals, absensis: allAbsensis });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#B82828] to-[#D44040] rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Dashboard Admin</h2>
        <p className="opacity-90">
          Kelola data siswa PKL, monitoring aktivitas, dan generate laporan.
        </p>
        <div className="mt-4 text-sm">
          <span>{formatDate(today)}</span>
        </div>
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
            <CardTitle className="text-sm font-medium text-gray-500">Jurnal Hari Ini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.todayJurnal}</div>
              <BookOpen className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              dari {stats.totalSiswa} siswa
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Absensi Hari Ini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.todayAbsensi}</div>
              <CalendarCheck className="h-8 w-8 text-green-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              dari {stats.totalSiswa} siswa
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Rate Kehadiran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{stats.kehadiranRate}%</div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Jurnal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalJurnal}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Menunggu Validasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pendingJurnal}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Tervalidasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.validatedJurnal}</div>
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

      {/* Today's Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Jurnal Hari Ini ({todayJurnals.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {todayJurnals.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-auto">
                {todayJurnals.map((jurnal) => {
                  const siswa = siswaList.find((s) => s.id === jurnal.user_id);
                  return (
                    <div
                      key={jurnal.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{siswa?.nama || 'Unknown'}</p>
                        <p className="text-sm text-gray-500">{jurnal.divisi}</p>
                      </div>
                      <Badge className={getStatusColor(jurnal.validasi_guru)}>
                        {getStatusLabel(jurnal.validasi_guru)}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">
                Belum ada jurnal hari ini.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Absensi Hari Ini ({todayAbsensis.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {todayAbsensis.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-auto">
                {todayAbsensis.map((absensi) => {
                  const siswa = siswaList.find((s) => s.id === absensi.user_id);
                  return (
                    <div
                      key={absensi.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{siswa?.nama || 'Unknown'}</p>
                        <p className="text-sm text-gray-500">
                          {absensi.jam_masuk || '-'} - {absensi.jam_pulang || '-'}
                        </p>
                      </div>
                      <Badge className={getStatusColor(absensi.status)}>
                        {getStatusLabel(absensi.status)}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">
                Belum ada absensi hari ini.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
