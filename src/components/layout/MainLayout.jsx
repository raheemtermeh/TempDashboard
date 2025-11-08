import React from 'react';
import Sidebar from './Sidebar';

// کامپوننت Layout اصلی
const MainLayout = ({ children }) => {
  return (
    <div className="flex bg-gray-900 min-h-screen">
      <Sidebar />
      {/* Container اصلی محتوا با Padding و ریسپانسیو */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

// 💡 نکته کلیدی: استفاده از export default
export default MainLayout;