import { TeamMember, Task } from '../App';
import { MemberPerformance, getMemberWorkload } from '../utils/performanceCalculator';
import { TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface MemberPerformanceCardProps {
  performance: MemberPerformance;
  member: TeamMember;
  tasks: Task[];
}

export function MemberPerformanceCard({ performance, member, tasks }: MemberPerformanceCardProps) {
  const workload = getMemberWorkload(member.id, tasks);
  
  const getPerformanceColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    if (score >= 40) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getWorkloadIndicator = () => {
    if (workload.heavy > 0) return { label: 'Beban Berat', color: 'bg-red-100 text-red-700' };
    if (workload.moderate > 0) return { label: 'Sedang', color: 'bg-yellow-100 text-yellow-700' };
    return { label: 'Ringan', color: 'bg-green-100 text-green-700' };
  };

  const workloadIndicator = getWorkloadIndicator();

  return (
    <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-all">
      {/* Header with Member Info */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${member.color} rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
          {member.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-slate-900 font-semibold truncate">{performance.memberName}</p>
          <p className="text-slate-600 text-sm">{member.role}</p>
        </div>
        <div className={`px-3 py-1 rounded-full ${getPerformanceColor(performance.performanceScore)} font-semibold flex items-center gap-1`}>
          <TrendingUp className="w-4 h-4" />
          {performance.performanceScore}%
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-slate-200">
        <div className="bg-white rounded-lg p-3 border border-slate-100">
          <p className="text-slate-600 text-xs mb-1">Tugas Selesai</p>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-green-600">{performance.completed}</span>
            <span className="text-xs text-slate-500">/ {performance.totalAssigned}</span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-100">
          <p className="text-slate-600 text-xs mb-1">Tingkat Selesai</p>
          <p className="text-lg font-bold text-blue-600">{performance.completionRate}%</p>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-100">
          <p className="text-slate-600 text-xs mb-1">Dalam Progress</p>
          <p className="text-lg font-bold text-yellow-600">{performance.inProgress}</p>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-100">
          <p className="text-slate-600 text-xs mb-1">Terlambat</p>
          <p className={`text-lg font-bold ${performance.overdue > 0 ? 'text-red-600' : 'text-green-600'}`}>
            {performance.overdue}
          </p>
        </div>
      </div>

      {/* Performance Breakdown */}
      <div className="space-y-3">
        {/* Completion Progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-slate-600 text-sm">Penyelesaian</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">{performance.completionRate}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div
              className="bg-gradient-to-r from-green-500 to-green-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${performance.completionRate}%` }}
            />
          </div>
        </div>

        {/* Workload Status */}
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-slate-600 text-sm">Beban Kerja Aktual</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${workloadIndicator.color}`}>
              {workloadIndicator.label} ({performance.currentWorkload})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {performance.averageCompletionTime > 0 && `Rata-rata ${performance.averageCompletionTime} hari per tugas`}
          </p>
        </div>

        {/* Alert for Overdue */}
        {performance.overdue > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-gap gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-800 text-sm font-semibold">{performance.overdue} tugas terlambat</p>
              <p className="text-red-700 text-xs">Butuh perhatian segera</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
