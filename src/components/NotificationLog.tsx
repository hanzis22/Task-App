import { Task, TeamMember, EmailNotification } from '../App';
import { Mail, CheckCircle, AlertCircle, Clock, X } from 'lucide-react';

interface NotificationLogProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: EmailNotification[];
  tasks: Task[];
  teamMembers: TeamMember[];
  onMarkAsRead?: (notificationId: string) => void;
  onClearAll?: () => void;
}

export function NotificationLog({ 
  isOpen, 
  onClose, 
  notifications, 
  tasks, 
  teamMembers,
  onMarkAsRead,
  onClearAll
}: NotificationLogProps) {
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

  // Group notifications by date
  const groupedNotifications = notifications.reduce((groups, notification) => {
    const date = new Date(notification.sentAt).toLocaleDateString('id-ID');
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(notification);
    return groups;
  }, {} as Record<string, EmailNotification[]>);

  const sortedDates = Object.keys(groupedNotifications).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-slate-900 font-semibold">Log Notifikasi Email</h3>
              <p className="text-slate-600 text-sm">
                Total {notifications.length} notifikasi terkirim
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onClearAll && notifications.length > 0 && (
              <button
                onClick={onClearAll}
                className="px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
              >
                Hapus Semua
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {notifications.length === 0 ? (
            <div className="text-center py-16">
              <Mail className="w-20 h-20 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">Tidak ada notifikasi</p>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedDates.map(date => (
                <div key={date}>
                  <h4 className="text-slate-600 font-semibold text-sm mb-3 px-4 py-2 bg-slate-50 rounded-lg">
                    {date}
                  </h4>
                  <div className="space-y-3">
                    {groupedNotifications[date].map((notification) => {
                      const task = tasks.find(t => t.id === notification.taskId);
                      const member = teamMembers.find(m => m.email === notification.recipient);

                      return (
                        <div
                          key={notification.id}
                          className={`border rounded-lg p-4 ${getNotificationColor(notification.type)} hover:shadow-md transition-all`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1 flex-shrink-0">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div className="flex-1">
                                  <p className="text-slate-900 font-semibold mb-1">
                                    {getNotificationMessage(notification)}
                                  </p>
                                  <p className="text-slate-600 text-sm">
                                    Kepada: <span className="font-medium">{notification.recipient}</span>
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <span className="text-slate-500 text-sm whitespace-nowrap">
                                    {new Date(notification.sentAt).toLocaleTimeString('id-ID', {
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                  </span>
                                  {onMarkAsRead && (
                                    <button
                                      onClick={() => onMarkAsRead(notification.id)}
                                      className="p-1.5 hover:bg-white rounded transition-colors"
                                      title="Tandai sebagai dibaca"
                                    >
                                      <CheckCircle className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {task && (
                                <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="min-w-0">
                                      <p className="text-slate-900 font-medium truncate">
                                        {task.title}
                                      </p>
                                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                          task.priority === 'high' ? 'bg-red-100 text-red-700' :
                                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                          'bg-green-100 text-green-700'
                                        }`}>
                                          {task.priority === 'high' ? 'Prioritas Tinggi' : 
                                           task.priority === 'medium' ? 'Prioritas Sedang' : 'Prioritas Rendah'}
                                        </span>
                                        <span className="text-slate-500 text-xs">•</span>
                                        <span className="text-slate-600 text-xs">
                                          Deadline: {new Date(task.dueDate).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric'
                                          })}
                                        </span>
                                      </div>
                                    </div>
                                    {member && (
                                      <div className="flex-shrink-0">
                                        <div className={`w-8 h-8 ${member.color} rounded-full flex items-center justify-center text-white text-sm font-semibold`}>
                                          {member.avatar}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}

                              <div className="mt-2 flex items-center gap-2 text-slate-500 text-sm">
                                <CheckCircle className="w-4 h-4" />
                                <span>Email terkirim ke {notification.recipient}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex items-center justify-between">
            <div className="text-slate-600 text-sm">
              <p>📧 Notifikasi email dikirim secara otomatis</p>
              <p className="text-xs text-slate-500 mt-1">• 3 hari sebelum deadline • 1 hari sebelum deadline • Saat overdue</p>
            </div>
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
  );
}
