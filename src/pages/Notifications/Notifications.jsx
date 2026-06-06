import React, { useState } from 'react';
import initialNotifications from '../../mock/notifications/notifications.json';
import {
  HiOutlineBell,
  HiOutlineMailOpen,
  HiOutlineMail,
  HiOutlineTrash,
  HiCheckCircle,
  HiOutlineInbox
} from 'react-icons/hi';

const Notifications = () => {
  // Use state to make it interactive inside the browser session!
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState('All');

  // Toggle read status
  const handleToggleRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: !notif.read } : notif
      )
    );
  };

  // Delete notification
  const handleDelete = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  // Mark all as read
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
  };

  // Clear all notifications
  const handleClearAll = () => {
    setNotifications([]);
  };

  // Filter calculations
  const filteredNotifications = notifications.filter(notif => {
    if (activeTab === 'Unread') return !notif.read;
    if (activeTab === 'Read') return notif.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8 border-b border-gray-150 dark:border-dark-border/50 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50 flex items-center gap-2">
            Notification Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
            Read critical system notices, order status changes, and personalized promotions.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 rounded-xl text-xs font-bold transition-all active:scale-95 shrink-0"
          >
            <HiCheckCircle className="w-4.5 h-4.5" /> Mark All Read
          </button>
        )}
      </div>

      {/* Tabs / Actions Bar */}
      <div className="flex justify-between items-center border-b border-gray-200 dark:border-dark-border mb-6">
        <div className="flex gap-2">
          {['All', 'Unread', 'Read'].map((tab) => {
            const count = notifications.filter(n => {
              if (tab === 'Unread') return !n.read;
              if (tab === 'Read') return n.read;
              return true;
            }).length;
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent text-gray-450 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {tab}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'bg-gray-100 text-gray-500 dark:bg-dark-bg'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {notifications.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs font-bold text-gray-400 hover:text-red-550 transition-colors py-2 px-1"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Notifications Grid list */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6">
            <HiOutlineInbox className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-base font-bold text-gray-950 dark:text-gray-50">All caught up!</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto leading-relaxed">
              There are no notifications matching the {activeTab.toLowerCase()} filters. Check back later for details.
            </p>
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 border rounded-2xl flex items-start gap-4 transition-all duration-300 hover:shadow-sm ${
                notif.read
                  ? 'bg-white dark:bg-dark-card border-gray-150 dark:border-dark-border'
                  : 'bg-blue-50/20 dark:bg-blue-950/5 border-blue-100 dark:border-blue-900/20 shadow-sm'
              }`}
            >
              {/* Left Side Icon based on read status */}
              <button
                onClick={() => handleToggleRead(notif.id)}
                className={`p-2.5 rounded-xl shrink-0 ${
                  notif.read
                    ? 'bg-gray-50 text-gray-400 dark:bg-dark-bg'
                    : 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                }`}
                title={notif.read ? 'Mark as Unread' : 'Mark as Read'}
              >
                {notif.read ? <HiOutlineMailOpen className="w-5 h-5" /> : <HiOutlineMail className="w-5 h-5" />}
              </button>

              {/* Message Details */}
              <div className="flex-1 min-w-0 text-xs text-gray-700 dark:text-gray-300 font-medium">
                <div className="flex justify-between items-start gap-2">
                  <h3 className={`font-bold font-display text-sm truncate ${
                    notif.read ? 'text-gray-900 dark:text-gray-150' : 'text-gray-950 dark:text-gray-50'
                  }`}>
                    {notif.title}
                  </h3>
                  
                  {/* Dismiss delete button */}
                  <button
                    onClick={() => handleDelete(notif.id)}
                    className="p-1 rounded text-gray-400 hover:text-red-550 hover:bg-red-50 dark:hover:bg-red-950/25 transition-colors shrink-0"
                    title="Delete Notification"
                  >
                    <HiOutlineTrash className="w-4.5 h-4.5" />
                  </button>
                </div>
                
                <p className="mt-1 leading-relaxed text-gray-600 dark:text-gray-350">
                  {notif.message}
                </p>
                
                <span className="text-[10px] text-gray-400 mt-2 block font-semibold">
                  {new Date(notif.date).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
