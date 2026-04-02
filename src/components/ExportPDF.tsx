// PDF Export Component for PKL Monitoring System
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Jurnal, Absensi, User } from '@/types';
import { formatDate, getMonthName } from '@/lib/utils';

interface ExportJurnalPDFProps {
  jurnals: Jurnal[];
  siswa: User;
  bulan?: number;
  tahun?: number;
}

export const exportJurnalPDF = ({ jurnals, siswa, bulan, tahun }: ExportJurnalPDFProps) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Header
  doc.setFontSize(16);
  doc.setTextColor(180, 40, 40); // Brickstone red
  doc.text('LAPORAN JURNAL HARIAN PKL', pageWidth / 2, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('SMK RYO YUWARAJA', pageWidth / 2, 28, { align: 'center' });
  doc.text('PT RYO DIGITAL PRINTING', pageWidth / 2, 35, { align: 'center' });
  
  // Info Siswa
  doc.setFontSize(10);
  doc.text(`Nama: ${siswa.nama}`, 14, 50);
  doc.text(`Kelas: ${siswa.kelas || '-'}`, 14, 57);
  doc.text(`Jurusan: ${siswa.jurusan || '-'}`, 14, 64);
  doc.text(`Tempat PKL: ${siswa.tempat_pkl || '-'}`, 14, 71);
  
  if (bulan && tahun) {
    doc.text(`Periode: ${getMonthName(bulan)} ${tahun}`, pageWidth - 14, 50, { align: 'right' });
  }
  
  // Table
  const tableData = jurnals.map((j) => [
    formatDate(j.tanggal),
    j.divisi,
    j.deskripsi.substring(0, 50) + (j.deskripsi.length > 50 ? '...' : ''),
    j.kendala ? j.kendala.substring(0, 30) + (j.kendala.length > 30 ? '...' : '') : '-',
    j.validasi_guru === 'validated' ? '✓' : '-',
  ]);
  
  autoTable(doc, {
    head: [['Tanggal', 'Divisi', 'Deskripsi Pekerjaan', 'Kendala', 'Validasi']],
    body: tableData,
    startY: 80,
    styles: { fontSize: 9, cellPadding: 2 },
    headStyles: { fillColor: [180, 40, 40], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      `Halaman ${i} dari ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  doc.save(`Jurnal_${siswa.nama}_${bulan || 'All'}_${tahun || 'All'}.pdf`);
};

interface ExportAbsensiPDFProps {
  absensis: Absensi[];
  siswa: User;
  bulan?: number;
  tahun?: number;
}

export const exportAbsensiPDF = ({ absensis, siswa, bulan, tahun }: ExportAbsensiPDFProps) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Header
  doc.setFontSize(16);
  doc.setTextColor(180, 40, 40);
  doc.text('LAPORAN KEHADIRAN PKL', pageWidth / 2, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('SMK RYO YUWARAJA', pageWidth / 2, 28, { align: 'center' });
  doc.text('PT RYO DIGITAL PRINTING', pageWidth / 2, 35, { align: 'center' });
  
  // Info Siswa
  doc.setFontSize(10);
  doc.text(`Nama: ${siswa.nama}`, 14, 50);
  doc.text(`Kelas: ${siswa.kelas || '-'}`, 14, 57);
  doc.text(`Jurusan: ${siswa.jurusan || '-'}`, 14, 64);
  
  if (bulan && tahun) {
    doc.text(`Periode: ${getMonthName(bulan)} ${tahun}`, pageWidth - 14, 50, { align: 'right' });
  }
  
  // Stats
  const stats = {
    hadir: absensis.filter((a) => a.status === 'hadir').length,
    izin: absensis.filter((a) => a.status === 'izin').length,
    sakit: absensis.filter((a) => a.status === 'sakit').length,
    alpha: absensis.filter((a) => a.status === 'alpha').length,
  };
  
  doc.text(`Hadir: ${stats.hadir}`, 14, 75);
  doc.text(`Izin: ${stats.izin}`, 60, 75);
  doc.text(`Sakit: ${stats.sakit}`, 100, 75);
  doc.text(`Alpha: ${stats.alpha}`, 140, 75);
  
  // Table
  const tableData = absensis.map((a) => [
    formatDate(a.tanggal),
    a.status.toUpperCase(),
    a.jam_masuk || '-',
    a.jam_pulang || '-',
    a.keterangan || '-',
  ]);
  
  autoTable(doc, {
    head: [['Tanggal', 'Status', 'Jam Masuk', 'Jam Pulang', 'Keterangan']],
    body: tableData,
    startY: 85,
    styles: { fontSize: 9, cellPadding: 2 },
    headStyles: { fillColor: [180, 40, 40], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      `Halaman ${i} dari ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  doc.save(`Absensi_${siswa.nama}_${bulan || 'All'}_${tahun || 'All'}.pdf`);
};

interface ExportLaporanAkhirProps {
  jurnals: Jurnal[];
  absensis: Absensi[];
  siswa: User;
}

export const exportLaporanAkhirPDF = ({ jurnals, absensis, siswa }: ExportLaporanAkhirProps) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Cover Page
  doc.setFontSize(20);
  doc.setTextColor(180, 40, 40);
  doc.text('LAPORAN AKHIR PKL', pageWidth / 2, 60, { align: 'center' });
  
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('PRAKTIK KERJA LAPANGAN', pageWidth / 2, 75, { align: 'center' });
  
  doc.setFontSize(12);
  doc.text('SMK RYO YUWARAJA', pageWidth / 2, 90, { align: 'center' });
  doc.text('PT RYO DIGITAL PRINTING', pageWidth / 2, 98, { align: 'center' });
  
  // Info
  doc.setFontSize(11);
  doc.text(`Nama Siswa: ${siswa.nama}`, pageWidth / 2, 120, { align: 'center' });
  doc.text(`Kelas: ${siswa.kelas || '-'}`, pageWidth / 2, 128, { align: 'center' });
  doc.text(`Jurusan: ${siswa.jurusan || '-'}`, pageWidth / 2, 136, { align: 'center' });
  
  // Summary
  const absensiStats = {
    hadir: absensis.filter((a) => a.status === 'hadir').length,
    izin: absensis.filter((a) => a.status === 'izin').length,
    sakit: absensis.filter((a) => a.status === 'sakit').length,
    alpha: absensis.filter((a) => a.status === 'alpha').length,
  };
  
  doc.addPage();
  
  doc.setFontSize(14);
  doc.setTextColor(180, 40, 40);
  doc.text('RINGKASAN', 14, 20);
  
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  doc.text(`Total Jurnal: ${jurnals.length}`, 14, 35);
  doc.text(`Jurnal Tervalidasi: ${jurnals.filter((j) => j.validasi_guru === 'validated').length}`, 14, 45);
  doc.text(`Total Kehadiran: ${absensis.length}`, 14, 55);
  doc.text(`Hadir: ${absensiStats.hadir}`, 14, 65);
  doc.text(`Izin: ${absensiStats.izin}`, 14, 75);
  doc.text(`Sakit: ${absensiStats.sakit}`, 14, 85);
  doc.text(`Alpha: ${absensiStats.alpha}`, 14, 95);
  
  // Jurnal Detail
  doc.addPage();
  
  doc.setFontSize(14);
  doc.setTextColor(180, 40, 40);
  doc.text('DAFTAR JURNAL', 14, 20);
  
  const tableData = jurnals.map((j) => [
    formatDate(j.tanggal),
    j.divisi,
    j.deskripsi.substring(0, 40) + (j.deskripsi.length > 40 ? '...' : ''),
    j.validasi_guru === 'validated' ? '✓' : '-',
  ]);
  
  autoTable(doc, {
    head: [['Tanggal', 'Divisi', 'Deskripsi', 'Validasi']],
    body: tableData,
    startY: 30,
    styles: { fontSize: 9, cellPadding: 2 },
    headStyles: { fillColor: [180, 40, 40], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      `Halaman ${i} dari ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  doc.save(`Laporan_Akhir_${siswa.nama}.pdf`);
};
