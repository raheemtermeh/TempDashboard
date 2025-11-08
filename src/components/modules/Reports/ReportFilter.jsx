import React from 'react';
import NeumorphicCard from '../../core/NeumorphicCard';
import NeonButton from '../../core/NeonButton';
import NeumorphicInput from '../../core/NeumorphicInput'; // Assuming this exists
import { Filter, Calendar, Zap, Search } from 'lucide-react';

const ReportFilter = () => {
    return (
        <NeumorphicCard className="p-6">
            <h3 className="text-xl font-bold text-white mb-5 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-yellow-400 neon-text" />
                ADVANCED FILTERS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search Field */}
                <NeumorphicInput
                    placeholder="Search Report Name..."
                    icon={Search}
                    className="md:col-span-2" // استفاده از 2 ستون برای جستجو
                />

                {/* Severity Filter */}
                <div className="relative">
                    <Zap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-400 opacity-70" />
                    <select
                        className="w-full p-3 pl-10 bg-gray-800 border-none rounded-xl text-white dark-neumorphic-in appearance-none focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-300 cursor-pointer neon-input-focus"
                        defaultValue=""
                    >
                        <option value="" disabled>MAX SEVERITY</option>
                        <option value="Critical" className="text-red-500 bg-gray-900">Critical</option>
                        <option value="High" className="text-orange-500 bg-gray-900">High</option>
                        <option value="Medium" className="text-yellow-500 bg-gray-900">Medium</option>
                        <option value="Low" className="text-cyan-500 bg-gray-900">Low</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>

                {/* Apply Button */}
                <div className="flex items-center">
                    <NeonButton color="green" className="w-full h-full">
                        APPLY FILTERS
                    </NeonButton>
                </div>
            </div>
            
            {/* ردیف دوم برای تاریخ‌ها */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                <div className="md:col-span-2"></div> {/* فاصله دهنده */}
                <NeumorphicInput
                    placeholder="Start Date"
                    icon={Calendar}
                    type="date"
                    className="text-gray-400"
                />
                <NeumorphicInput
                    placeholder="End Date"
                    icon={Calendar}
                    type="date"
                    className="text-gray-400"
                />
            </div>
        </NeumorphicCard>
    );
};

export default ReportFilter;