import React, { Suspense } from 'react';
import { XCircle } from 'lucide-react';
// ایمپورت کامپوننت‌های سطح بالا
import NeonButton from '../../core/NeonButton';
import LeakCounter from './LeakCounter';
import LeakList from './LeakList';
// ایمپورت ویژوالایزر جدید
import DynamicVisualizer from '../../core/DynamicSphere'; 

// تعریف Mock Data با رنگ‌های Hex (همانند قبل)
const mockLeaks = [
  { id: 1, type: 'Database Credential', severity: 'Critical', source: 'Pastebin', count: 42, color: '#ff0000' }, 
  { id: 2, type: 'Email:Password Pairs', severity: 'High', source: 'Dark Web Forum', count: 1200, color: '#ffa500' }, 
  { id: 3, type: 'API Keys', severity: 'Medium', source: 'Github Public Repo', count: 3, color: '#ffff00' }, 
];

// حداکثر تعداد لیک برای نرمالایز کردن رفتار شی 3D
const MAX_LEAK_THRESHOLD = 1500; 

const LeakDashboard = () => {
  const totalInitialLeaks = mockLeaks.reduce((sum, leak) => sum + leak.count, 0);

  return (
    <div className="min-h-full bg-gray-900 relative overflow-hidden">
      
      {/* 1. ویژوالایزر سه‌بعدی داینامیک */}
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-cyan-400">Loading Dynamic Visualizer...</div>}>
        <DynamicVisualizer 
          totalLeaks={totalInitialLeaks} 
          maxCount={MAX_LEAK_THRESHOLD} 
        />
      </Suspense>
      
      {/* 2. عنوان نئونی (استرس و اضطرار) */}
      <h2 className="text-4xl font-extrabold text-red-500 my-8 text-center neon-text tracking-wider relative z-10">
        ⚠️ CRITICAL DATA LEAK DETECTED ⚠️
      </h2>
      
      {/* 3. Grid نمایش داده‌ها */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* کامپوننت شمارنده */}
        <LeakCounter totalInitialLeaks={totalInitialLeaks} />

        {/* کامپوننت لیست لیک‌ها */}
        <LeakList mockLeaks={mockLeaks} />
        
      </div>

      {/* 4. دکمه کنترلی نئونی */}
      <div className="mt-12 text-center relative z-10">
        <NeonButton 
          color="red" 
          className="animate-pulse shadow-2xl" 
          onClick={() => alert("Emergency Protocol Initiated.")}
        >
          <XCircle className="w-6 h-6 mr-2" />
          CLOSE EMERGENCY MODE
        </NeonButton>
      </div>
    </div>
  );
};

export default LeakDashboard;