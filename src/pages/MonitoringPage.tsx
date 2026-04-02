// Monitoring Page for PKL Monitoring System
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useJurnal } from '@/hooks/useJurnal';
import { useAbsensi } from '@/hooks/useAbsensi';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Search, UserCheck, BookOpen, CalendarCheck } from 'lucide-react';
import { formatDate, getCurrentDate, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportJurnalPDF, exportAbsensiPDF, exportLaporanAkhirPDF } from '@/components/ExportPDF';

export const MonitoringPage = () => {
  const { user } = useAuth();
  const { getAllJurnals, getJurnalByUserId } = useJurnal();
  const { getAllAbsensis, getAbsensiByUserId } = useAbsensi();
  const [selectedSiswa, setSelectedSiswa] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');
  const allJurnals = getAllJurnals();
  const allAbsensis = getAllAbsensis();

  const filteredSiswa = siswaList.filter((s) =>
    s.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getSiswaStats = (siswaId: string) => {
    const siswaJurnals = allJurnals.filter((j) => j.user_id === siswaId);
    const siswaAbsensis = allAbsensis.filter((a) => a.user_id === siswaId);
    
    return {
      totalJurnal: siswaJurnals.length,
      validatedJurnal: siswaJurnals.filter((j) => j.validasi_guru === 'validated').length,
      pendingJurnal: siswaJurnals.filter((j) => j.validasi_guru === 'pending').length,
      totalHadir: siswaAbsensis.filter((a) => a.status === 'hadir').length,
      totalIzin: siswaAbsensis.filter((a) => a.status === 'izin').length,
      totalSakit: siswaAbsensis.filter((a) => a.status === 'sakit').length,
      totalAlpha: siswaAbsensis.filter((a) => a.status === 'alpha').length,
      totalAbsensi: siswaAbsensis.length,
    };
  };

  const handleExportJurnal = (siswa: any) => {
    const jurnals = getJurnalByUserId(siswa.id);
    exportJurnalPDF({ jurnals, siswa });
  };

  const handleExportAbsensi = (siswa: any) => {
    const absensis = getAbsensiByUserId(siswa.id);
    exportAbsensiPDF({ absensis, siswa });
  };

  const handleExportLaporanAkhir = (siswa: any) => {
    const jurnals = getJurnalByUserId(siswa.id);
    const absensis = getAbsensiByUserId(siswa.id);
    exportLaporanAkhirPDF({ jurnals, absensis, siswa });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#B82828]">Monitoring Siswa PKL</h2>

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
        {filteredSiswa.map((siswa) => {
          const stats = getSiswaStats(siswa.id);
          const progress = stats.totalJurnal > 0 
            ? Math.round((stats.validatedJurnal / stats.totalJurnal) * 100) 
            : 0;

          return (
            <Card key={siswa.id}>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{siswa.nama}</h3>
                    <p className="text-sm text-gray-500">{siswa.kelas} • {siswa.jurusan}</p>
                    
                    {/* Progress */}
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Progres Validasi Jurnal</span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-2 mt-4">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <p className="text-lg font-bold text-[#B82828]">{stats.totalJurnal}</p>
                        <p className="text-xs text-gray-500">Jurnal</p>
                      </div>
                      <div className="text-center p-2 bg-green-50 rounded">
                        <p className="text-lg font-bold text-green-600">{stats.validatedJurnal}</p>
                        <p className="text-xs text-gray-500">Valid</p>
                      </div>
                      <div className="text-center p-2 bg-blue-50 rounded">
                        <p className="text-lg font-bold text-blue-600">{stats.totalHadir}</p>
                        <p className="text-xs text-gray-500">Hadir</p>
                      </div>
                      <div className="text-center p-2 bg-red-50 rounded">
                        <p className="text-lg font-bold text-red-600">{stats.totalAlpha}</p>
                        <p className="text-xs text-gray-500">Alpha</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleExportJurnal(siswa)}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Jurnal PDF
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleExportAbsensi(siswa)}
                    >
                      <CalendarCheck className="h-4 w-4 mr-2" />
                      Absensi PDF
                    </Button>
                    <Button
                      size="sm"
                      className="bg-[#B82828] hover:bg-[#9A2020]"
                      onClick={() => handleExportLaporanAkhir(siswa)}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Laporan Akhir
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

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
