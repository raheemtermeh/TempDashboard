import React, { useMemo } from 'react';

// تابع برای تعیین پارامترهای بصری بر اساس تعداد کل لیک‌ها
const determineVisualParams = (totalLeaks) => {
  if (totalLeaks > 1000) {
    // 🔴 وضعیت بحرانی: تعداد زیاد، رنگ قرمز، سرعت بالا
    return {
      count: 100, // تراکم بالا
      color: '#ff0000',
      minDuration: 3,
      maxDuration: 8,
      opacity: 0.3,
      pulseClass: 'animate-pulse',
    };
  }
  if (totalLeaks > 100) {
    // 🟠 وضعیت بالا: تعداد متوسط، رنگ نارنجی، سرعت متوسط
    return {
      count: 60, // تراکم متوسط
      color: '#ffa500',
      minDuration: 5,
      maxDuration: 12,
      opacity: 0.25,
      pulseClass: 'animate-slow-pulse',
    };
  }
  // 🟡 وضعیت عادی: تعداد کم، رنگ زرد، سرعت کم
  return {
    count: 30, // تراکم کم
    color: '#ffff00',
    minDuration: 8,
    maxDuration: 15,
    opacity: 0.2,
    pulseClass: 'animate-pulse',
  };
};

const FallingData = ({ totalLeaks }) => {
  // پارامترهای بصری بر اساس تعداد لیک‌ها
  const params = useMemo(() => determineVisualParams(totalLeaks), [totalLeaks]);
  
  // تولید ذرات
  const dataParticles = Array.from({ length: params.count });

  return (
    // پوشش دهنده کل صفحه
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-0`} style={{ opacity: params.opacity }}>
      
      {dataParticles.map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full animate-pulse-fall ${params.pulseClass}`}
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            
            // داینامیک کردن سرعت سقوط و رنگ نئون
            animationDuration: `${Math.random() * (params.maxDuration - params.minDuration) + params.minDuration}s`,
            animationDelay: `-${Math.random() * params.maxDuration}s`,
            backgroundColor: params.color,
            boxShadow: `0 0 5px ${params.color}, 0 0 10px ${params.color}`,
          }}
        ></div>
      ))}
    </div>
  );
}

export default FallingData;