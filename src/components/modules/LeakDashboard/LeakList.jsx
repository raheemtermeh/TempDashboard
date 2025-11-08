import React from 'react';
import { Globe } from 'lucide-react';
import NeumorphicCard from '../../core/NeumorphicCard';

// تابع کمکی برای نگاشت رنگ هگز به کلاس Tailwind
const mapColorToTailwind = (hexColor) => {
  if (hexColor === '#ff0000') return 'border-red-500 text-red-500';
  if (hexColor === '#ffa500') return 'border-yellow-500 text-yellow-500';
  if (hexColor === '#ffff00') return 'border-yellow-300 text-yellow-300';
  return 'border-cyan-500 text-cyan-500'; // Default
};

const LeakList = ({ mockLeaks }) => {
  return (
    <NeumorphicCard className="lg:col-span-2 p-8 bg-gray-800/80">
      <h3 className="text-2xl font-bold text-gray-200 mb-6 flex items-center">
        <Globe className="w-6 h-6 mr-3 text-cyan-400" />
        Active Leak Sources
      </h3>
      <div className="space-y-4">
        {mockLeaks.map((leak) => {
          const colorClasses = mapColorToTailwind(leak.color);
          
          return (
            <div 
              key={leak.id} 
              className={`p-4 rounded-xl dark-neumorphic-in bg-gray-700/50 border-l-4 ${colorClasses.split(' ')[0]} flex justify-between items-center hover:bg-gray-700 transition-colors duration-300`}
            >
              <div>
                <p className="font-bold text-gray-50 text-lg">{leak.type}</p>
                <p className="text-sm text-gray-400">Source: <span className="font-mono text-cyan-400">{leak.source}</span></p>
              </div>
              <div className="text-right">
                <p className={`text-2xl font-extrabold ${colorClasses.split(' ')[1]}`}>{leak.count.toLocaleString()}</p>
                <p className="text-xs text-gray-500">{leak.severity}</p>
              </div>
            </div>
          );
        })}
      </div>
    </NeumorphicCard>
  );
};

export default LeakList;