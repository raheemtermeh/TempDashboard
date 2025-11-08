import React, { useState, useEffect } from 'react';
import NeumorphicCard from '../../core/NeumorphicCard';
import { AlertTriangle } from 'lucide-react';

const LeakCounter = ({ totalInitialLeaks }) => {
  const [totalLeaks, setTotalLeaks] = useState(0);

  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count += Math.floor(totalInitialLeaks / 100) + 1; // گام‌های متناسب با عدد نهایی
      if (count >= totalInitialLeaks) {
        setTotalLeaks(totalInitialLeaks);
        clearInterval(interval);
      } else {
        setTotalLeaks(count);
      }
    }, 15); // سرعت متوسط برای حس اضطرار

    return () => clearInterval(interval);
  }, [totalInitialLeaks]);

  return (
    <NeumorphicCard className="p-8 text-center bg-gray-900 border-4 border-red-700 shadow-red-500/50 transition-all duration-700 hover:scale-[1.03]">
      <AlertTriangle className="w-16 h-16 mx-auto text-red-500 mb-4 animate-bounce" />
      <p className="text-xl text-red-400 font-bold uppercase tracking-widest">Total Leaked Items</p>
      
      {/* استفاده از انیمیشن Flicker و Neun Red */}
      <p className="text-7xl font-mono mt-2 text-red-500 neon-text animate-flicker transition-all duration-300">
        {totalLeaks.toLocaleString()}
      </p>
      
      <p className="text-xs text-gray-500 mt-4">Immediate Action Required</p>
    </NeumorphicCard>
  );
};

export default LeakCounter;