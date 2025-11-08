import React from 'react';
import { useNeonColor } from '../hooks/useNeonColor';

const NeonButton = ({ children, onClick, className = '', color = 'cyan', type = 'button' }) => {
  const ref = useNeonColor(color);
  
  const baseClasses = "py-3 px-6 rounded-xl font-bold uppercase tracking-widest transition-all duration-300 ease-in-out dark-neumorphic-out";
  
  // کلاس neon-glow-border از index.css استفاده می‌کند
  const colorClasses = `neon-glow-border text-white hover:bg-gray-700/50`;

  return (
    <button
      ref={ref} // اعمال هوک به المنت
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${colorClasses} ${className}`}
    >
      {children}
    </button>
  );
};

export default NeonButton;