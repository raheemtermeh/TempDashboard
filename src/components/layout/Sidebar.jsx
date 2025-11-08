import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Key,
  FileText,
  Server,
  TrendingUp,
  Settings as SettingsIcon,
  Globe,
  CheckSquare,
} from "lucide-react";
import { useNeonColor } from "../hooks/useNeonColor";

// تعریف اقلام ناوبری با آیکون‌های به‌روزتر
const navItems = [
  // Dashboard: تاکید بر ریسک و داده‌های زنده
  { name: "Dashboard", path: "/dashboard", icon: TrendingUp, neon: "red" },
  // New Scan: عملیات اصلی
  { name: "New Scan", path: "/form", icon: Server, neon: "cyan" },
  // Reports: خروجی‌ها و اسناد
  { name: "Reports", path: "/reports", icon: FileText, neon: "green" },
  // Settings: مدیریت سیستم
  { name: "Settings", path: "/settings", icon: SettingsIcon, neon: "yellow" },
  { name: 'Asset Inventory', path: '/assets', icon: Globe, neon: 'cyan' }, // 👈 لینک جدید
    { name: 'Remediation', path: '/remediation', icon: CheckSquare, neon: 'green' }, // 👈 لینک جدید
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // کلاس‌های مشترک برای لینک‌ها
  const linkClasses =
    "flex items-center p-3 rounded-xl transition-all duration-300 dark-neumorphic-out";

  return (
    <>
      {/* دکمه موبایل (همبرگری) - بدون تغییر ساختاری */}
      <button
        className="fixed top-4 left-4 z-50 p-2 rounded-full lg:hidden bg-gray-800 text-cyan-400 dark-neumorphic-out"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* نوار کناری (Sidebar) */}
      <div
        className={`
                fixed inset-y-0 left-0 transform ${
                  isOpen ? "translate-x-0" : "-translate-x-full"
                } 
                lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
                w-64 bg-gray-900 p-6 z-40 lg:min-h-screen shadow-2xl
            `}
      >
        {/* لوگوی نئونی بهبودیافته */}
        <h1
          className="text-3xl font-extrabold text-center mb-10 tracking-widest cursor-pointer text-cyan-400 neon-text 
                             transition-all duration-500 hover:scale-105 hover:shadow-cyan-500/50"
        >
          SECURE.AI
        </h1>

        {/* لیست ناوبری */}
        <nav className="space-y-4">
          {navItems.map((item) => (
            <SidebarItem
              key={item.name}
              item={item}
              linkClasses={linkClasses}
              setIsOpen={setIsOpen}
            />
          ))}
        </nav>

        {/* فوتر/اطلاعات حساب بهبودیافته */}
        <div className="absolute bottom-6 w-full pr-12">
          <div className="p-3 rounded-xl dark-neumorphic-in text-center text-gray-500 text-sm hover:text-cyan-500 transition-colors duration-300">
            USER: **CLIENT-001**
          </div>
        </div>
      </div>
    </>
  );
};

// کامپوننت جداگانه برای آیتم نوار کناری (برای استفاده از هوک)
const SidebarItem = ({ item, linkClasses, setIsOpen }) => {
  // استفاده از هوک برای تزریق رنگ نئون به المنت
  const ref = useNeonColor(item.neon);

  return (
    <NavLink
      ref={ref}
      to={item.path}
      className={({ isActive }) =>
        `${linkClasses} ${
          isActive
            ? // حالت فعال: نئومورفیک داخل شده (in), روشن، با حاشیه نئونی
              "bg-gray-800 dark-neumorphic-in text-white neon-glow-border border-2 border-opacity-70"
            : // حالت غیرفعال: متن خاکستری روشن‌تر، افکت hover قوی‌تر
              "text-gray-300 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20"
        }`
      }
      onClick={() => setIsOpen(false)} // بستن منو در موبایل
    >
      <item.icon className="w-6 h-6 mr-3" />
      <span className="font-medium text-lg tracking-wide">{item.name}</span>
    </NavLink>
  );
};

export default Sidebar;
