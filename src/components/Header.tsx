// Header Component for PKL Monitoring System
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';

interface HeaderProps {
  title?: string;
}

export const Header = ({ title }: HeaderProps) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <img
              src="/Logo-SMKRYOYUWARAJA-Horizontal-Fullcolor-01.png"
              alt="SMK RYO YUWARAJA"
              className="h-10 object-contain"
            />
            <div className="h-8 w-px bg-gray-300" />
            <img
              src="/LOGO RYO DIGITAL.png"
              alt="RYO DIGITAL PRINTING"
              className="h-8 object-contain"
            />
          </div>

          {/* Title */}
          {title && (
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold text-[#B82828]">{title}</h1>
            </div>
          )}

          {/* User Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <div className="bg-[#B82828] text-white p-2 rounded-full">
                <User className="h-4 w-4" />
              </div>
              <div className="hidden sm:block text-right">
                <p className="font-medium text-gray-900">{user?.nama}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-gray-600 hover:text-[#B82828] hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
