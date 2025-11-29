import { useState } from 'react';
import { Task, TeamMember } from '../App';
import { Plus, Search, Calendar, Tag, Trash2 } from 'lucide-react';
import { AddTaskModal } from './AddTaskModal';

interface TaskListProps {
  tasks: Task[];
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  teamMembers: TeamMember[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export function TaskList({ tasks, updateTask, deleteTask, addTask, teamMembers, searchQuery, setSearchQuery }: TaskListProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // searchQuery and setSearchQuery now lifted to parent via props
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'createdAt'>('dueDate');

  const priorityColors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700'
  };

  const statusColors = {
    'todo': 'bg-slate-100 text-slate-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    'review': 'bg-yellow-100 text-yellow-700',
    'done': 'bg-green-100 text-green-700'
  };

  const statusLabels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'review': 'Review',
    'done': 'Done'
  };

  // Filter and sort tasks
  let filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Sort tasks
  filteredTasks.sort((a, b) => {
    if (sortBy === 'dueDate') {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    } else {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const isOverdue = (task: Task) => {
    return new Date(task.dueDate) < new Date() && task.status !== 'done';
  };

  

  return (
    <>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-slate-900 mb-1">Daftar Tugas</h2>
            <p className="text-slate-600">Kelola semua tugas Kamu dalam satu tampilan</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Search beside the Add button: desktop/tablet show input, mobile show icon that opens input */}
            

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Plus className="w-5 h-5" />
              Tambah Tugas
            </button>
          </div>
        </div>

        {/* Filters */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>

            {/* Priority Filter */}
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Prioritas</option>
              <option value="high">Tinggi</option>
              <option value="medium">Sedang</option>
              <option value="low">Rendah</option>
            </select>

            {/* Sort By & Search */}
            <div className="flex gap-4 items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
              >
                <option value="dueDate">Urutkan: Deadline</option>
                <option value="priority">Urutkan: Prioritas</option>
                <option value="createdAt">Urutkan: Terbaru</option>
              </select>

              {/* Search Filter */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-slate-400">Tidak ada tugas yang ditemukan</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div
              key={task.id}
              className="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-all border border-slate-200"
            >
              <div className="flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={task.status === 'done'}
                  onChange={() => updateTask(task.id, { 
                    status: task.status === 'done' ? 'todo' : 'done' 
                  })}
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-500 focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className={`text-slate-900 mb-1 ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}>
                        {task.title}
                      </h3>
                      <p className="text-slate-600">{task.description}</p>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all ml-4"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    <span className={`px-3 py-1 rounded-full ${statusColors[task.status]}`}>
                      {statusLabels[task.status]}
                    </span>
                    <span className={`px-3 py-1 rounded-full ${priorityColors[task.priority]}`}>
                      {task.priority === 'low' ? 'Rendah' : task.priority === 'medium' ? 'Sedang' : 'Tinggi'}
                    </span>
                    <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                      {task.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className={`${isOverdue(task) ? 'text-red-600' : 'text-slate-600'}`}>
                        {new Date(task.dueDate).toLocaleDateString('id-ID', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                      {isOverdue(task) && (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                          Terlambat
                        </span>
                      )}
                    </div>
                    {task.tags.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-slate-400" />
                        {task.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {task.assignedTo && task.assignedTo.length > 0 && (
                      <div className="flex items-center gap-2">
                        {task.assignedTo.slice(0, 3).map(memberId => {
                          const member = teamMembers.find(m => m.id === memberId);
                          if (!member) return null;
                          return (
                            <div
                              key={member.id}
                              className={`w-7 h-7 ${member.color} rounded-full flex items-center justify-center text-white text-xs`}
                              title={member.name}
                            >
                              {member.avatar}
                            </div>
                          );
                        })}
                        {task.assignedTo.length > 3 && (
                          <div className="w-7 h-7 bg-slate-300 rounded-full flex items-center justify-center text-slate-600 text-xs">
                            +{task.assignedTo.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addTask}
        teamMembers={teamMembers}
      />
    </>
  );
}
