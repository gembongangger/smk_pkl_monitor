// Excel Export Component for PKL Monitoring System
import * as XLSX from 'xlsx';
import type { Jurnal, Absensi, User } from '@/types';
import { formatDate } from '@/lib/utils';

interface ExportJurnalExcelProps {
  jurnals: Jurnal[];
  siswa: User;
  bulan?: number;
  tahun?: number;
}

export const exportJurnalExcel = ({ jurnals, siswa, bulan, tahun }: ExportJurnalExcelProps) => {
  const data = jurnals.map((j) => ({
    'Tanggal': formatDate(j.tanggal),
    'Divisi': j.divisi,
    'Deskripsi Pekerjaan': j.deskripsi,
    'Kendala': j.kendala || '-',
    'Solusi': j.solusi || '-',
    'Validasi': j.validasi_guru === 'validated' ? 'Tervalidasi' : 'Menunggu',
    'Komentar Guru': j.komentar_guru || '-',
  }));
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  
  // Set column widths
  const colWidths = [
    { wch: 20 }, // Tanggal
    { wch: 15 }, // Divisi
    { wch: 50 }, // Deskripsi
    { wch: 30 }, // Kendala
    { wch: 30 }, // Solusi
    { wch: 12 }, // Validasi
    { wch: 30 }, // Komentar
  ];
  ws['!cols'] = colWidths;
  
  XLSX.utils.book_append_sheet(wb, ws, 'Jurnal PKL');
  XLSX.writeFile(wb, `Jurnal_${siswa.nama}_${bulan || 'All'}_${tahun || 'All'}.xlsx`);
};

interface ExportAbsensiExcelProps {
  absensis: Absensi[];
  siswa: User;
  bulan?: number;
  tahun?: number;
}

export const exportAbsensiExcel = ({ absensis, siswa, bulan, tahun }: ExportAbsensiExcelProps) => {
  const data = absensis.map((a) => ({
    'Tanggal': formatDate(a.tanggal),
    'Status': a.status.toUpperCase(),
    'Jam Masuk': a.jam_masuk || '-',
    'Jam Pulang': a.jam_pulang || '-',
    'Keterangan': a.keterangan || '-',
  }));
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  
  // Set column widths
  const colWidths = [
    { wch: 20 }, // Tanggal
    { wch: 10 }, // Status
    { wch: 12 }, // Jam Masuk
    { wch: 12 }, // Jam Pulang
    { wch: 30 }, // Keterangan
  ];
  ws['!cols'] = colWidths;
  
  XLSX.utils.book_append_sheet(wb, ws, 'Absensi PKL');
  XLSX.writeFile(wb, `Absensi_${siswa.nama}_${bulan || 'All'}_${tahun || 'All'}.xlsx`);
};

interface ExportRekapExcelProps {
  users: User[];
  jurnals: Jurnal[];
  absensis: Absensi[];
}

export const exportRekapExcel = ({ users, jurnals, absensis }: ExportRekapExcelProps) => {
  const siswaList = users.filter((u) => u.role === 'siswa');
  
  const data = siswaList.map((siswa) => {
    const siswaJurnals = jurnals.filter((j) => j.user_id === siswa.id);
    const siswaAbsensis = absensis.filter((a) => a.user_id === siswa.id);
    
    return {
      'Nama': siswa.nama,
      'Kelas': siswa.kelas || '-',
      'Total Jurnal': siswaJurnals.length,
      'Jurnal Tervalidasi': siswaJurnals.filter((j) => j.validasi_guru === 'validated').length,
      'Total Hadir': siswaAbsensis.filter((a) => a.status === 'hadir').length,
      'Total Izin': siswaAbsensis.filter((a) => a.status === 'izin').length,
      'Total Sakit': siswaAbsensis.filter((a) => a.status === 'sakit').length,
      'Total Alpha': siswaAbsensis.filter((a) => a.status === 'alpha').length,
    };
  });
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  
  // Set column widths
  const colWidths = [
    { wch: 30 }, // Nama
    { wch: 10 }, // Kelas
    { wch: 12 }, // Total Jurnal
    { wch: 18 }, // Jurnal Tervalidasi
    { wch: 12 }, // Total Hadir
    { wch: 10 }, // Total Izin
    { wch: 12 }, // Total Sakit
    { wch: 12 }, // Total Alpha
  ];
  ws['!cols'] = colWidths;
  
  XLSX.utils.book_append_sheet(wb, ws, 'Rekap PKL');
  XLSX.writeFile(wb, `Rekap_PKL_All_Siswa.xlsx`);
};
