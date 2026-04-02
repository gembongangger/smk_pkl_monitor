// Laporan Page for PKL Monitoring System
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useJurnal } from '@/hooks/useJurnal';
import { useAbsensi } from '@/hooks/useAbsensi';
import { getUsers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Calendar, User } from 'lucide-react';
import { formatDate, getMonthName, getStatusColor, getStatusLabel } from '@/lib/utils';
import { exportJurnalPDF, exportAbsensiPDF, exportLaporanAkhirPDF } from '@/components/ExportPDF';
import { exportJurnalExcel, exportAbsensiExcel, exportRekapExcel } from '@/components/ExportExcel';

export const LaporanPage = () => {
  const { user } = useAuth();
  const { getAllJurnals, getJurnalByUserId } = useJurnal();
  const { getAllAbsensis, getAbsensiByUserId } = useAbsensi();
  const [selectedSiswa, setSelectedSiswa] = useState<string>('');
  const [selectedBulan, setSelectedBulan] = useState<string>(String(new Date().getMonth() + 1));
  const [selectedTahun, setSelectedTahun] = useState<string>(String(new Date().getFullYear()));

  const users = getUsers();
  const siswaList = users.filter((u) => u.role === 'siswa');
  const allJurnals = getAllJurnals();
  const allAbsensis = getAllAbsensis();

  const currentSiswa = siswaList.find((s) => s.id === selectedSiswa);
  const siswaJurnals = selectedSiswa ? getJurnalByUserId(selectedSiswa) : [];
  const siswaAbsensis = selectedSiswa ? getAbsensiByUserId(selectedSiswa) : [];

  const bulanOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1),
    label: getMonthName(i + 1),
  }));

  const tahunOptions = Array.from({ length: 5 }, (_, i) => {
    const year = new Date().getFullYear() - 2 + i;
    return { value: String(year), label: String(year) };
  });

  const handleExportJurnalPDF = () => {
    if (currentSiswa) {
      exportJurnalPDF({
        jurnals: siswaJurnals,
        siswa: currentSiswa,
        bulan: Number(selectedBulan),
        tahun: Number(selectedTahun),
      });
    }
  };

  const handleExportJurnalExcel = () => {
    if (currentSiswa) {
      exportJurnalExcel({
        jurnals: siswaJurnals,
        siswa: currentSiswa,
        bulan: Number(selectedBulan),
        tahun: Number(selectedTahun),
      });
    }
  };

  const handleExportAbsensiPDF = () => {
    if (currentSiswa) {
      exportAbsensiPDF({
        absensis: siswaAbsensis,
        siswa: currentSiswa,
        bulan: Number(selectedBulan),
        tahun: Number(selectedTahun),
      });
    }
  };

  const handleExportAbsensiExcel = () => {
    if (currentSiswa) {
      exportAbsensiExcel({
        absensis: siswaAbsensis,
        siswa: currentSiswa,
        bulan: Number(selectedBulan),
        tahun: Number(selectedTahun),
      });
    }
  };

  const handleExportLaporanAkhir = () => {
    if (currentSiswa) {
      exportLaporanAkhirPDF({
        jurnals: siswaJurnals,
        absensis: siswaAbsensis,
        siswa: currentSiswa,
      });
    }
  };

  const handleExportRekap = () => {
    exportRekapExcel({ users, jurnals: allJurnals, absensis: allAbsensis });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#B82828]">Laporan PKL</h2>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Siswa</label>
              <Select value={selectedSiswa} onValueChange={setSelectedSiswa}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih siswa" />
                </SelectTrigger>
                <SelectContent>
                  {siswaList.map((siswa) => (
                    <SelectItem key={siswa.id} value={siswa.id}>
                      {siswa.nama}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Bulan</label>
              <Select value={selectedBulan} onValueChange={setSelectedBulan}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bulanOptions.map((b) => (
                    <SelectItem key={b.value} value={b.value}>
                      {b.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Tahun</label>
              <Select value={selectedTahun} onValueChange={setSelectedTahun}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tahunOptions.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={handleExportRekap}
                className="w-full bg-[#B82828] hover:bg-[#9A2020]"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Rekap All
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      {selectedSiswa && currentSiswa && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              {currentSiswa.nama}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="jurnal">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="jurnal">Jurnal</TabsTrigger>
                <TabsTrigger value="absensi">Absensi</TabsTrigger>
                <TabsTrigger value="akhir">Laporan Akhir</TabsTrigger>
              </TabsList>

              <TabsContent value="jurnal" className="space-y-4">
                <div className="flex space-x-2">
                  <Button onClick={handleExportJurnalPDF} variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Export PDF
                  </Button>
                  <Button onClick={handleExportJurnalExcel} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Excel
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Total Jurnal: <span className="font-semibold">{siswaJurnals.length}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Tervalidasi: <span className="font-semibold text-green-600">
                      {siswaJurnals.filter((j) => j.validasi_guru === 'validated').length}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Menunggu: <span className="font-semibold text-yellow-600">
                      {siswaJurnals.filter((j) => j.validasi_guru === 'pending').length}
                    </span>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="absensi" className="space-y-4">
                <div className="flex space-x-2">
                  <Button onClick={handleExportAbsensiPDF} variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Export PDF
                  </Button>
                  <Button onClick={handleExportAbsensiExcel} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Excel
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Total Kehadiran: <span className="font-semibold">{siswaAbsensis.length}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Hadir: <span className="font-semibold text-green-600">
                      {siswaAbsensis.filter((a) => a.status === 'hadir').length}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Izin: <span className="font-semibold text-yellow-600">
                      {siswaAbsensis.filter((a) => a.status === 'izin').length}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Sakit: <span className="font-semibold text-blue-600">
                      {siswaAbsensis.filter((a) => a.status === 'sakit').length}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Alpha: <span className="font-semibold text-red-600">
                      {siswaAbsensis.filter((a) => a.status === 'alpha').length}
                    </span>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="akhir" className="space-y-4">
                <Button onClick={handleExportLaporanAkhir} className="bg-[#B82828] hover:bg-[#9A2020]">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Laporan Akhir PDF
                </Button>
                <p className="text-sm text-gray-500">
                  Laporan akhir berisi ringkasan seluruh aktivitas PKL termasuk jurnal dan absensi.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {!selectedSiswa && (
        <Card>
          <CardContent className="p-8 text-center text-gray-500">
            <User className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>Pilih siswa untuk melihat dan export laporan.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
