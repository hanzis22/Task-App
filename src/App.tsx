import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { KanbanBoard } from './components/KanbanBoard';
import { TaskList } from './components/TaskList';
import { TaskStats } from './components/TaskStats';
import { TeamMembers } from './components/TeamMembers';
import { NotificationCenter } from './components/NotificationCenter';


export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate: string;
  createdAt: string;
  tags: string[];
  assignedTo: string[];
}

export interface EmailNotification {
  id: string;
  taskId: string;
  taskTitle: string;
  recipient: string;
  type: 'deadline-approaching' | 'overdue' | 'assigned';
  sentAt: string;
  daysUntilDue: number;
}

export default function App() {
  const [view, setView] = useState<'kanban' | 'list' | 'stats' | 'team'>('kanban');
  const [showNotifications, setShowNotifications] = useState(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Budi Santoso',
      email: 'budi@example.com',
      role: 'Frontend Developer',
      avatar: 'BS',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      name: 'Siti Rahayu',
      email: 'siti@example.com',
      role: 'Backend Developer',
      avatar: 'SR',
      color: 'bg-purple-500'
    },
    {
      id: '3',
      name: 'Ahmad Wijaya',
      email: 'ahmad@example.com',
      role: 'UI/UX Designer',
      avatar: 'AW',
      color: 'bg-green-500'
    },
    {
      id: '4',
      name: 'Maya Putri',
      email: 'maya@example.com',
      role: 'Project Manager',
      avatar: 'MP',
      color: 'bg-pink-500'
    },
    {
      id: '5',
      name: 'Dani Pratama',
      email: 'dani@example.com',
      role: 'DevOps Engineer',
      avatar: 'DP',
      color: 'bg-orange-500'
    }
  ]);
  const [notifications, setNotifications] = useState<EmailNotification[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Desain UI Dashboard',
      description: 'Membuat desain mockup untuk dashboard admin',
      status: 'in-progress',
      priority: 'high',
      category: 'Design',
      dueDate: '2025-12-05',
      createdAt: '2025-11-20',
      tags: ['UI/UX', 'Dashboard'],
      assignedTo: ['3']
    },
    {
      id: '2',
      title: 'Implementasi Login',
      description: 'Membuat fitur autentikasi dengan JWT',
      status: 'todo',
      priority: 'high',
      category: 'Development',
      dueDate: '2025-12-10',
      createdAt: '2025-11-22',
      tags: ['Backend', 'Security'],
      assignedTo: ['2']
    },
    {
      id: '3',
      title: 'Testing API',
      description: 'Unit testing untuk semua endpoint API',
      status: 'todo',
      priority: 'medium',
      category: 'Testing',
      dueDate: '2025-12-15',
      createdAt: '2025-11-23',
      tags: ['Testing', 'Backend'],
      assignedTo: ['2', '5']
    },
    {
      id: '4',
      title: 'Update Dokumentasi',
      description: 'Memperbarui dokumentasi teknis proyek',
      status: 'review',
      priority: 'low',
      category: 'Documentation',
      dueDate: '2025-12-08',
      createdAt: '2025-11-21',
      tags: ['Docs'],
      assignedTo: ['4']
    },
    {
      id: '5',
      title: 'Setup CI/CD Pipeline',
      description: 'Konfigurasi GitHub Actions untuk deployment otomatis',
      status: 'done',
      priority: 'high',
      category: 'DevOps',
      dueDate: '2025-11-28',
      createdAt: '2025-11-18',
      tags: ['DevOps', 'Automation'],
      assignedTo: ['5']
    },
    {
      id: '6',
      title: 'Database Migration',
      description: 'Migrasi database dari PostgreSQL ke MongoDB',
      status: 'in-progress',
      priority: 'high',
      category: 'Database',
      dueDate: '2025-12-12',
      createdAt: '2025-11-24',
      tags: ['Database', 'Migration'],
      assignedTo: ['2']
    },
    {
      id: '7',
      title: 'Code Review',
      description: 'Review pull request dari tim developer',
      status: 'review',
      priority: 'medium',
      category: 'Development',
      dueDate: '2025-12-03',
      createdAt: '2025-11-25',
      tags: ['Review', 'Team'],
      assignedTo: ['1', '4']
    },
    {
      id: '8',
      title: 'Bug Fixing',
      description: 'Perbaiki bug pada halaman checkout',
      status: 'todo',
      priority: 'high',
      category: 'Development',
      dueDate: '2025-12-02',
      createdAt: '2025-11-26',
      tags: ['Bug', 'Frontend'],
      assignedTo: ['1']
    }
  ]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addTeamMember = (member: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...member,
      id: Date.now().toString()
    };
    setTeamMembers([...teamMembers, newMember]);
  };

  const updateTeamMember = (id: string, updates: Partial<TeamMember>) => {
    setTeamMembers(teamMembers.map(member => 
      member.id === id ? { ...member, ...updates } : member
    ));
  };

  // Send email notification via backend
  const sendEmailNotification = async (recipient: string, taskTitle: string, daysUntilDue: number, type: 'deadline-approaching' | 'overdue') => {
    try {
      const response = await fetch('http://localhost:5000/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          recipient,
          taskTitle,
          daysUntilDue,
          type
        })
      });

      if (response.ok) {
        console.log(`✅ Email sent to ${recipient} for task: ${taskTitle}`);
      } else {
        console.warn(`⚠️ Failed to send email to ${recipient}:`, await response.text());
      }
    } catch (error) {
      console.error(`❌ Error sending email notification:`, error);
    }
  };

  const deleteTeamMember = (id: string) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
    // Remove member from all tasks
    setTasks(tasks.map(task => ({
      ...task,
      assignedTo: task.assignedTo.filter(memberId => memberId !== id)
    })));
  };

  // Check for upcoming deadlines and send notifications
  useEffect(() => {
    const checkDeadlines = () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      tasks.forEach(task => {
        if (task.status === 'done') return;

        const dueDate = new Date(task.dueDate);
        dueDate.setHours(0, 0, 0, 0);
        const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

        // Send notification 3 days before, 1 day before, and on overdue
        if ([3, 1].includes(daysUntilDue) || daysUntilDue < 0) {
          task.assignedTo.forEach(memberId => {
            const member = teamMembers.find(m => m.id === memberId);
            if (member) {
              const notificationId = `${task.id}-${memberId}-${daysUntilDue}`;
              const existingNotification = notifications.find(n => n.id === notificationId);

              if (!existingNotification) {
                const notification: EmailNotification = {
                  id: notificationId,
                  taskId: task.id,
                  taskTitle: task.title,
                  recipient: member.email,
                  type: daysUntilDue < 0 ? 'overdue' : 'deadline-approaching',
                  sentAt: new Date().toISOString(),
                  daysUntilDue
                };
                
                // Send email via backend
                sendEmailNotification(member.email, task.title, daysUntilDue, notification.type as 'deadline-approaching' | 'overdue');
                
                // Add to notifications state
                setNotifications(prev => [...prev, notification]);
              }
            }
          });
        }
      });
    };

    checkDeadlines();
    const interval = setInterval(checkDeadlines, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [tasks, teamMembers, notifications]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        onNotificationClick={() => setShowNotifications(true)} 
        notificationCount={notifications.filter(n => n.type === 'deadline-approaching' || n.type === 'overdue').length}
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
            <KanbanBoard 
              tasks={tasks} 
              updateTask={updateTask}
              deleteTask={deleteTask}
              addTask={addTask}
              teamMembers={teamMembers}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          )}
          
          {view === 'list' && (
            <TaskList 
              tasks={tasks}
              updateTask={updateTask}
              deleteTask={deleteTask}
              addTask={addTask}
              teamMembers={teamMembers}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          )}
          
          {view === 'stats' && (
            <TaskStats tasks={tasks} teamMembers={teamMembers} />
          )}

          {view === 'team' && (
            <TeamMembers 
              members={teamMembers}
              tasks={tasks}
              onAddMember={addTeamMember}
              onUpdateMember={updateTeamMember}
              onDeleteMember={deleteTeamMember}
            />
          )}
        </main>
      </div>

      <NotificationCenter 
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        tasks={tasks}
        teamMembers={teamMembers}
      />
    </div>
  );
}
