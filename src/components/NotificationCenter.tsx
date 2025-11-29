import { X, Mail, AlertCircle, Clock, CheckCircle, Eye } from 'lucide-react';
import { EmailNotification, Task, TeamMember } from '../App';
import { NotificationLog } from './NotificationLog';
import { useState } from 'react';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: EmailNotification[];
  tasks: Task[];
  teamMembers: TeamMember[];
}

export function NotificationCenter({ isOpen, onClose, notifications, tasks, teamMembers }: NotificationCenterProps) {
  const [showLog, setShowLog] = useState(false);

  if (!isOpen) return null;

  const getNotificationIcon = (type: EmailNotification['type']) => {
    switch (type) {
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'deadline-approaching':
        return <Clock className="w-5 h-5 text-orange-500" />;
      case 'assigned':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
    }
  };

  const getNotificationMessage = (notification: EmailNotification) => {
    if (notification.type === 'overdue') {
      return `Tugas "${notification.taskTitle}" sudah melewati deadline!`;
    } else if (notification.type === 'deadline-approaching') {
      const days = notification.daysUntilDue;
      return `Tugas "${notification.taskTitle}" akan jatuh tempo dalam ${days} hari`;
    } else {
      return `Anda ditugaskan untuk "${notification.taskTitle}"`;
    }
  };

  const getNotificationColor = (type: EmailNotification['type']) => {
    switch (type) {
      case 'overdue':
        return 'bg-red-50 border-red-200';
      case 'deadline-approaching':
        return 'bg-orange-50 border-orange-200';
      case 'assigned':
        return 'bg-blue-50 border-blue-200';
    }
  };

  // Sort notifications by date (newest first)
  const sortedNotifications = [...notifications].sort((a, b) => 
    new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-slate-900">Notifikasi Email</h3>
              <p className="text-slate-600">
                {sortedNotifications.length} notifikasi terkirim
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {sortedNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400">Tidak ada notifikasi</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedNotifications.map((notification) => {
                const task = tasks.find(t => t.id === notification.taskId);
                const member = teamMembers.find(m => m.email === notification.recipient);

                return (
                  <div
                    key={notification.id}
                    className={`border rounded-lg p-4 ${getNotificationColor(notification.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-slate-900 mb-1">
                              {getNotificationMessage(notification)}
                            </p>
                            <p className="text-slate-600">
                              Kepada: {notification.recipient}
                            </p>
                          </div>
                          <span className="text-slate-500 ml-4">
                            {new Date(notification.sentAt).toLocaleString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>

                        {task && (
                          <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-slate-900 mb-1">
                                  {task.title}
                                </p>
                                <div className="flex items-center gap-2 text-slate-600">
                                  <span className={`px-2 py-0.5 rounded-full ${
                                    task.priority === 'high' ? 'bg-red-100 text-red-700' :
                                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-green-100 text-green-700'
                                  }`}>
                                    {task.priority === 'high' ? 'Tinggi' : 
                                     task.priority === 'medium' ? 'Sedang' : 'Rendah'}
                                  </span>
                                  <span>•</span>
                                  <span>
                                    Deadline: {new Date(task.dueDate).toLocaleDateString('id-ID', {
                                      day: 'numeric',
                                      month: 'short',
                                      year: 'numeric'
                                    })}
                                  </span>
                                </div>
                              </div>
                              {member && (
                                <div className="flex items-center gap-2">
                                  <div className={`w-8 h-8 ${member.color} rounded-full flex items-center justify-center text-white`}>
                                    {member.avatar}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        <div className="mt-3 flex items-center gap-2 text-slate-600">
                          <CheckCircle className="w-4 h-4" />
                          <span>Email terkirim ke {notification.recipient}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex items-center justify-between">
            <p className="text-slate-600">
              Notifikasi email dikirim secara otomatis 3 hari dan 1 hari sebelum deadline
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowLog(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
              >
                <Eye className="w-4 h-4" />
                Lihat Log
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Log Modal */}
      <NotificationLog
        isOpen={showLog}
        onClose={() => setShowLog(false)}
        notifications={notifications}
        tasks={tasks}
        teamMembers={teamMembers}
      />
    </div>
  );
}
