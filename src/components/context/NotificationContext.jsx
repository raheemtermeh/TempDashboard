import React, { createContext, useContext, useState, useCallback } from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';
import NeumorphicCard from '../core/NeumorphicCard';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

// -------------------
// Notification Component
// -------------------

const Notification = ({ id, message, type, color, onClose }) => {
  const Icon = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
  }[type] || Info;

  const baseColor = color || (type === 'error' ? 'red' : type === 'success' ? 'green' : 'cyan');
  const neonClass = `text-${baseColor}-400 border-${baseColor}-700 shadow-${baseColor}-500/50`;
  
  return (
    <NeumorphicCard className={`p-4 mb-3 dark-neumorphic-out border-l-4 ${neonClass} bg-gray-800/90 transition-all duration-500 transform hover:scale-[1.02] cursor-pointer`}>
      <div className="flex items-start">
        <Icon className={`w-5 h-5 mt-1 mr-3 text-${baseColor}-400 animate-pulse`} />
        <div className="flex-1">
          <p className="font-bold text-gray-50 capitalize">{type} Alert</p>
          <p className="text-sm text-gray-300">{message}</p>
        </div>
        <button onClick={onClose} className="ml-4 text-gray-500 hover:text-white transition-colors">
          &times;
        </button>
      </div>
    </NeumorphicCard>
  );
};

// -------------------
// Notification Provider
// -------------------

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  // تابع اصلی برای اضافه کردن نوتیفیکیشن
  const addNotification = useCallback((message, type = 'info', color = null, duration = 5000) => {
    const id = Date.now();
    const newNotification = { id, message, type, color };

    setNotifications((prev) => [...prev, newNotification]);

    setTimeout(() => {
      setNotifications((prev) => prev.filter(n => n.id !== id));
    }, duration);
  }, []);

  const closeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}
      
      {/* Container نمایش اعلانات (ثابت در گوشه بالا راست) */}
      <div className="fixed top-4 right-4 z-[1000] w-full max-w-sm">
        {notifications.map((n) => (
          <Notification 
            key={n.id} 
            {...n} 
            onClose={() => closeNotification(n.id)} 
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};