import React from "react";
import { Activity } from "lucide-react";
import NeumorphicCard from "./core/NeumorphicCard";

// Mock Data (برای اطمینان از تعریف در فایل اصلی Dashboard)
const mockActivity = [
  {
    time: "23:05",
    event: "New vulnerability detected: XSS on /login",
    type: "red",
  }, // Critical
  { time: "22:45", event: "Asset scan finished: WebServer-03", type: "cyan" }, // Info
  { time: "22:15", event: "User logged in: AdminUser", type: "yellow" }, // Warning
  {
    time: "22:01",
    event: "Mitigation plan completed: Server-01",
    type: "green",
  }, // Success
  { time: "21:30", event: "Scan queue started: Nightly Check", type: "cyan" },
];

const ActivityFeed = ({ mockActivity }) => {
  // محدود کردن نمایش به 5 آیتم برای جلوگیری از اسکرول و حفظ تمرکز
  const limitedActivity = mockActivity.slice(0, 5);

  return (
    <NeumorphicCard className="p-6">
      <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center neon-text">
        <Activity className="w-5 h-5 mr-2" />
        RECENT ACTIVITY FEED
      </h3>

      {/* حذف کلاس‌های ارتفاع ثابت (h-32) و اسکرول (overflow-y-auto) */}
      <ul className="space-y-3">
        {limitedActivity.map((activity, index) => {
          const isAlert = activity.type === "red" || activity.type === "yellow";

          return (
            <li
              key={index}
              className={`
                                flex text-sm pl-3 transition-colors duration-200 p-1 rounded relative
                                border-l-4 
                                ${
                                  isAlert
                                    ? `border-${activity.type}-500 neon-glow-border animate-flicker-slow shadow-red-500/50` // افکت نئون و چشمک‌زن برای هشدارها
                                    : `border-${activity.type}-500 hover:bg-gray-800/50`
                                }
                            `}
              // تنظیم زمان فیلکر برای کندی (نیاز به تعریف 'animate-flicker-slow' در index.css)
            >
              {/* زمان: بهبود استایل فونت مونو و رنگ خاکستری تیره */}
              <span className="font-mono text-gray-600 mr-4 min-w-[40px]">
                {activity.time}
              </span>

              {/* متن رویداد: بهبود رنگ بر اساس نوع */}
              <span
                className={`text-gray-300 text-${activity.type}-300 font-medium`}
              >
                {activity.event}
              </span>
            </li>
          );
        })}
      </ul>
    </NeumorphicCard>
  );
};

export default ActivityFeed;
