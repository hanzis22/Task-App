import { Plus, Search, X } from 'lucide-react';
import { Task, TeamMember } from '../App';
import { TaskCard } from './TaskCard';
import { AddTaskModal } from './AddTaskModal';
import { useState, useRef, useEffect } from 'react';

interface KanbanBoardProps {
  tasks: Task[];
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  teamMembers: TeamMember[];
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
}

const columns = [
  { id: 'todo', title: 'To Do', color: 'bg-slate-500' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-500' },
  { id: 'review', title: 'Review', color: 'bg-yellow-500' },
  { id: 'done', title: 'Done', color: 'bg-green-500' }
];

export function KanbanBoard({ tasks, updateTask, deleteTask, addTask, teamMembers, searchQuery = '', setSearchQuery }: KanbanBoardProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const mobileSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isMobileSearchOpen) setTimeout(() => mobileSearchRef.current?.focus(), 50);
  }, [isMobileSearchOpen]);
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [draggedOver, setDraggedOver] = useState<string | null>(null);

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    setDraggedOver(status);
  };

  const handleDrop = (status: Task['status']) => {
    if (draggedTask) {
      updateTask(draggedTask, { status });
    }
    setDraggedTask(null);
    setDraggedOver(null);
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-1">Kanban Board</h2>
          <p className="text-slate-600">Kelola tugas Kamu dengan drag & drop</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Desktop search input (hidden on mobile) */}
          <div className="hidden sm:flex items-center border border-slate-200 rounded-lg px-3 py-2 bg-white">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery?.(e.target.value)}
              placeholder="Cari tugas..."
              className="outline-none text-sm w-28 focus:ring-0"
            />
          </div>

          {/* Mobile search icon (opens overlay) */}
          <button
            onClick={() => setIsMobileSearchOpen(true)}
            aria-label="Buka pencarian"
            className="sm:hidden p-2 rounded-md hover:bg-slate-100"
          >
            <Search className="w-5 h-5 text-slate-600" />
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Tugas
          </button>

          {/* Full-screen overlay for mobile search (visible when open) */}
          {isMobileSearchOpen && (
            <div className="fixed inset-0 z-50 bg-white p-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    ref={mobileSearchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery?.(e.target.value)}
                    placeholder="Cari tugas..."
                    className="w-full pl-10 pr-10 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={() => setIsMobileSearchOpen(false)}
                  aria-label="Tutup pencarian"
                  className="p-2 rounded-md hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(column => {
          // Apply search filter if present
          const q = (searchQuery || '').toLowerCase();
          const filtered = q
            ? tasks.filter(task => task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q))
            : tasks;
          const columnTasks = filtered.filter(task => task.status === column.id);
          
          return (
            <div
              key={column.id}
              className={`bg-slate-50 rounded-lg p-4 ${
                draggedOver === column.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDrop={() => handleDrop(column.id as Task['status'])}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${column.color}`}></div>
                  <h3 className="text-slate-900">{column.title}</h3>
                  <span className="bg-slate-200 px-2 py-0.5 rounded-full text-slate-600">
                    {columnTasks.length}
                  </span>
                </div>
              </div>

              <div className="space-y-3 min-h-[500px]">
                {columnTasks.length === 0 ? (
                  <div className="text-center py-8 text-slate-400">
                    Tidak ada tugas
                  </div>
                ) : (
                  columnTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onUpdate={updateTask}
                      onDelete={deleteTask}
                      onDragStart={handleDragStart}
                      teamMembers={teamMembers}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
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
