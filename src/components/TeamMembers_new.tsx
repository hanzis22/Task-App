import { useState } from 'react';
import { Plus, Mail, Trash2, UserCircle, TrendingUp, AlertTriangle, BarChart3, Zap } from 'lucide-react';
import { TeamMember, Task } from '../App';
import { calculatePerformanceMetrics, getOverallTeamHealth } from '../utils/performanceCalculator';
import { MemberPerformanceCard } from './MemberPerformanceCard';

interface TeamMembersProps {
  members: TeamMember[];
  tasks: Task[];
  onAddMember: (member: Omit<TeamMember, 'id'>) => void;
  onUpdateMember: (id: string, updates: Partial<TeamMember>) => void;
  onDeleteMember: (id: string) => void;
}

export function TeamMembers({ members, tasks, onAddMember, onUpdateMember, onDeleteMember }: TeamMembersProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'performance'>('grid');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    avatar: '',
    color: 'bg-blue-500'
  });

  const colors = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-green-500',
    'bg-pink-500',
    'bg-orange-500',
    'bg-red-500',
    'bg-indigo-500',
    'bg-teal-500'
  ];

  const performances = calculatePerformanceMetrics(tasks, members);
  const teamHealth = getOverallTeamHealth(performances);

  const getMemberTaskCount = (memberId: string) => {
    return tasks.filter(task => task.assignedTo.includes(memberId)).length;
  };

  const getMemberCompletedTasks = (memberId: string) => {
    return tasks.filter(task => task.assignedTo.includes(memberId) && task.status === 'done').length;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = formData.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    
    onAddMember({
      ...formData,
      avatar: initials
    });

    setFormData({
      name: '',
      email: '',
      role: '',
      avatar: '',
      color: 'bg-blue-500'
    });
    setIsAddModalOpen(false);
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-slate-900 mb-1">Anggota Tim</h2>
            <p className="text-slate-600">Kelola anggota tim, tugasan, dan performa</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Anggota
          </button>
        </div>

        {/* Team Health Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600">Total Anggota</p>
              <UserCircle className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-slate-900 text-2xl font-bold">{members.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600">Total Tugas</p>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-slate-900 text-2xl font-bold">
              {tasks.reduce((acc, task) => acc + task.assignedTo.length, 0)}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600">Kesehatan Tim</p>
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
            <p className={`text-2xl font-bold ${
              teamHealth.averagePerformance >= 80 ? 'text-green-600' :
              teamHealth.averagePerformance >= 60 ? 'text-yellow-600' :
              'text-red-600'
            }`}>
              {teamHealth.averagePerformance}%
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600">Tingkat Penyelesaian</p>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-slate-900 text-2xl font-bold">{teamHealth.teamCompletionRate}%</p>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-2 bg-slate-100 rounded-lg p-1 w-fit">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tampilan Grid
          </button>
          <button
            onClick={() => setViewMode('performance')}
            className={`px-4 py-2 rounded transition-all ${
              viewMode === 'performance'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Performa Anggota
          </button>
        </div>

        {/* At Risk Members Alert */}
        {teamHealth.atRiskMembers.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-gap gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-800 font-semibold mb-1">Anggota Membutuhkan Perhatian</p>
              <p className="text-red-700 text-sm">
                {teamHealth.atRiskMembers.join(', ')} memiliki performa di bawah 50% atau tugas terlambat
              </p>
            </div>
          </div>
        )}

        {/* Members View - Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map(member => {
              const taskCount = getMemberTaskCount(member.id);
              const completedTasks = getMemberCompletedTasks(member.id);
              const completionRate = taskCount > 0 ? Math.round((completedTasks / taskCount) * 100) : 0;

              return (
                <div
                  key={member.id}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all overflow-hidden"
                >
                  <div className={`h-24 ${member.color} relative`}>
                    <div className="absolute -bottom-8 left-6">
                      <div className={`w-16 h-16 ${member.color} rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg`}>
                        <span className="text-xl">{member.avatar}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-10 px-6 pb-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-slate-900 mb-1">{member.name}</h3>
                        <p className="text-slate-600">{member.role}</p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus ${member.name} dari tim?`)) {
                            onDeleteMember(member.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mb-4 text-slate-600">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm truncate">{member.email}</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Tugas Ditugaskan</span>
                        <span className="text-slate-900 font-semibold">{taskCount}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Selesai</span>
                        <span className="text-green-600 font-semibold">{completedTasks}</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-slate-600">Progress</span>
                          <span className="text-slate-900 font-semibold">{completionRate}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div
                            className={`${member.color} h-2 rounded-full transition-all`}
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Assigned Tasks Preview */}
                    {taskCount > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <p className="text-slate-600 mb-2 text-sm font-semibold">Tugas Aktif:</p>
                        <div className="space-y-1">
                          {tasks
                            .filter(task => task.assignedTo.includes(member.id) && task.status !== 'done')
                            .slice(0, 2)
                            .map(task => (
                              <div key={task.id} className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                  task.priority === 'high' ? 'bg-red-500' :
                                  task.priority === 'medium' ? 'bg-yellow-500' :
                                  'bg-green-500'
                                }`} />
                                <span className="text-slate-700 text-xs truncate">
                                  {task.title}
                                </span>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Members View - Performance */}
        {viewMode === 'performance' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {performances.map(performance => {
              const member = members.find(m => m.id === performance.memberId);
              if (!member) return null;
              return (
                <MemberPerformanceCard
                  key={member.id}
                  performance={performance}
                  member={member}
                  tasks={tasks}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Add Member Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-slate-900">Tambah Anggota Baru</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5 rotate-45 text-slate-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-slate-700 mb-2 font-semibold">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-semibold">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nama@example.com"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-semibold">Role *</label>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g., Frontend Developer"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-semibold">Warna Avatar</label>
                <div className="grid grid-cols-8 gap-2">
                  {colors.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-8 h-8 ${color} rounded-full transition-all ${
                        formData.color === color ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Tambah Anggota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
