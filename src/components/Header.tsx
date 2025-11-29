import { Bell, Menu } from 'lucide-react';

interface HeaderProps {
  onNotificationClick: () => void;
  notificationCount: number;
}

export function Header({ onNotificationClick, notificationCount }: HeaderProps) {

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white">TM</span>
              </div>
              <h1 className="text-slate-900">TaskManager</h1>
            </div>
          </div>

          {/* (Search dipindah dekat tombol Tambah Tugas) */}

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onNotificationClick}
              className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-white flex items-center justify-center">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
