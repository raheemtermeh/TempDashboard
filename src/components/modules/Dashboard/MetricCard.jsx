import React from 'react';
import NeumorphicCard from '../../core/NeumorphicCard';
import { useNeonColor } from '../../hooks/useNeonColor';

const MetricCard = ({ title, value, icon: Icon, color = 'cyan', description }) => {
  const ref = useNeonColor(color);
  
  return (
    <NeumorphicCard 
      ref={ref} 
      className={`p-6 text-center hover:shadow-2xl hover:shadow-${color}-500/50 transition-all duration-300 transform hover:scale-[1.03]`}
    >
      <div className="flex justify-center mb-3">
        <Icon className={`w-10 h-10 neon-text`} />
      </div>
      <p className="text-xl font-medium text-gray-400">{title}</p>
      <p className={`text-5xl font-extrabold mt-1 text-white neon-text`}>
        {value.toLocaleString()}
      </p>
      {description && <p className="text-xs mt-2 text-gray-500">{description}</p>}
    </NeumorphicCard>
  );
};

export default MetricCard;