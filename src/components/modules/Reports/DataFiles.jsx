import React from 'react';
import { Download, FileText, Calendar, Zap } from 'lucide-react';
import NeumorphicCard from '../../core/NeumorphicCard';
import NeonButton from '../../core/NeonButton';
import ReportFilter from './ReportFilter';

// Mock Data (Assuming the mockReports array is defined here or imported)
const mockReports = [
  { id: 101, name: 'Weekly Scan Report - 2025-11-01', date: '2025-11-01', critical: 42, high: 150, maxSeverity: 'Critical', size: '1.2 MB' },
  { id: 102, name: 'Q3 Audit Summary - API Gateway', date: '2025-10-15', critical: 0, high: 5, maxSeverity: 'High', size: '540 KB' },
  { id: 103, name: 'Hourly Leak Scan - 2025-11-04T10:00', date: '2025-11-04', critical: 1, high: 0, maxSeverity: 'Critical', size: '12 KB' },
  { id: 104, name: 'Monthly Compliance Check - PCI', date: '2025-10-01', critical: 0, high: 0, maxSeverity: 'Medium', size: '3.4 MB' },
];

/**
 * Enhanced Report Row for Simplicity and Aesthetics
 */
const ReportRow = ({ report }) => {
    const severityColor = {
        'Critical': 'border-red-500 text-red-400 bg-red-900/20',
        'High': 'border-orange-500 text-orange-400 bg-orange-900/20',
        'Medium': 'border-yellow-500 text-yellow-400 bg-yellow-900/20',
        'Low': 'border-cyan-500 text-cyan-400 bg-cyan-900/20',
    };
    const colorClass = severityColor[report.maxSeverity] || 'border-gray-500 text-gray-400';

    return (
        <div className={`grid grid-cols-6 items-center p-3 my-2 rounded-xl transition duration-300 dark-neumorphic-out hover:bg-gray-800/50 border-l-4 ${colorClass.split(' ').slice(0, 2).join(' ')}`}>
            
            {/* Report Name */}
            <div className="col-span-3 font-medium text-white flex items-center">
                <FileText className="w-5 h-5 mr-3 text-cyan-400 opacity-80" />
                {report.name}
                {/* Severity Tag */}
                <span className={`ml-3 text-xs font-bold px-2 py-0.5 rounded-full ${colorClass.split(' ').slice(2).join(' ')} border border-opacity-30`}>
                    {report.maxSeverity.toUpperCase()}
                </span>
            </div>
            
            {/* Date */}
            <div className="col-span-1 text-gray-500 flex items-center text-sm">
                <Calendar className="w-4 h-4 mr-2 opacity-60" />
                {report.date}
            </div>
            
            {/* Size */}
            <div className="col-span-1 text-gray-600 text-sm">{report.size}</div>
            
            {/* Download Button */}
            <div className="col-span-1 flex justify-end">
                <NeonButton 
                    color="green" 
                    className="flex items-center text-sm px-3 py-1 shadow-md hover:shadow-green-500/50"
                    onClick={() => alert(`Downloading ${report.name}`)}
                >
                    <Download className="w-4 h-4 mr-1" />
                    DOWNLOAD
                </NeonButton>
            </div>
        </div>
    );
};


const DataFiles = () => {
    return (
        <div className="min-h-full bg-gray-900 relative p-4 lg:p-8">

            {/* 1. Page Title */}
            <h2 className="text-4xl font-extrabold text-white mb-8 tracking-wider flex items-center">
                <FileText className="w-8 h-8 mr-3 text-yellow-400 neon-text" />
                SCAN REPORTS
            </h2>

            {/* 2. Filter Section */}
            <div className="mb-8">
                <ReportFilter />
            </div>

            {/* 3. Report List */}
            <NeumorphicCard className="p-6">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Zap className="w-6 h-6 mr-2 text-cyan-400 neon-text" />
                    RECENT SCAN RESULTS ({mockReports.length})
                </h3>

                {/* List Header (Cleaned up) */}
                <div className="grid grid-cols-6 font-semibold text-gray-500 border-b border-gray-700/50 pb-3 mb-3 text-sm uppercase tracking-wider">
                    <div className="col-span-3">REPORT NAME</div>
                    <div className="col-span-1">DATE</div>
                    <div className="col-span-1">SIZE</div>
                    <div className="col-span-1 text-right">ACTION</div>
                </div>

                {/* Report Items */}
                <div className="divide-y divide-gray-800/50">
                    {mockReports.map(report => (
                        <ReportRow key={report.id} report={report} />
                    ))}
                </div>

                {/* Load More Button */}
                <div className="mt-8 flex justify-center">
                    <NeonButton color="cyan" className="px-10">
                        LOAD MORE
                    </NeonButton>
                </div>

            </NeumorphicCard>

        </div>
    );
};

export default DataFiles;