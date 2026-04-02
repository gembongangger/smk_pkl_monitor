// Pengaturan Page for PKL Monitoring System (Admin Only)
import { useState } from 'react';
import { getUsers, saveUsers, initializeData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Database, Users, RefreshCw, AlertTriangle, CheckCircle } from 'lucide-react';

export const PengaturanPage = () => {
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleResetData = () => {
    if (confirm('Apakah Anda yakin ingin mereset semua data? Data yang sudah dihapus tidak dapat dikembalikan.')) {
      localStorage.removeItem('jurnals');
      localStorage.removeItem('absensis');
      initializeData();
      setMessage('Data berhasil direset!');
      setMessageType('success');
    }
  };

  const handleResetUsers = () => {
    if (confirm('Apakah Anda yakin ingin mereset data users ke default? Data siswa yang ditambahkan akan hilang.')) {
      localStorage.removeItem('users');
      initializeData();
      setMessage('Data users berhasil direset ke default!');
      setMessageType('success');
    }
  };

  const handleClearAll = () => {
    if (confirm('PERINGATAN: Ini akan menghapus SEMUA data termasuk users, jurnal, dan absensi. Lanjutkan?')) {
      localStorage.clear();
      initializeData();
      setMessage('Semua data berhasil dihapus!');
      setMessageType('success');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#B82828]">Pengaturan Sistem</h2>

      {message && (
        <Alert className={messageType === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
          <AlertDescription className={messageType === 'success' ? 'text-green-800' : 'text-red-800'}>
            {message}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="data">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="data">Manajemen Data</TabsTrigger>
          <TabsTrigger value="info">Informasi Sistem</TabsTrigger>
        </TabsList>

        <TabsContent value="data" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Manajemen Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800">Peringatan</h4>
                      <p className="text-sm text-yellow-700">
                        Tindakan di bawah ini akan menghapus data. Pastikan Anda sudah membackup data penting.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Reset Jurnal & Absensi</h4>
                      <p className="text-sm text-gray-500 mb-4">
                        Hapus semua data jurnal dan absensi siswa.
                      </p>
                      <Button
                        onClick={handleResetData}
                        variant="outline"
                        className="w-full text-yellow-600 border-yellow-600 hover:bg-yellow-50"
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset Data
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Reset Users</h4>
                      <p className="text-sm text-gray-500 mb-4">
                        Kembalikan data users ke pengaturan awal.
                      </p>
                      <Button
                        onClick={handleResetUsers}
                        variant="outline"
                        className="w-full text-orange-600 border-orange-600 hover:bg-orange-50"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Reset Users
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Hapus Semua Data</h4>
                      <p className="text-sm text-gray-500 mb-4">
                        Hapus seluruh data dalam sistem.
                      </p>
                      <Button
                        onClick={handleClearAll}
                        variant="outline"
                        className="w-full text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Hapus Semua
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="info" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Sistem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Versi Sistem</h4>
                  <p className="text-sm text-gray-600">v1.0.0</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Tahun Ajaran</h4>
                  <p className="text-sm text-gray-600">2025/2026</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Sekolah</h4>
                  <p className="text-sm text-gray-600">SMK RYO YUWARAJA</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Tempat PKL</h4>
                  <p className="text-sm text-gray-600">PT RYO DIGITAL PRINTING</p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800">Tentang Sistem</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Sistem Monitoring PKL ini dikembangkan untuk memudahkan pengelolaan data 
                      Praktik Kerja Lapangan siswa SMK RYO YUWARAJA di PT RYO DIGITAL PRINTING.
                      Sistem ini mencakup fitur jurnal harian, absensi, monitoring, dan laporan.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
