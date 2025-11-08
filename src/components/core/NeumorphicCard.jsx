import React from 'react';

// Card با قابلیت سایه بیرون (out) یا داخل (in) نئومورفیک
const NeumorphicCard = ({ children, className = '', variant = 'out' }) => {
  const shadowClass = variant === 'in' ? 'dark-neumorphic-in' : 'dark-neumorphic-out';
  
  return (
    <div 
      className={`rounded-2xl bg-gray-800 p-6 ${shadowClass} ${className} transition-all duration-500`}
    >
      {children}
    </div>
  );
};

export default NeumorphicCard;