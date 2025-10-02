import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, BellIcon, MapPinIcon, TrophyIcon, CarIcon, CalendarIcon, RefreshCwIcon, CheckIcon, TrashIcon, SwordIcon } from 'lucide-react';
import Button from '../components/ui/Button';
// Mock notification data
interface Notification {
  id: string;
  type: 'hotspot' | 'trade' | 'achievement' | 'event' | 'battle' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
  image?: string;
}
const mockNotifications: Notification[] = [{
  id: '1',
  type: 'hotspot',
  title: 'New Legendary Hotspot',
  message: 'A legendary car hotspot has appeared near your location! Head there now for a chance to capture rare cars.',
  timestamp: new Date(Date.now() - 15 * 60000),
  read: false,
  actionUrl: '/map',
  image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a'
}, {
  id: '2',
  type: 'trade',
  title: 'Trade Offer Accepted',
  message: 'CarMaster99 has accepted your trade offer! You received a Tesla Model S.',
  timestamp: new Date(Date.now() - 3 * 3600000),
  read: false,
  actionUrl: '/trades'
}, {
  id: '3',
  type: 'achievement',
  title: 'Achievement Unlocked',
  message: 'You\'ve unlocked the "Rookie Collector" achievement! Collect 5 more cars to reach the next level.',
  timestamp: new Date(Date.now() - 1 * 86400000),
  read: true,
  actionUrl: '/achievements'
}, {
  id: '4',
  type: 'event',
  title: 'New Event: Exotic Car Week',
  message: 'Exotic Car Week has started! Participate to earn exclusive rewards and legendary cars.',
  timestamp: new Date(Date.now() - 2 * 86400000),
  read: true,
  actionUrl: '/events',
  image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a'
}, {
  id: '5',
  type: 'battle',
  title: 'Battle Challenge',
  message: 'SpeedHunter has challenged you to a car battle! Accept the challenge to earn rewards.',
  timestamp: new Date(Date.now() - 5 * 86400000),
  read: true,
  actionUrl: '/battle'
}, {
  id: '6',
  type: 'system',
  title: 'App Update Available',
  message: 'A new version of Car Collector is available. Update now to access new features and improvements!',
  timestamp: new Date(Date.now() - 7 * 86400000),
  read: true
}];
const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [markAllRead, setMarkAllRead] = useState(false);
  // Get unread count
  const unreadCount = notifications.filter(n => !n.read).length;
  // Mark notification as read
  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(notification => notification.id === id ? {
      ...notification,
      read: true
    } : notification));
  };
  // Mark all as read
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(notification => ({
      ...notification,
      read: true
    })));
    setMarkAllRead(true);
    setTimeout(() => setMarkAllRead(false), 2000);
  };
  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };
  // Get icon based on notification type
  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'hotspot':
        return <MapPinIcon size={20} className="text-blue-400" />;
      case 'trade':
        return <CarIcon size={20} className="text-green-400" />;
      case 'achievement':
        return <TrophyIcon size={20} className="text-yellow-400" />;
      case 'event':
        return <CalendarIcon size={20} className="text-purple-400" />;
      case 'battle':
        return <SwordIcon size={20} className="text-red-400" />;
      case 'system':
        return <RefreshCwIcon size={20} className="text-gray-400" />;
      default:
        return <BellIcon size={20} className="text-primary" />;
    }
  };
  // Handle notification click
  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }
  };
  // Format timestamp
  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.round(diffMs / 60000);
    const diffHours = Math.round(diffMs / 3600000);
    const diffDays = Math.round(diffMs / 86400000);
    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
  };
  return <div className="min-h-screen bg-black pb-20">
      <div className="bg-gradient-to-b from-gray-900 to-black p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={() => navigate('/profile')} className="text-white mr-4">
              <ArrowLeftIcon size={24} />
            </button>
            <h1 className="text-white text-xl font-bold font-heading">
              Notifications
            </h1>
          </div>
          {unreadCount > 0 && <div className="bg-primary text-white text-xs px-2 py-1 rounded-full">
              {unreadCount} new
            </div>}
        </div>
      </div>
      <div className="p-4">
        {/* Actions */}
        <div className="flex justify-between mb-6">
          <Button variant="ghost" className="text-sm" onClick={handleMarkAllRead} disabled={unreadCount === 0 || markAllRead}>
            {markAllRead ? <>
                <CheckIcon size={16} className="mr-1" />
                Marked Read
              </> : 'Mark All Read'}
          </Button>
          <Button variant="ghost" className="text-sm text-red-400" onClick={clearAllNotifications} disabled={notifications.length === 0}>
            <TrashIcon size={16} className="mr-1" />
            Clear All
          </Button>
        </div>
        {/* Notifications List */}
        {notifications.length > 0 ? <div className="space-y-4">
            {notifications.map(notification => <motion.div key={notification.id} initial={{
          opacity: 0,
          y: 10
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -10
        }} className={`bg-gray-900 rounded-xl p-4 ${!notification.read ? 'border-l-4 border-primary' : ''} cursor-pointer hover:bg-gray-800`} onClick={() => handleNotificationClick(notification)}>
                <div className="flex">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${notification.type === 'hotspot' ? 'bg-blue-500 bg-opacity-20' : notification.type === 'trade' ? 'bg-green-500 bg-opacity-20' : notification.type === 'achievement' ? 'bg-yellow-500 bg-opacity-20' : notification.type === 'event' ? 'bg-purple-500 bg-opacity-20' : notification.type === 'battle' ? 'bg-red-500 bg-opacity-20' : 'bg-gray-500 bg-opacity-20'}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className={`font-bold ${!notification.read ? 'text-white' : 'text-gray-300'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-gray-400 text-xs">
                        {formatTimestamp(notification.timestamp)}
                      </span>
                    </div>
                    <p className={`text-sm mt-1 ${!notification.read ? 'text-gray-300' : 'text-gray-400'}`}>
                      {notification.message}
                    </p>
                    {notification.image && <div className="mt-2 w-full h-32 rounded-lg overflow-hidden">
                        <img src={notification.image} alt={notification.title} className="w-full h-full object-cover" />
                      </div>}
                  </div>
                </div>
              </motion.div>)}
          </div> : <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-4">
              <BellIcon size={32} className="text-gray-600" />
            </div>
            <h3 className="text-white font-bold mb-1">No Notifications</h3>
            <p className="text-gray-400 text-center">
              You're all caught up! Check back later for updates.
            </p>
          </div>}
      </div>
    </div>;
};
export default NotificationsPage;
