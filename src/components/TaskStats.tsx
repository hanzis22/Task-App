import { Task, TeamMember } from '../App';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface TaskStatsProps {
  tasks: Task[];
  teamMembers: TeamMember[];
}

export function TaskStats({ tasks, teamMembers }: TaskStatsProps) {
  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const overdueTasks = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'done').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Status distribution
  const statusData = [
    { name: 'To Do', value: tasks.filter(t => t.status === 'todo').length, color: '#64748b' },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: '#3b82f6' },
    { name: 'Review', value: tasks.filter(t => t.status === 'review').length, color: '#eab308' },
    { name: 'Done', value: tasks.filter(t => t.status === 'done').length, color: '#22c55e' }
  ];

  // Priority distribution
  const priorityData = [
    { name: 'Rendah', value: tasks.filter(t => t.priority === 'low').length },
    { name: 'Sedang', value: tasks.filter(t => t.priority === 'medium').length },
    { name: 'Tinggi', value: tasks.filter(t => t.priority === 'high').length }
  ];

  // Category distribution
  const categoryData = ['Development', 'Design', 'Testing', 'Documentation', 'DevOps', 'Database'].map(category => ({
    name: category,
    total: tasks.filter(t => t.category === category).length,
    completed: tasks.filter(t => t.category === category && t.status === 'done').length
  }));

  // Tasks by date (upcoming deadlines)
  const today = new Date();
  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  const deadlineData = next7Days.map(date => ({
    date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
    tasks: tasks.filter(t => t.dueDate === date && t.status !== 'done').length
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Statistik & Analytics</h2>
        <p className="text-slate-600">Pantau progress dan performa tugas Anda</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-blue-600">+{completionRate}%</span>
          </div>
          <p className="text-slate-600 mb-1">Total Tugas</p>
          <p className="text-slate-900">{totalTasks}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-green-600">{completionRate}%</span>
          </div>
          <p className="text-slate-600 mb-1">Selesai</p>
          <p className="text-slate-900">{completedTasks}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-slate-600 mb-1">Dalam Progress</p>
          <p className="text-slate-900">{inProgressTasks}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-red-600">!</span>
          </div>
          <p className="text-slate-600 mb-1">Terlambat</p>
          <p className="text-slate-900">{overdueTasks}</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-6">Distribusi Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-6">Distribusi Prioritas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-6">Performa per Kategori</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Bar dataKey="total" fill="#3b82f6" name="Total" radius={[8, 8, 0, 0]} />
              <Bar dataKey="completed" fill="#22c55e" name="Selesai" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-6">Deadline 7 Hari Ke Depan</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={deadlineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="tasks" 
                stroke="#f59e0b" 
                strokeWidth={3}
                dot={{ fill: '#f59e0b', r: 5 }}
                activeDot={{ r: 7 }}
                name="Jumlah Tugas"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Task Summary Table */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-4">Ringkasan Kategori</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-slate-700">Kategori</th>
                <th className="text-center py-3 px-4 text-slate-700">Total</th>
                <th className="text-center py-3 px-4 text-slate-700">Selesai</th>
                <th className="text-center py-3 px-4 text-slate-700">Progress</th>
                <th className="text-center py-3 px-4 text-slate-700">Tingkat Selesai</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((category, index) => {
                const completionRate = category.total > 0 
                  ? Math.round((category.completed / category.total) * 100) 
                  : 0;
                
                return (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-900">{category.name}</td>
                    <td className="py-3 px-4 text-center text-slate-700">{category.total}</td>
                    <td className="py-3 px-4 text-center text-green-600">{category.completed}</td>
                    <td className="py-3 px-4 text-center text-blue-600">
                      {category.total - category.completed}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="flex-1 max-w-[100px] bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all"
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                        <span className="text-slate-600">{completionRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
