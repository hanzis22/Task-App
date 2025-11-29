import { Calendar, Tag, Trash2, Edit, MoreVertical, AlertCircle, Clock } from 'lucide-react';
import { Task, TeamMember } from '../App';
import { useState } from 'react';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onDragStart: (taskId: string) => void;
  teamMembers?: TeamMember[];
}

export function TaskCard({ task, onUpdate, onDelete, onDragStart, teamMembers = [] }: TaskCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const priorityColors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700'
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done';
  
  // Calculate days until due
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(task.dueDate);
  dueDate.setHours(0, 0, 0, 0);
  const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isDueSoon = daysUntilDue <= 3 && daysUntilDue > 0 && task.status !== 'done';
  const isDeadlineToday = daysUntilDue === 0 && task.status !== 'done';

  return (
    <div
      draggable
      onDragStart={() => onDragStart(task.id)}
      className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-move border border-slate-200 hover:border-slate-300"
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-slate-900 flex-1">{task.title}</h4>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-slate-100 rounded transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-slate-400" />
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-10 w-32">
              <button
                onClick={() => {
                  setShowMenu(false);
                  // Edit functionality can be added here
                }}
                className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => {
                  onDelete(task.id);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Hapus
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-slate-600 mb-3 line-clamp-2">{task.description}</p>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span className={`${isOverdue ? 'text-red-600 font-semibold' : isDueSoon ? 'text-orange-600 font-semibold' : 'text-slate-600'}`}>
            {new Date(task.dueDate).toLocaleDateString('id-ID', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })}
          </span>
          {isOverdue && (
            <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Terlambat
            </span>
          )}
          {isDeadlineToday && (
            <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Hari Ini
            </span>
          )}
          {isDueSoon && (
            <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {daysUntilDue} hari lagi
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 rounded-full ${priorityColors[task.priority]}`}>
          {task.priority === 'low' ? 'Rendah' : task.priority === 'medium' ? 'Sedang' : 'Tinggi'}
        </span>
        <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
          {task.category}
        </span>
      </div>

      {task.tags.length > 0 && (
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <Tag className="w-3 h-3 text-slate-400" />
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

      {/* Assigned Members */}
      {task.assignedTo && task.assignedTo.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-200">
          <p className="text-slate-600 text-xs font-semibold mb-2">Tim Anggaran:</p>
          <div className="flex items-center gap-2 flex-wrap">
            {task.assignedTo.slice(0, 3).map(memberId => {
              const member = teamMembers.find(m => m.id === memberId);
              if (!member) return null;
              return (
                <div
                  key={member.id}
                  className={`w-7 h-7 ${member.color} rounded-full flex items-center justify-center text-white text-xs font-semibold transition-transform hover:scale-110 cursor-help relative group`}
                >
                  {member.avatar}
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                    {member.name}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1 border-4 border-transparent border-t-slate-900" />
                  </div>
                </div>
              );
            })}
            {task.assignedTo.length > 3 && (
              <div className="w-7 h-7 bg-slate-300 rounded-full flex items-center justify-center text-slate-600 text-xs font-semibold group relative cursor-help">
                +{task.assignedTo.length - 3}
                {/* Tooltip untuk more members */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                  +{task.assignedTo.length - 3} lebih banyak
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1 border-4 border-transparent border-t-slate-900" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
