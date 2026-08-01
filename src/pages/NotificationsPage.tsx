import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, ShieldCheck, MessageCircle, CheckCircle, TrendingUp, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { formatRelativeTime } from '../utils/cn';

const TYPE_ICONS = {
  transaction: { icon: ShieldCheck, bg: 'bg-primary/10', color: 'text-primary' },
  message: { icon: MessageCircle, bg: 'bg-blue-100', color: 'text-blue-500' },
  system: { icon: CheckCircle, bg: 'bg-green-100', color: 'text-green-500' },
  promotion: { icon: TrendingUp, bg: 'bg-purple-100', color: 'text-purple-500' },
};

export default function NotificationsPage() {
  const { notifications, markAllRead, markRead, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Bell size={40} className="text-gray-300 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 mb-2">Sign in to view notifications</h2>
          <Link to="/login"><Button>Sign In</Button></Link>
        </div>
      </div>
    );
  }

  const unread = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black text-gray-900">Notifications</h1>
              {unread.length > 0 && (
                <p className="text-sm text-gray-500 mt-0.5">{unread.length} unread</p>
              )}
            </div>
            {unread.length > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllRead}>
                <CheckCircle size={14} className="mr-1.5" />Mark all read
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-card">
            <Bell size={40} className="text-gray-200 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">No notifications yet</h3>
            <p className="text-sm text-gray-500 mt-1">We'll notify you about transactions, messages, and updates.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-card overflow-hidden divide-y divide-gray-50">
            {notifications.map(n => {
              const meta = TYPE_ICONS[n.type];
              const IconComp = meta.icon;
              return (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors ${!n.read ? 'bg-primary/5' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full ${meta.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <IconComp size={16} className={meta.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={n.link ?? '#'}
                      onClick={() => markRead(n.id)}
                      className="block"
                    >
                      <p className={`text-sm font-semibold ${n.read ? 'text-gray-700' : 'text-gray-900'}`}>{n.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">{n.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(n.createdAt)}</p>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!n.read && <div className="w-2.5 h-2.5 bg-primary rounded-full" aria-label="Unread" />}
                    <button
                      onClick={() => markRead(n.id)}
                      className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors text-gray-400"
                      aria-label="Mark as read"
                    >
                      <CheckCircle size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
