// Sidebar Component for PKL Monitoring System
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  Users,
  FileText,
  Settings,
  BarChart3,
} from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  onMenuClick: (menu: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  roles: string[];
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'guru', 'siswa'] },
  { id: 'jurnal', label: 'Jurnal Harian', icon: BookOpen, roles: ['siswa', 'guru', 'admin'] },
  { id: 'absensi', label: 'Absensi', icon: CalendarCheck, roles: ['siswa', 'guru', 'admin'] },
  { id: 'monitoring', label: 'Monitoring', icon: BarChart3, roles: ['guru', 'admin'] },
  { id: 'siswa', label: 'Data Siswa', icon: Users, roles: ['admin'] },
  { id: 'laporan', label: 'Laporan', icon: FileText, roles: ['admin', 'guru'] },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings, roles: ['admin'] },
];

export const Sidebar = ({ activeMenu, onMenuClick }: SidebarProps) => {
  const { user } = useAuth();
  const role = user?.role || '';

  const filteredMenu = menuItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen hidden md:block">
      <div className="p-4">
        <nav className="space-y-1">
          {filteredMenu.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onMenuClick(item.id)}
                className={cn(
                  'w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#B82828] text-white'
                    : 'text-gray-600 hover:bg-red-50 hover:text-[#B82828]'
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          <p>Sistem Monitoring PKL</p>
          <p>© 2026 SMK RYO YUWARAJA</p>
        </div>
      </div>
    </aside>
  );
};
