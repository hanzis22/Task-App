import { LayoutGrid, List, BarChart3, CheckSquare, Clock, AlertCircle, Users } from 'lucide-react';
import { Task, TeamMember } from '../App';

interface SidebarProps {
  view: 'kanban' | 'list' | 'stats' | 'team';
  setView: (view: 'kanban' | 'list' | 'stats' | 'team') => void;
  tasks: Task[];
  teamMembers: TeamMember[];
}

export function Sidebar({ view, setView, tasks, teamMembers }: SidebarProps) {
  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    done: tasks.filter(t => t.status === 'done').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'done').length,
    highPriority: tasks.filter(t => t.priority === 'high' && t.status !== 'done').length
  };

  const menuItems = [
    { id: 'kanban', label: 'Kanban Board', icon: LayoutGrid },
    { id: 'list', label: 'Daftar Tugas', icon: List },
    { id: 'stats', label: 'Statistik', icon: BarChart3 },
    { id: 'team', label: 'Anggota Tim', icon: Users }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-73px)] p-4">
      {/* View Selector */}
      <div className="mb-6">
        <p className="text-slate-500 mb-3 px-2">Tampilan</p>
        <nav className="space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as any)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                view === item.id
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Quick Stats */}
      <div className="mb-6">
        <p className="text-slate-500 mb-3 px-2">Ringkasan</p>
        <div className="space-y-2">
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-slate-600" />
                <span className="text-slate-600">Total Tugas</span>
              </div>
              <span className="text-slate-900">{stats.total}</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600">Sedang Dikerjakan</span>
              </div>
              <span className="text-blue-900">{stats.inProgress}</span>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-green-600" />
                <span className="text-green-600">Selesai</span>
              </div>
              <span className="text-green-900">{stats.done}</span>
            </div>
          </div>

          {stats.overdue > 0 && (
            <div className="bg-red-50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span className="text-red-600">Terlambat</span>
                </div>
                <span className="text-red-900">{stats.overdue}</span>
              </div>
            </div>
          )}

          {stats.highPriority > 0 && (
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600" />
                  <span className="text-orange-600">Prioritas Tinggi</span>
                </div>
                <span className="text-orange-900">{stats.highPriority}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Categories */}
      <div>
        <p className="text-slate-500 mb-3 px-2">Kategori</p>
        <div className="space-y-1">
          {['Development', 'Design', 'Testing', 'Documentation', 'DevOps', 'Database'].map(category => {
            const count = tasks.filter(t => t.category === category).length;
            return (
              <div
                key={category}
                className="flex items-center justify-between px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <span>{category}</span>
                <span className="bg-slate-200 px-2 py-0.5 rounded-full">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
