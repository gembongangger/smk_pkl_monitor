// Dashboard Page for PKL Monitoring System
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { SiswaDashboard } from '@/components/dashboard/SiswaDashboard';
import { GuruDashboard } from '@/components/dashboard/GuruDashboard';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { JurnalPage } from '@/pages/JurnalPage';
import { AbsensiPage } from '@/pages/AbsensiPage';
import { MonitoringPage } from '@/pages/MonitoringPage';
import { SiswaPage } from '@/pages/SiswaPage';
import { LaporanPage } from '@/pages/LaporanPage';
import { PengaturanPage } from '@/pages/PengaturanPage';

export const Dashboard = () => {
  const { user } = useAuth();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        if (user?.role === 'siswa') return <SiswaDashboard />;
        if (user?.role === 'guru') return <GuruDashboard />;
        if (user?.role === 'admin') return <AdminDashboard />;
        return null;
      case 'jurnal':
        return <JurnalPage />;
      case 'absensi':
        return <AbsensiPage />;
      case 'monitoring':
        return <MonitoringPage />;
      case 'siswa':
        return <SiswaPage />;
      case 'laporan':
        return <LaporanPage />;
      case 'pengaturan':
        return <PengaturanPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Sistem Monitoring PKL" />
      
      <div className="flex">
        <Sidebar activeMenu={activeMenu} onMenuClick={setActiveMenu} />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};
