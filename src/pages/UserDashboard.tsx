import { useState } from 'react';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { KanbanBoard } from '../components/KanbanBoard';
import { TaskList } from '../components/TaskList';
import { TaskStats } from '../components/TaskStats';
import { TeamMembers } from '../components/TeamMembers';
import { Task, TeamMember } from '../App';

interface UserDashboardProps {
  tasks: Task[];
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  teamMembers: TeamMember[];
  addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;
}

export function UserDashboard({
  tasks,
  updateTask,
  deleteTask,
  addTask,
  teamMembers,
  addTeamMember,
  updateTeamMember,
  deleteTeamMember
}: UserDashboardProps) {
  const [view, setView] = useState<'kanban' | 'list' | 'stats' | 'team'>('kanban');
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        onNotificationClick={() => setShowNotifications(true)} 
        notificationCount={tasks.filter(t => {
          const dueDate = new Date(t.dueDate);
          const today = new Date();
          const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
          return daysUntilDue <= 3 && daysUntilDue > 0 && t.status !== 'done';
        }).length}
      />
      
      <div className="flex">
        <Sidebar 
          view={view} 
          setView={setView} 
          tasks={tasks} 
          teamMembers={teamMembers}
        />
        
        <main className="flex-1 p-6">
          {view === 'kanban' && (
            <div>
              <h2 className="text-slate-900 mb-1 text-2xl font-bold">Dashboard Saya</h2>
              <p className="text-slate-600 mb-6">Kelola tugas tim Anda dengan mudah</p>
              <KanbanBoard 
                tasks={tasks} 
                updateTask={updateTask}
                deleteTask={deleteTask}
                addTask={addTask}
                teamMembers={teamMembers}
              />
            </div>
          )}
          
          {view === 'list' && (
            <div>
              <h2 className="text-slate-900 mb-1 text-2xl font-bold">Daftar Tugas</h2>
              <p className="text-slate-600 mb-6">Lihat semua tugas Anda dalam satu tampilan</p>
              <TaskList 
                tasks={tasks}
                updateTask={updateTask}
                deleteTask={deleteTask}
                addTask={addTask}
                teamMembers={teamMembers}
              />
            </div>
          )}
          
          {view === 'stats' && (
            <div>
              <h2 className="text-slate-900 mb-1 text-2xl font-bold">Statistik & Analytics</h2>
              <p className="text-slate-600 mb-6">Pantau progress dan performa tugas Anda</p>
              <TaskStats tasks={tasks} teamMembers={teamMembers} />
            </div>
          )}

          {view === 'team' && (
            <div>
              <h2 className="text-slate-900 mb-1 text-2xl font-bold">Tim Saya</h2>
              <p className="text-slate-600 mb-6">Kelola anggota tim dan performa mereka</p>
              <TeamMembers 
                members={teamMembers}
                tasks={tasks}
                onAddMember={addTeamMember}
                onUpdateMember={updateTeamMember}
                onDeleteMember={deleteTeamMember}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
